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
  stroke: string;
}

const VIVID_PILLS: PillPalette[] = [
  { bg: '#FFD60A', fg: THEME.ink, stroke: 'none' }, // Amarillo vivo
  { bg: '#FF3B4E', fg: THEME.white, stroke: `2.5px ${THEME.ink}` }, // Rojo vivo
  { bg: '#22C55E', fg: THEME.ink, stroke: 'none' }, // Verde vivo
  { bg: '#38BDF8', fg: THEME.ink, stroke: 'none' }, // Azul vivo
];

const EMPHASIS_YELLOW = ['GRATIS', 'IA', '3.000', 'MIL', 'TRES', 'BS', 'BOLÍVARES', 'COMPLETA', 'SOLUCIÓN'];
const EMPHASIS_RED = ['NAVIDAD', 'DOSCIENTOS', 'DÓLARES', 'MISTERIO', 'OFERTA', 'FIJADO', 'SIETE', 'DÍAS'];
const EMPHASIS_GREEN = ['VENEZUELA', 'ANIMADOS', 'GUÍA', 'CELULAR', 'REALES'];
const EMPHASIS_BLUE = ['VIDEOS', 'MAPAS', 'DATOS', 'VIRALES', 'ENLACE', 'DESCRIPCIÓN', 'PERSONAJES', 'ESCENAS'];

function normalizeToken(text: string): string {
  return text
    .toUpperCase()
    .replace(/[^A-Z0-9ÁÉÍÓÚÑÜ.]/g, '');
}

function getPillPalette(wordText: string, wordIndex: number): PillPalette {
  const clean = normalizeToken(wordText);
  if (EMPHASIS_YELLOW.includes(clean)) return VIVID_PILLS[0];
  if (EMPHASIS_RED.includes(clean)) return VIVID_PILLS[1];
  if (EMPHASIS_GREEN.includes(clean)) return VIVID_PILLS[2];
  if (EMPHASIS_BLUE.includes(clean)) return VIVID_PILLS[3];
  return VIVID_PILLS[wordIndex % VIVID_PILLS.length];
}

function chunkWords(
  words: WordTiming[],
  maxWordsPerChunk = 3,
  maxChars = 19
): WordChunk[] {
  const chunks: WordChunk[] = [];
  let current: WordTiming[] = [];
  let charCount = 0;
  let chunkStartIdx = 0;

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
        globalStartIndex: chunkStartIdx,
      });
      current = [];
      charCount = 0;
      chunkStartIdx = i;
    }
    current.push(w);
    charCount += w.text.length + (current.length > 1 ? 1 : 0);
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startFrame: current[0].startFrame,
      endFrame: current[current.length - 1].endFrame,
      globalStartIndex: chunkStartIdx,
    });
  }

  return chunks;
}

export const KaraokeSubtitles: React.FC<KaraokeSubtitlesProps> = ({
  words,
  sceneStartFrame,
}) => {
  const frame = useCurrentFrame(); // frame global
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => chunkWords(words, 3, 19), [words]);

  let activeChunkIndex = -1;
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const nextStart =
      i < chunks.length - 1 ? chunks[i + 1].startFrame : c.endFrame + 120;
    if (frame >= c.startFrame - 3 && frame < nextStart) {
      activeChunkIndex = i;
      break;
    }
  }
  if (activeChunkIndex === -1 && chunks.length > 0 && frame >= sceneStartFrame) {
    if (frame < chunks[0].startFrame) {
      activeChunkIndex = 0;
    } else {
      activeChunkIndex = chunks.length - 1;
    }
  }

  if (activeChunkIndex === -1) return null;
  const activeChunk = chunks[activeChunkIndex];
  const chunkChars = activeChunk.words.map((w) => w.text).join(' ').length;

  const fontSize = chunkChars > 22 ? 46 : chunkChars > 17 ? 52 : 58;

  const chunkPop = spring({
    frame: Math.max(0, frame - activeChunk.startFrame),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.62 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 146,
        left: 36,
        right: 36,
        height: 158,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 42,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          alignContent: 'center',
          gap: '8px 6px',
          maxWidth: 980,
          transform: `scale(${0.92 + chunkPop * 0.08}) translateY(${(1 - chunkPop) * 8}px)`,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const isActive =
            frame >= word.startFrame - 1 && frame <= word.endFrame + 2;
          const isSpoken = frame > word.endFrame + 2;
          const palette = getPillPalette(
            word.text,
            activeChunk.globalStartIndex + idx
          );

          const wordPop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 11, stiffness: 310, mass: 0.5 },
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
                letterSpacing: 0.4,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                // Mismo padding y borde reservado para evitar saltos bruscos entre líneas
                padding: '6px 16px',
                borderRadius: 999,
                border: isActive
                  ? `4.5px solid ${THEME.ink}`
                  : '4.5px solid transparent',
                backgroundColor: isActive ? palette.bg : 'transparent',
                color: isActive
                  ? palette.fg
                  : isSpoken
                  ? THEME.white
                  : 'rgba(255, 255, 255, 0.92)',
                WebkitTextStroke: isActive
                  ? palette.stroke
                  : `9.5px ${THEME.ink}`,
                paintOrder: 'stroke fill',
                boxShadow: isActive ? `0 6px 0 ${THEME.ink}` : 'none',
                textShadow: isActive
                  ? palette.fg === THEME.white
                    ? `0 3px 0 ${THEME.ink}`
                    : 'none'
                  : `0 6px 0 rgba(21, 24, 34, 0.42)`,
                transform: isActive
                  ? `scale(${1 + wordPop * 0.06}) translateY(-${wordPop * 3}px)`
                  : 'scale(1)',
                transition: 'none',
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
