import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, THEME } from './theme';

interface TopSceneBarProps {
  sceneTitle: string;
  sceneIndex: number;
  sceneStartFrame: number;
  accentColor: string;
  totalFrames: number;
}

export const TopSceneBar: React.FC<TopSceneBarProps> = ({
  sceneTitle,
  sceneIndex,
  sceneStartFrame,
  accentColor,
  totalFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.min(
    1,
    Math.max(0, frame / Math.max(1, totalFrames - 1))
  );

  const pillPop = spring({
    frame: Math.max(0, frame - sceneStartFrame),
    fps,
    config: { damping: 14, stiffness: 240, mass: 0.65 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 48,
        right: 48,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 14,
        pointerEvents: 'none',
        zIndex: 48,
      }}
    >
      {/* Barra fina de progreso global */}
      <div
        style={{
          width: '100%',
          height: 12,
          borderRadius: 999,
          backgroundColor: 'rgba(255, 253, 248, 0.72)',
          border: `3.5px solid ${THEME.ink}`,
          boxShadow: '0 3px 0 rgba(21, 24, 34, 0.28)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${Math.max(2, progress * 100)}%`,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${THEME.gold} 0%, ${accentColor} 100%)`,
            borderRight: progress < 0.995 ? `2.5px solid ${THEME.ink}` : 'none',
          }}
        />
      </div>

      {/* Píldora pequeña con el título de la escena */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          padding: '7px 20px',
          borderRadius: 999,
          backgroundColor: 'rgba(255, 253, 248, 0.94)',
          border: `4px solid ${THEME.ink}`,
          boxShadow: `0 4px 0 ${THEME.ink}`,
          transform: `scale(${0.86 + pillPop * 0.14}) translateY(${(1 - pillPop) * -8}px)`,
        }}
      >
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: 999,
            backgroundColor: accentColor,
            border: `2.5px solid ${THEME.ink}`,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 21,
            letterSpacing: 1.4,
            color: THEME.ink,
            textTransform: 'uppercase',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          {`ESCENA ${sceneIndex + 1} • ${sceneTitle}`}
        </span>
      </div>
    </div>
  );
};
