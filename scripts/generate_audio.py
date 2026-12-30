#!/usr/bin/env python3
"""
Genera la voz en off con Edge TTS separando cada escena,
quita puntos y comas finales de cada escena antes de sintetizar,
y une todas las escenas con un respiro corto de 0.2s usando ffmpeg.

Variables rápidas de configuración (también puedes editar config/scenes.json):
- DEFAULT_VOICE: voz española de Edge TTS (por defecto es-MX-JorgeNeural)
- DEFAULT_RATE: velocidad de locución (por defecto "+13%")
- DEFAULT_PAUSE_SECONDS: pausa/respiro entre escenas (por defecto 0.2)
"""
from __future__ import annotations

import asyncio
import inspect
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

import edge_tts

# ==============================================================================
# VARIABLES FÁCILES DE EDITAR (también configurables por variables de entorno)
# ==============================================================================
DEFAULT_VOICE = "es-MX-JorgeNeural"
DEFAULT_RATE = "+18%"
DEFAULT_PITCH = "+0Hz"
DEFAULT_VOLUME = "+0%"
DEFAULT_PAUSE_SECONDS = 0.08
# ==============================================================================

ROOT_DIR = Path(__file__).resolve().parent.parent
CONFIG_PATH = ROOT_DIR / "config" / "scenes.json"
SCENES_AUDIO_DIR = ROOT_DIR / "public" / "audio" / "scenes"
VOICEOVER_OUT = ROOT_DIR / "public" / "audio" / "voiceover.mp3"
TIMELINE_OUT = ROOT_DIR / "src" / "data" / "timeline.json"


def strip_trailing_punctuation(text: str) -> str:
    """Elimina puntos y comas finales de cada escena para un flujo natural."""
    cleaned = text.strip()
    cleaned = re.sub(r"[.,;:\s]+$", "", cleaned)
    return cleaned


def tokenize_display_words(text: str) -> list[str]:
    return [w for w in text.strip().split() if w]


def normalize_word(word: str) -> str:
    return re.sub(r"[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ]", "", word).lower()


def get_audio_duration_seconds(audio_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    result = subprocess.run(cmd, check=True, capture_output=True, text=True)
    return float(result.stdout.strip())


def build_estimated_words(display_words: list[str], duration: float) -> list[dict[str, Any]]:
    if not display_words:
        return []
    weights = [max(2, len(normalize_word(w))) for w in display_words]
    total_weight = sum(weights)
    usable = max(0.2, duration - 0.04)
    cursor = 0.0
    words_out: list[dict[str, Any]] = []
    for word, w in zip(display_words, weights):
        span = usable * (w / total_weight)
        words_out.append(
            {
                "text": word,
                "start": round(cursor, 4),
                "end": round(cursor + span, 4),
            }
        )
        cursor += span
    return words_out


def align_boundaries_to_display_words(
    display_words: list[str],
    boundaries: list[dict[str, Any]],
    scene_duration: float,
) -> list[dict[str, Any]]:
    """
    Alinea los eventos WordBoundary de Edge TTS con las palabras exactas a mostrar
    (preservando acentos, signos ¿? y puntuación visual para los subtítulos karaoke).
    """
    if not boundaries:
        return build_estimated_words(display_words, scene_duration)

    if len(boundaries) == len(display_words):
        aligned = []
        for disp, b in zip(display_words, boundaries):
            start = max(0.0, min(scene_duration, b["start"]))
            end = max(start + 0.04, min(scene_duration, b["end"]))
            aligned.append({"text": disp, "start": round(start, 4), "end": round(end, 4)})
        return aligned

    # Alineación por similitud normalizada / avance secuencial
    aligned: list[dict[str, Any]] = []
    b_idx = 0
    total_b = len(boundaries)
    for i, disp in enumerate(display_words):
        norm_disp = normalize_word(disp)
        if b_idx >= total_b:
            prev_end = aligned[-1]["end"] if aligned else 0.0
            remaining = max(1, len(display_words) - i)
            step = max(0.05, (scene_duration - prev_end) / remaining)
            aligned.append(
                {
                    "text": disp,
                    "start": round(prev_end, 4),
                    "end": round(min(scene_duration, prev_end + step), 4),
                }
            )
            continue

        # Busca coincidencia cercana en una ventana corta
        match_idx = b_idx
        for look in range(b_idx, min(total_b, b_idx + 4)):
            norm_b = normalize_word(boundaries[look]["text"])
            if norm_b and (norm_b == norm_disp or norm_b in norm_disp or norm_disp in norm_b):
                match_idx = look
                break

        b = boundaries[match_idx]
        start = max(0.0, min(scene_duration, b["start"]))
        end = max(start + 0.04, min(scene_duration, b["end"]))
        if aligned and start < aligned[-1]["start"]:
            start = aligned[-1]["start"]
            end = max(start + 0.04, end)
        aligned.append({"text": disp, "start": round(start, 4), "end": round(end, 4)})
        b_idx = match_idx + 1

    return aligned


async def synthesize_scene(
    scene_text: str,
    voice: str,
    rate: str,
    pitch: str,
    volume: str,
    output_mp3: Path,
) -> list[dict[str, Any]]:
    tts_text = strip_trailing_punctuation(scene_text)

    kwargs: dict[str, Any] = {
        "text": tts_text,
        "voice": voice,
        "rate": rate,
        "pitch": pitch,
        "volume": volume,
    }
    sig = inspect.signature(edge_tts.Communicate.__init__)
    if "boundary" in sig.parameters:
        kwargs["boundary"] = "WordBoundary"

    communicate = edge_tts.Communicate(**kwargs)
    audio_bytes = bytearray()
    word_boundaries: list[dict[str, Any]] = []

    async for chunk in communicate.stream():
        chunk_type = chunk.get("type")
        if chunk_type == "audio":
            audio_bytes.extend(chunk["data"])
        elif chunk_type == "WordBoundary":
            # Edge TTS reporta offset y duration en unidades de 100 nanosegundos (1e-7 s)
            offset_sec = float(chunk.get("offset", 0)) / 10_000_000.0
            dur_sec = float(chunk.get("duration", 0)) / 10_000_000.0
            word_boundaries.append(
                {
                    "text": str(chunk.get("text", "")),
                    "start": offset_sec,
                    "end": offset_sec + dur_sec,
                }
            )

    if not audio_bytes:
        raise RuntimeError(f"Edge TTS no devolvió audio para el texto: {tts_text!r}")

    output_mp3.parent.mkdir(parents=True, exist_ok=True)
    output_mp3.write_bytes(bytes(audio_bytes))
    return word_boundaries


def make_silence_wav(path: Path, seconds: float) -> None:
    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "lavfi",
        "-i",
        "anullsrc=r=44100:cl=mono",
        "-t",
        f"{seconds:.4f}",
        "-c:a",
        "pcm_s16le",
        str(path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def convert_to_wav(src: Path, dst: Path) -> None:
    # Normalizamos a 44.1kHz mono PCM y recortamos silencios muertos al inicio/final
    # para que cada corte y el cierre sean dinámicos y exactos al audio real.
    trim_filter = (
        "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02,"
        "areverse,"
        "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,"
        "areverse"
    )
    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(src),
        "-af",
        trim_filter,
        "-ar",
        "44100",
        "-ac",
        "1",
        "-c:a",
        "pcm_s16le",
        str(dst),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def concatenate_audio_with_ffmpeg(segments: list[Path], out_mp3: Path) -> None:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    inputs: list[str] = []
    for seg in segments:
        inputs.extend(["-i", str(seg)])

    filter_parts = "".join(f"[{i}:a]" for i in range(len(segments)))
    filter_complex = (
        f"{filter_parts}concat=n={len(segments)}:v=0:a=1[cat];"
        f"[cat]loudnorm=I=-15:TP=-1.5:LRA=9[out]"
    )
    cmd = [
        "ffmpeg",
        "-y",
        *inputs,
        "-filter_complex",
        filter_complex,
        "-map",
        "[out]",
        "-ar",
        "44100",
        "-ac",
        "1",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "192k",
        str(out_mp3),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


async def main() -> None:
    config = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))

    voice = os.environ.get("TTS_VOICE", config.get("voice", DEFAULT_VOICE)).strip() or DEFAULT_VOICE
    rate = os.environ.get("TTS_RATE", config.get("rate", DEFAULT_RATE)).strip() or DEFAULT_RATE
    pitch = os.environ.get("TTS_PITCH", config.get("pitch", DEFAULT_PITCH)).strip() or DEFAULT_PITCH
    volume = os.environ.get("TTS_VOLUME", config.get("volume", DEFAULT_VOLUME)).strip() or DEFAULT_VOLUME
    pause_seconds = float(
        os.environ.get(
            "TTS_PAUSE_SECONDS",
            config.get("pauseBetweenScenesSeconds", DEFAULT_PAUSE_SECONDS),
        )
    )
    intro_pad = float(config.get("introPaddingSeconds", 0.0))
    outro_pad = float(config.get("outroPaddingSeconds", 0.08))
    fps = int(config.get("fps", 30))
    scenes_cfg = config["scenes"]

    print(f"[TTS] Voz: {voice} | Velocidad: {rate} | Respiro entre escenas: {pause_seconds}s")
    SCENES_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    segments_to_concat: list[Path] = []
    timeline_scenes: list[dict[str, Any]] = []

    if intro_pad > 0:
        intro_wav = SCENES_AUDIO_DIR / "_intro_silence.wav"
        make_silence_wav(intro_wav, intro_pad)
        segments_to_concat.append(intro_wav)

    pause_wav = SCENES_AUDIO_DIR / "_pause_silence.wav"
    make_silence_wav(pause_wav, pause_seconds)

    cursor_sec = intro_pad
    for idx, scene in enumerate(scenes_cfg):
        scene_id = scene["id"]
        raw_text = scene["text"]
        badge = scene["badge"]
        accent = scene.get("accent", "#E63946")
        mp3_path = SCENES_AUDIO_DIR / f"{scene_id}.mp3"
        wav_path = SCENES_AUDIO_DIR / f"{scene_id}.wav"

        print(f"[TTS] Escena {idx + 1}/{len(scenes_cfg)} ({scene_id}): {strip_trailing_punctuation(raw_text)}")
        boundaries = await synthesize_scene(
            scene_text=raw_text,
            voice=voice,
            rate=rate,
            pitch=pitch,
            volume=volume,
            output_mp3=mp3_path,
        )
        convert_to_wav(mp3_path, wav_path)
        audio_dur = get_audio_duration_seconds(wav_path)

        display_words = tokenize_display_words(raw_text)
        local_words = align_boundaries_to_display_words(display_words, boundaries, audio_dur)

        scene_audio_start = cursor_sec
        scene_audio_end = scene_audio_start + audio_dur

        # La escena visual abarca desde el inicio de su audio hasta la mitad de la pausa siguiente
        # (la última escena mantiene el padding final para un cierre limpio sin bucle).
        is_last = idx == len(scenes_cfg) - 1
        visual_start = 0.0 if idx == 0 else scene_audio_start - (pause_seconds * 0.5)
        visual_end = scene_audio_end + (outro_pad if is_last else pause_seconds * 0.5)

        start_frame = round(visual_start * fps)
        end_frame = round(visual_end * fps)
        duration_frames = max(1, end_frame - start_frame)

        global_words = []
        for w in local_words:
            ws = scene_audio_start + w["start"]
            we = scene_audio_start + w["end"]
            global_words.append(
                {
                    "text": w["text"],
                    "start": round(ws, 4),
                    "end": round(we, 4),
                    "startFrame": int(round(ws * fps)),
                    "endFrame": max(int(round(ws * fps)) + 1, int(round(we * fps))),
                }
            )

        timeline_scenes.append(
            {
                "id": scene_id,
                "index": idx,
                "text": raw_text,
                "badge": badge,
                "accent": accent,
                "audioStart": round(scene_audio_start, 4),
                "audioEnd": round(scene_audio_end, 4),
                "audioDuration": round(audio_dur, 4),
                "startFrame": start_frame,
                "endFrame": end_frame,
                "durationInFrames": duration_frames,
                "words": global_words,
            }
        )

        segments_to_concat.append(wav_path)
        cursor_sec = scene_audio_end

        if not is_last:
            segments_to_concat.append(pause_wav)
            cursor_sec += pause_seconds

    if outro_pad > 0:
        outro_wav = SCENES_AUDIO_DIR / "_outro_silence.wav"
        make_silence_wav(outro_wav, outro_pad)
        segments_to_concat.append(outro_wav)
        cursor_sec += outro_pad

    print(f"[FFmpeg] Uniendo {len(scenes_cfg)} escenas en {VOICEOVER_OUT.relative_to(ROOT_DIR)}...")
    concatenate_audio_with_ffmpeg(segments_to_concat, VOICEOVER_OUT)

    final_duration = get_audio_duration_seconds(VOICEOVER_OUT)
    total_frames = max(
        timeline_scenes[-1]["endFrame"],
        int(round(final_duration * fps)),
    )
    # Asegurar que la última escena llegue exactamente hasta total_frames
    timeline_scenes[-1]["endFrame"] = total_frames
    timeline_scenes[-1]["durationInFrames"] = total_frames - timeline_scenes[-1]["startFrame"]

    timeline_payload = {
        "voice": voice,
        "rate": rate,
        "pauseBetweenScenesSeconds": pause_seconds,
        "fps": fps,
        "width": int(config.get("width", 1080)),
        "height": int(config.get("height", 1920)),
        "totalDurationSeconds": round(final_duration, 4),
        "totalFrames": total_frames,
        "hasVoiceoverAudio": True,
        "scenes": timeline_scenes,
    }

    TIMELINE_OUT.parent.mkdir(parents=True, exist_ok=True)
    TIMELINE_OUT.write_text(json.dumps(timeline_payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[OK] Timeline guardado en {TIMELINE_OUT.relative_to(ROOT_DIR)}")
    print(f"[OK] Duración total: {final_duration:.2f}s ({total_frames} frames @ {fps} fps)")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as exc:
        print(f"[ERROR] Falló la generación de audio: {exc}", file=sys.stderr)
        sys.exit(1)
