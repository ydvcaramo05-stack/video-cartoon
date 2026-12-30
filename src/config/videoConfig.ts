import scenesConfig from '../../config/scenes.json';
import rawTimeline from '../data/timeline.json';

export interface WordTiming {
  text: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export interface SceneTimeline {
  id: string;
  index: number;
  text: string;
  badge: string;
  accent: string;
  audioStart: number;
  audioEnd: number;
  audioDuration: number;
  startFrame: number;
  endFrame: number;
  durationInFrames: number;
  words: WordTiming[];
}

export interface TimelineData {
  voice: string;
  rate: string;
  pauseBetweenScenesSeconds: number;
  fps: number;
  width: number;
  height: number;
  totalDurationSeconds: number;
  totalFrames: number;
  hasVoiceoverAudio: boolean;
  scenes: SceneTimeline[];
}

/**
 * Variables rápidas de referencia (la fuente de verdad editable está en config/scenes.json
 * y en scripts/generate_audio.py).
 */
export const DEFAULT_VOICE = scenesConfig.voice; // "es-MX-JorgeNeural"
export const DEFAULT_RATE = scenesConfig.rate; // "+18%"
export const PAUSE_BETWEEN_SCENES_SECONDS = scenesConfig.pauseBetweenScenesSeconds; // 0.08

export const TIMELINE = rawTimeline as TimelineData;
export const VIDEO_FPS = TIMELINE.fps;
export const VIDEO_WIDTH = TIMELINE.width;
export const VIDEO_HEIGHT = TIMELINE.height;
export const VIDEO_TOTAL_FRAMES = TIMELINE.totalFrames;

export function normalizeWordKey(word: string): string {
  return word
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();
}

/**
 * Devuelve el frame LOCAL dentro de una escena cuando se pronuncia alguna de las
 * palabras clave indicadas (calculado dinámicamente desde el audio real de Edge TTS).
 */
export function getKeywordLocalFrame(
  words: WordTiming[],
  targets: string[],
  sceneStartFrame: number,
  durationInFrames: number,
  fallbackRatio: number
): number {
  const normalizedTargets = targets.map(normalizeWordKey);
  const match = words.find((w) => {
    const key = normalizeWordKey(w.text);
    return normalizedTargets.some((t) => key === t || key.includes(t));
  });
  if (match) {
    return Math.max(
      0,
      Math.min(Math.max(1, durationInFrames - 2), match.startFrame - sceneStartFrame)
    );
  }
  return Math.max(
    0,
    Math.min(Math.max(1, durationInFrames - 2), Math.round(durationInFrames * fallbackRatio))
  );
}

/**
 * Devuelve true si la voz está activa en el frame global indicado.
 */
export function isVoiceSpeakingAtFrame(
  words: WordTiming[],
  globalFrame: number
): boolean {
  return words.some(
    (w) => globalFrame >= w.startFrame && globalFrame <= w.endFrame
  );
}
