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
}

function chunkWords(words: WordTiming[], maxWordsPerChunk = 4, maxChars = 25): WordChunk[] {
  const chunks: WordChunk[] = [];
  let current: WordTiming[] = [];
  let charCount = 0;

  for (const w of words) {
    const nextLen = charCount + w.text.length + (current.length > 0 ? 1 : 0);
    if (
      current.length > 0 &&
      (current.length >= maxWordsPerChunk || nextLen > maxChars)
    ) {
      chunks.push({
        words: current,
        startFrame: current[0].startFrame,
        endFrame: current[current.length - 1].endFrame,
      });
      current = [];
      charCount = 0;
    }
    current.push(w);
    charCount += w.text.length + (current.length > 1 ? 1 : 0);
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startFrame: current[0].startFrame,
      endFrame: current[current.length - 1].endFrame,
    });
  }

  return chunks;
}

export const KaraokeSubtitles: React.FC<KaraokeSubtitlesProps> = ({
  words,
  accentColor,
  sceneStartFrame,
}) => {
  const frame = useCurrentFrame(); // global frame when rendered outside Sequence
  const { fps } = useVideoConfig();

  const chunks = useMemo(() => chunkWords(words, 4, 24), [words]);

  // Encontrar el bloque activo
  let activeChunkIndex = -1;
  for (let i = 0; i < chunks.length; i++) {
    const c = chunks[i];
    const nextStart = i < chunks.length - 1 ? chunks[i + 1].startFrame : c.endFrame + 120;
    if (frame >= c.startFrame - 4 && frame < nextStart) {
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

  const chunkPop = spring({
    frame: Math.max(0, frame - activeChunk.startFrame),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 112,
        left: 44,
        right: 44,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px 12px',
          maxWidth: 960,
          padding: '16px 26px',
          backgroundColor: 'rgba(255, 253, 248, 0.96)',
          border: `5.5px solid ${THEME.ink}`,
          borderRadius: 34,
          boxShadow: `0 9px 0 ${THEME.ink}`,
          transform: `scale(${0.92 + chunkPop * 0.08}) translateY(${(1 - chunkPop) * 14}px)`,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const isActive = frame >= word.startFrame - 1 && frame <= word.endFrame + 2;
          const isSpoken = frame > word.endFrame + 2;

          const wordPop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 11, stiffness: 290, mass: 0.55 },
              })
            : 0;

          return (
            <span
              key={`${activeChunkIndex}-${idx}-${word.text}`}
              style={{
                display: 'inline-block',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 52,
                lineHeight: 1.08,
                letterSpacing: -0.6,
                padding: isActive ? '5px 18px' : '5px 8px',
                borderRadius: 999,
                backgroundColor: isActive ? THEME.gold : 'transparent',
                color: isActive
                  ? THEME.ink
                  : isSpoken
                  ? THEME.ink
                  : '#5B6274',
                border: isActive
                  ? `4px solid ${THEME.ink}`
                  : '4px solid transparent',
                boxShadow: isActive ? `0 4px 0 ${THEME.ink}` : 'none',
                transform: isActive
                  ? `scale(${1 + wordPop * 0.07}) translateY(-${wordPop * 3}px)`
                  : 'scale(1)',
                textShadow: isActive ? 'none' : '0 1px 0 rgba(255,255,255,0.6)',
                WebkitTextStroke: '0px',
                position: 'relative',
              }}
            >
              {/* Subtle festive underline dot for active word */}
              {isActive && (
                <span
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: 6,
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: accentColor,
                    border: `2.5px solid ${THEME.ink}`,
                  }}
                />
              )}
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
