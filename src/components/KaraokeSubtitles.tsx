import React, { useMemo } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { WordTiming } from '../config/videoConfig';
import { FONT_FAMILY, THEME } from './theme';

interface KaraokeSubtitlesProps {
  words: WordTiming[];
  accentColor: string;
  sceneStartFrame: number;
}

interface WordChunk {
  words: WordTiming[];
  startFrame: number;
  endFrame: number;
  globalStartIndex: number;
}

interface PillPalette {
  bg: string;
  fg: string;
}

const PALETTE: PillPalette[] = [
  { bg: '#FFD60A', fg: THEME.ink }, // Amarillo
  { bg: '#FF3B4E', fg: THEME.white }, // Rojo
  { bg: '#22C55E', fg: THEME.ink }, // Verde
  { bg: '#38BDF8', fg: THEME.ink }, // Azul
];

const YELLOW_KEYS = ['DOLARES', 'GUIA', 'VENEZUELA', '3000', 'MIL', 'TRES', 'BS', 'BOLIVARES', 'PERFIL'];
const RED_KEYS = ['PLATA', 'DOSCIENTOS', 'NAVIDAD', 'SIETE', 'DIAS', 'COMENTA', 'DEJA'];
const GREEN_KEYS = ['GRATIS', 'ILIMITADOS', 'ANIMADOS', 'IA', 'ARTIFICIAL'];
const BLUE_KEYS = ['VIDEOS', 'ENLACE', 'CURSOS', 'INTELIGENCIA'];

function normKey(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
}

function getWordPalette(text: string, idx: number): PillPalette {
  const k = normKey(text);
  if (YELLOW_KEYS.includes(k)) return PALETTE[0];
  if (RED_KEYS.includes(k)) return PALETTE[1];
  if (GREEN_KEYS.includes(k)) return PALETTE[2];
  if (BLUE_KEYS.includes(k)) return PALETTE[3];
  return PALETTE[idx % PALETTE.length];
}

function chunkWords(
  words: WordTiming[],
  maxWordsPerChunk = 3,
  maxChars = 19
): WordChunk[] {
  const chunks: WordChunk[] = [];
  let current: WordTiming[] = [];
  let charCount = 0;
  let startIdx = 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const nextLen = charCount + w.text.length + (current.length > 0 ? 1 : 0);
    if (
      current.length > 0 &&
      (current.length >= maxWordsPerChunk || nextLen > maxChars)
    ) {
      chunks.push({
        words: current,
        startFrame: current[0].startFrame,
        endFrame: current[current.length - 1].endFrame,
        globalStartIndex: startIdx,
      });
      current = [];
      charCount = 0;
      startIdx = i;
    }
    current.push(w);
    charCount += w.text.length + (current.length > 1 ? 1 : 0);
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startFrame: current[0].startFrame,
      endFrame: current[current.length - 1].endFrame,
      globalStartIndex: startIdx,
    });
  }

  return chunks;
}

export const KaraokeSubtitles: React.FC<KaraokeSubtitlesProps> = ({
  words,
  sceneStartFrame,
}) => {
  const frame = useCurrentFrame(); // global frame
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => chunkWords(words, 3, 19), [words]);

  let activeChunkIndex = -1;
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const nextStart =
      i < chunks.length - 1 ? chunks[i + 1].startFrame : c.endFrame + 120;
    if (frame >= c.startFrame - 2 && frame < nextStart) {
      activeChunkIndex = i;
      break;
    }
  }
  if (activeChunkIndex === -1 && chunks.length > 0 && frame >= sceneStartFrame) {
    activeChunkIndex = frame < chunks[0].startFrame ? 0 : chunks.length - 1;
  }
  if (activeChunkIndex === -1) return null;

  const activeChunk = chunks[activeChunkIndex];
  const chunkChars = activeChunk.words.map((w) => w.text).join(' ').length;
  const fontSize = chunkChars > 20 ? 48 : chunkChars > 15 ? 54 : 60;

  const chunkPop = spring({
    frame: Math.max(0, frame - activeChunk.startFrame),
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.55 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 196,
        left: 36,
        right: 36,
        height: 150,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 6px',
          maxWidth: 980,
          transform: `scale(${0.92 + chunkPop * 0.08})`,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const isActive =
            frame >= word.startFrame - 1 && frame <= word.endFrame + 2;
          const palette = getWordPalette(
            word.text,
            activeChunk.globalStartIndex + idx
          );
          const wordPop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 11, stiffness: 320, mass: 0.45 },
              })
            : 0;

          return (
            <span
              key={`${activeChunkIndex}-${idx}-${word.text}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize,
                lineHeight: 1.04,
                letterSpacing: 0.5,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                padding: '6px 16px',
                borderRadius: 999,
                border: isActive
                  ? `4.5px solid ${THEME.ink}`
                  : '4.5px solid transparent',
                backgroundColor: isActive ? palette.bg : 'transparent',
                color: isActive ? palette.fg : THEME.white,
                WebkitTextStroke: isActive
                  ? palette.fg === THEME.white
                    ? `2.5px ${THEME.ink}`
                    : 'none'
                  : `10px ${THEME.ink}`,
                paintOrder: 'stroke fill',
                boxShadow: isActive ? `0 6px 0 ${THEME.ink}` : 'none',
                textShadow: isActive
                  ? palette.fg === THEME.white
                    ? `0 3px 0 ${THEME.ink}`
                    : 'none'
                  : `0 6px 0 rgba(21, 24, 34, 0.45)`,
                transform: isActive
                  ? `scale(${1 + wordPop * 0.08}) translateY(-${wordPop * 3}px)`
                  : 'scale(1)',
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
