import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from './theme';

/**
 * Guirnalda de luces navideñas cálidas en la parte superior del entorno.
 */
export const ChristmasLights: React.FC<{ top?: number }> = ({ top = 0 }) => {
  const frame = useCurrentFrame();
  const colors = [THEME.red, THEME.gold, THEME.tealLight, '#FF758F', THEME.gold];

  return (
    <svg
      width="1080"
      height="130"
      viewBox="0 0 1080 130"
      fill="none"
      style={{ position: 'absolute', top, left: 0, pointerEvents: 'none', zIndex: 18 }}
    >
      {/* Cable curvo */}
      <path
        d="M-10 24 Q 180 88 360 32 T 720 34 T 1090 22"
        stroke={THEME.ink}
        strokeWidth="6"
        fill="none"
      />
      {[55, 130, 210, 290, 385, 470, 555, 640, 735, 825, 910, 995].map((x, idx) => {
        const y =
          x < 360
            ? 24 + Math.sin((x / 360) * Math.PI) * 34
            : x < 720
            ? 32 + Math.sin(((x - 360) / 360) * Math.PI) * 28
            : 28 + Math.sin(((x - 720) / 360) * Math.PI) * 30;
        const glow = 0.65 + 0.35 * Math.sin(frame * 0.14 + idx * 1.1);
        const col = colors[idx % colors.length];
        return (
          <g key={x} transform={`translate(${x}, ${y})`}>
            <circle cx="0" cy="18" r="22" fill={col} opacity={0.18 * glow} />
            <rect x="-5" y="0" width="10" height="8" rx="2" fill={THEME.ink} />
            <ellipse
              cx="0"
              cy="17"
              rx="9"
              ry="12"
              fill={col}
              stroke={THEME.ink}
              strokeWidth="3.5"
            />
            <circle cx="-2.5" cy="13" r="2.6" fill={THEME.white} opacity="0.85" />
          </g>
        );
      })}
    </svg>
  );
};

/**
 * Copos de nieve/destellos suaves animados para ambiente navideño sin saturar.
 */
export const FestiveSnowfall: React.FC<{ count?: number; color?: string }> = ({
  count = 18,
  color = 'rgba(255,255,255,0.85)',
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 12,
      }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const seedX = (i * 173 + 67) % 1080;
        const speed = 1.1 + (i % 5) * 0.45;
        const size = 6 + (i % 4) * 3.5;
        const y = ((i * 137 + frame * speed) % 2040) - 60;
        const x = seedX + Math.sin(frame * 0.03 + i * 1.7) * 24;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: size,
              height: size,
              borderRadius: 999,
              backgroundColor: color,
              border: '1.5px solid rgba(21,24,34,0.18)',
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Planta cartoon en maceta terracota.
 */
export const PottedPlant: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <svg
    width="110"
    height="150"
    viewBox="0 0 110 150"
    fill="none"
    style={{ position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: 'bottom center' }}
  >
    <path d="M55 96C34 72 16 62 12 40C34 40 50 58 55 82" fill={THEME.pineGreen} stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M55 94C76 70 94 58 98 34C74 36 58 56 55 82" fill={THEME.teal} stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M55 84C42 52 46 22 58 10C70 28 70 58 55 84Z" fill="#2BB673" stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
    <path d="M24 94H86L76 142H34L24 94Z" fill="#D9724B" stroke={THEME.ink} strokeWidth="5" strokeLinejoin="round" />
    <rect x="18" y="84" width="74" height="16" rx="6" fill="#E98A62" stroke={THEME.ink} strokeWidth="5" />
  </svg>
);

/**
 * Arranque de zócalo/moldura arquitectónica inferior.
 */
export const WainscotingWall: React.FC<{ wallColor?: string; panelColor?: string; top?: number }> = ({
  wallColor = THEME.warmWall,
  panelColor = '#DEC79E',
  top = 980,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top,
      bottom: 0,
      backgroundColor: wallColor,
      borderTop: `6px solid ${THEME.ink}`,
      overflow: 'hidden',
    }}
  >
    {/* Paneles moldurados */}
    <div style={{ display: 'flex', justifyContent: 'space-around', padding: '26px 22px 0' }}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            width: 210,
            height: 280,
            backgroundColor: panelColor,
            border: `4.5px solid ${THEME.ink}`,
            borderRadius: 16,
            boxShadow: 'inset 0 -10px 0 rgba(21,24,34,0.08)',
          }}
        />
      ))}
    </div>
    {/* Piso de madera con perspectiva */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 410,
        backgroundColor: THEME.woodMid,
        borderTop: `6px solid ${THEME.ink}`,
      }}
    >
      {[0, 1, 2, 3, 4].map((row) => (
        <div
          key={row}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: row * 78,
            height: 4,
            backgroundColor: THEME.woodDark,
            opacity: 0.45,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(21,24,34,0.18) 0%, rgba(21,24,34,0.04) 40%, rgba(21,24,34,0.22) 100%)',
        }}
      />
    </div>
  </div>
);
