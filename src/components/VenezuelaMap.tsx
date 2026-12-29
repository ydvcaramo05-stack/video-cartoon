import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_FAMILY, THEME } from './theme';

interface VenezuelaMapProps {
  showSign?: boolean;
  signText?: string;
  startFrame?: number;
  width?: number;
  style?: React.CSSProperties;
}

/**
 * Silueta estilizada 2D cartoon de Venezuela con relieve,
 * franjas tricolor sutiles y cartel "IA GRATIS".
 */
export const VenezuelaMap: React.FC<VenezuelaMapProps> = ({
  showSign = true,
  signText = 'IA GRATIS',
  startFrame = 12,
  width = 430,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mapPop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 11, stiffness: 185, mass: 0.8 },
  });

  const signPop = spring({
    frame: Math.max(0, frame - (startFrame + 16)),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.7 },
  });

  const floatY = Math.sin(frame * 0.11) * 5;

  // Path estilizado reconocible de Venezuela (Lago de Maracaibo, Falcón, costa norte, Delta, Guayana y Amazonas)
  const vePath =
    'M95 148 L72 132 L54 146 L46 172 L58 196 L38 220 L52 246 L76 238 L92 260 L120 278 L146 286 L154 316 L186 350 L206 346 L218 320 L256 322 L286 300 L306 270 L328 258 L334 226 L354 210 L368 182 L352 162 L332 152 L310 132 L280 128 L258 110 L236 120 L206 112 L176 116 L152 104 L132 114 L118 96 L104 116 Z';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: width * 0.96,
        transform: `translateY(${floatY}px) scale(${0.65 + mapPop * 0.35})`,
        opacity: Math.min(1, mapPop * 1.4),
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 410 390"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="ve-clip">
            <path d={vePath} />
          </clipPath>
        </defs>

        {/* Destello circular detrás del mapa */}
        <circle cx="206" cy="204" r="168" fill="#FFF7E8" stroke={THEME.ink} strokeWidth="5" strokeDasharray="16 14" opacity="0.88" />
        <circle cx="206" cy="204" r="144" fill="#FFE6A3" opacity="0.55" />

        {/* Sombra offset cartoon del mapa */}
        <g transform="translate(9, 11)">
          <path d={vePath} fill={THEME.ink} />
        </g>

        {/* Cuerpo principal del mapa con franjas tricolor limpias */}
        <g clipPath="url(#ve-clip)">
          <rect x="0" y="90" width="410" height="92" fill="#FFD13B" />
          <rect x="0" y="182" width="410" height="84" fill="#1D56B8" />
          <rect x="0" y="266" width="410" height="106" fill="#D9363E" />
          {/* Arco de estrellas blancas sutil */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const ang = Math.PI + 0.38 + i * 0.39;
            const cx = 204 + Math.cos(ang) * 46;
            const cy = 240 + Math.sin(ang) * 28;
            return <circle key={i} cx={cx} cy={cy} r="4.5" fill={THEME.white} />;
          })}
          {/* Líneas suaves de relieve topográfico */}
          <path
            d="M112 200Q160 184 218 202T318 190"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M166 290Q216 266 286 282"
            stroke="rgba(21,24,34,0.14)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Lago de Maracaibo */}
        <ellipse cx="86" cy="184" rx="16" ry="22" fill={THEME.skyTop} stroke={THEME.ink} strokeWidth="4" />

        {/* Contorno negro grueso exterior de Venezuela */}
        <path
          d={vePath}
          fill="none"
          stroke={THEME.ink}
          strokeWidth="8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Pin de ubicación en Caracas/Centro */}
        <g transform="translate(206, 134)">
          <path
            d="M0 0C-15 -18 -20 -30 -20 -40C-20 -52 -11 -60 0 -60C11 -60 20 -52 20 -40C20 -30 15 -18 0 0Z"
            fill={THEME.red}
            stroke={THEME.ink}
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="-40" r="8" fill={THEME.white} stroke={THEME.ink} strokeWidth="3.5" />
        </g>

        {/* Estrellas brillantes alrededor */}
        <path
          d="M52 96L57 109L70 114L57 119L52 132L47 119L34 114L47 109Z"
          fill={THEME.gold}
          stroke={THEME.ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M356 106L360 116L370 120L360 124L356 134L352 124L342 120L352 116Z"
          fill={THEME.tealLight}
          stroke={THEME.ink}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Cartel "IA GRATIS" flotante con contorno grueso */}
      {showSign && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 24,
            transform: `translateX(-50%) scale(${signPop}) rotate(-3deg)`,
            backgroundColor: THEME.white,
            border: `6px solid ${THEME.ink}`,
            borderRadius: 24,
            padding: '10px 28px',
            boxShadow: `0 9px 0 ${THEME.ink}`,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: THEME.teal,
              border: `3.5px solid ${THEME.ink}`,
            }}
          />
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 40,
              letterSpacing: 1,
              color: THEME.ink,
            }}
          >
            {signText}
          </span>
        </div>
      )}
    </div>
  );
};
