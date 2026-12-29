#!/usr/bin/env python3
"""
Genera efectos de sonido (SFX) cortos y limpios estilo 2D cartoon
en public/sfx/*.wav usando únicamente la librería estándar de Python.
"""
from __future__ import annotations

import math
import os
import random
import struct
import wave
from pathlib import Path

SAMPLE_RATE = 44100
OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "sfx"


def clamp(v: float, lo: float = -1.0, hi: float = 1.0) -> float:
    return max(lo, min(hi, v))


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for s in samples:
            val = int(clamp(s) * 32767.0)
            frames.extend(struct.pack("<h", val))
        wf.writeframes(bytes(frames))


def make_pop(duration: float = 0.14) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    phase = 0.0
    for i in range(n):
        t = i / SAMPLE_RATE
        u = i / max(1, n - 1)
        freq = 320.0 + 620.0 * math.exp(-u * 6.5) + 180.0 * (u**0.4)
        env = math.sin(min(1.0, u * 18.0) * math.pi * 0.5) * math.exp(-u * 9.0)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        sample = (0.85 * math.sin(phase) + 0.15 * math.sin(2.0 * phase)) * env * 0.65
        out.append(sample)
    return out


def make_whoosh(duration: float = 0.28) -> list[float]:
    rng = random.Random(42)
    n = int(SAMPLE_RATE * duration)
    out = []
    lp = 0.0
    bp = 0.0
    for i in range(n):
        u = i / max(1, n - 1)
        noise = rng.uniform(-1.0, 1.0)
        # Filtro paso-banda simple con barrido de frecuencia
        cutoff = 0.04 + 0.22 * math.sin(u * math.pi)
        lp += cutoff * (noise - lp)
        bp = noise - lp
        filtered = 0.55 * lp + 0.45 * bp * (0.2 + 0.8 * math.sin(u * math.pi))
        env = math.sin(u * math.pi) ** 1.7
        out.append(filtered * env * 0.48)
    return out


def make_chime(duration: float = 0.55) -> list[float]:
    # Acorde brillante navideño (E6, G#6, B6) con ataque suave
    freqs = [1318.5, 1661.2, 1975.5]
    n = int(SAMPLE_RATE * duration)
    out = [0.0] * n
    for idx, f in enumerate(freqs):
        start = int(idx * 0.045 * SAMPLE_RATE)
        for i in range(start, n):
            t = (i - start) / SAMPLE_RATE
            env = (1.0 - math.exp(-t * 160.0)) * math.exp(-t * 5.8)
            s = (
                0.7 * math.sin(2.0 * math.pi * f * t)
                + 0.2 * math.sin(2.0 * math.pi * f * 2.0 * t)
                + 0.1 * math.sin(2.0 * math.pi * f * 3.0 * t)
            )
            out[i] += s * env * 0.24
    return out


def make_slash(duration: float = 0.24) -> list[float]:
    # Golpe/tachón cartoon corto descendente para +$200 USD
    rng = random.Random(7)
    n = int(SAMPLE_RATE * duration)
    out = []
    phase = 0.0
    lp = 0.0
    for i in range(n):
        u = i / max(1, n - 1)
        freq = 540.0 * ((1.0 - u) ** 1.3) + 120.0
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        tone = math.sin(phase) + 0.35 * (1.0 if math.sin(phase) >= 0 else -1.0)
        noise = rng.uniform(-1.0, 1.0)
        lp += 0.25 * (noise - lp)
        env = math.sin(min(1.0, u * 16.0) * math.pi * 0.5) * math.exp(-u * 6.5)
        out.append((0.55 * tone + 0.45 * lp) * env * 0.40)
    return out


def make_click(duration: float = 0.09) -> list[float]:
    n = int(SAMPLE_RATE * duration)
    out = []
    phase = 0.0
    for i in range(n):
        u = i / max(1, n - 1)
        freq = 900.0 + 500.0 * (1.0 - u)
        phase += 2.0 * math.pi * freq / SAMPLE_RATE
        env = math.exp(-u * 18.0)
        out.append(math.sin(phase) * env * 0.48)
    return out


def make_rise(duration: float = 0.58) -> list[float]:
    notes = [523.25, 659.25, 783.99, 1046.50]  # C5 E5 G5 C6
    n = int(SAMPLE_RATE * duration)
    out = [0.0] * n
    for idx, f in enumerate(notes):
        start = int(idx * 0.075 * SAMPLE_RATE)
        for i in range(start, n):
            t = (i - start) / SAMPLE_RATE
            env = (1.0 - math.exp(-t * 140.0)) * math.exp(-t * 6.5)
            s = (
                0.75 * math.sin(2.0 * math.pi * f * t)
                + 0.25 * math.sin(2.0 * math.pi * f * 2.0 * t)
            )
            out[i] += s * env * 0.22
    return out


def main() -> None:
    effects = {
        "pop.wav": make_pop(),
        "whoosh.wav": make_whoosh(),
        "chime.wav": make_chime(),
        "slash.wav": make_slash(),
        "click.wav": make_click(),
        "rise.wav": make_rise(),
    }
    for filename, samples in effects.items():
        path = OUT_DIR / filename
        write_wav(path, samples)
        print(f"[SFX] Generado {path.relative_to(OUT_DIR.parent.parent)}")


if __name__ == "__main__":
    main()
