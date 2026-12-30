import React, { useMemo } from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { WordTiming } from '../config/videoConfig';
import { FONT_FAMILY } from './theme';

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

const KEYWORD_STYLES: Array<{ keys: string[]; palette: PillPalette }> = [
  { keys: ['GRATIS', 'ILIMITADOS', 'VOZ', 'RENDERICE'], palette: { bg: '#22C55E', fg: '#052E16' } },
  { keys: ['ANTIGRAVITY', 'SUBTITULOS', 'GUIA', 'ENLACE'], palette: { bg: '#38BDF8', fg: '#082F49' } },
  { keys: ['GITHUB', 'AUTOMATICO', 'FLUJO'], palette: { bg: '#818CF8', fg: '#FFFFFF' } },
  { keys: ['VENEZUELA', '3000', 'BS', 'NAVIDAD', '7', 'COMENTA'], palette: { bg: '#F59E0B', fg: '#0B0F1A' } },
];

const DEFAULT_ACTIVE: PillPalette = { bg: '#F8FAFC', fg: '#0B0F1A' };

function normKey(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
}

function getWordPalette(text: string): PillPalette {
  const k = normKey(text);
  for (const entry of KEYWORD_STYLES) {
    if (entry.keys.includes(k)) return entry.palette;
  }
  return DEFAULT_ACTIVE;
}

function chunkWords(
  words: WordTiming[],
  maxWordsPerChunk = 4,
  maxChars = 24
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

  const chunks = useMemo(() => chunkWords(words, 4, 24), [words]);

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
  const fontSize = chunkChars > 24 ? 42 : chunkChars > 19 ? 46 : 52;

  const chunkPop = spring({
    frame: Math.max(0, frame - activeChunk.startFrame),
    fps,
    config: { damping: 16, stiffness: 280, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 132,
        left: 44,
        right: 44,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 55,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px 8px',
          maxWidth: 960,
          padding: '16px 26px',
          borderRadius: 26,
          backgroundColor: 'rgba(11, 15, 26, 0.84)',
          border: '2px solid rgba(148, 163, 184, 0.24)',
          boxShadow: '0 14px 40px rgba(0, 0, 0, 0.55)',
          transform: `scale(${0.94 + chunkPop * 0.06})`,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const isActive =
            frame >= word.startFrame - 1 && frame <= word.endFrame + 2;
          const isSpoken = frame > word.endFrame + 2;
          const palette = getWordPalette(word.text);
          const wordPop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 12, stiffness: 320, mass: 0.45 },
              })
            : 0;

          return (
            <span
              key={`${activeChunkIndex}-${idx}-${word.text}`}
              style={{
                display: 'inline-block',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize,
                lineHeight: 1.12,
                padding: '4px 12px',
                borderRadius: 14,
                backgroundColor: isActive ? palette.bg : 'transparent',
                color: isActive
                  ? palette.fg
                  : isSpoken
                  ? '#F8FAFC'
                  : 'rgba(226, 232, 240, 0.62)',
                transform: isActive ? `scale(${1 + wordPop * 0.06})` : 'scale(1)',
                boxShadow: isActive ? '0 4px 14px rgba(0,0,0,0.35)' : 'none',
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
