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
export const DEFAULT_VOICE = scenesConfig.voice; // "es-CO-GonzaloNeural"
export const DEFAULT_RATE = scenesConfig.rate; // "+13%"
export const PAUSE_BETWEEN_SCENES_SECONDS = scenesConfig.pauseBetweenScenesSeconds; // 0.2

export const TIMELINE = rawTimeline as TimelineData;
export const VIDEO_FPS = TIMELINE.fps;
export const VIDEO_WIDTH = TIMELINE.width;
export const VIDEO_HEIGHT = TIMELINE.height;
export const VIDEO_TOTAL_FRAMES = TIMELINE.totalFrames;

/**
 * Devuelve true si la voz está activa en el frame global indicado
 * (útil para sincronizar la animación de la boca del personaje 2D).
 */
export function isVoiceSpeakingAtFrame(
  words: WordTiming[],
  globalFrame: number
): boolean {
  return words.some(
    (w) => globalFrame >= w.startFrame && globalFrame <= w.endFrame
  );
}
