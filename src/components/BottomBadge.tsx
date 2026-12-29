import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, THEME } from './theme';

interface BottomBadgeProps {
  text: string;
  accentColor: string;
}

export const BottomBadge: React.FC<BottomBadgeProps> = ({ text, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.7 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 112,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '16px 34px',
          backgroundColor: accentColor,
          border: `6px solid ${THEME.ink}`,
          borderRadius: 999,
          boxShadow: `0 9px 0 ${THEME.ink}`,
          transform: `scale(${0.75 + pop * 0.25}) translateY(${(1 - pop) * 38}px)`,
        }}
      >
        {/* Estrella / destello navideño SVG */}
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 2L17.2 9.8L25.5 11L19.4 16.6L21 25L14 20.8L7 25L8.6 16.6L2.5 11L10.8 9.8L14 2Z"
            fill={THEME.gold}
            stroke={THEME.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>

        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 34,
            letterSpacing: 1.4,
            color: THEME.white,
            textTransform: 'uppercase',
            textShadow: `0 3px 0 ${THEME.ink}`,
            whiteSpace: 'nowrap',
          }}
        >
          {text}
        </span>

        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <path
            d="M14 2L17.2 9.8L25.5 11L19.4 16.6L21 25L14 20.8L7 25L8.6 16.6L2.5 11L10.8 9.8L14 2Z"
            fill={THEME.gold}
            stroke={THEME.ink}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
