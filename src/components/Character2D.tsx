import React from 'react';
import { useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export type CharacterPose = 'explain' | 'present' | 'phone' | 'pointDown';
export type CharacterMood = 'happy' | 'excited' | 'serious' | 'surprised';

interface Character2DProps {
  pose?: CharacterPose;
  mood?: CharacterMood;
  isSpeaking?: boolean;
  christmasHat?: boolean;
  scale?: number;
  flipX?: boolean;
  style?: React.CSSProperties;
}

export const Character2D: React.FC<Character2DProps> = ({
  pose = 'explain',
  mood = 'happy',
  isSpeaking = false,
  christmasHat = true,
  scale = 1,
  flipX = false,
  style,
}) => {
  const frame = useCurrentFrame();

  // Respiración suave y viva
  const breatheY = Math.sin(frame * 0.1) * 4;
  const headTilt = Math.sin(frame * 0.08) * (isSpeaking ? 2.6 : 1.1);
  const armWave = Math.sin(frame * 0.16) * (isSpeaking ? 7 : 2.5);

  // Parpadeo natural cada ~82 frames
  const blinkCycle = frame % 86;
  const isBlinking = blinkCycle >= 78 && blinkCycle <= 82;

  // Lip-sync sencillo y expresivo cuando la voz está hablando
  const mouthOpen = isSpeaking ? Math.abs(Math.sin(frame * 0.68)) : 0;

  // Posición de cejas según estado de ánimo
  const browLeftRotate =
    mood === 'serious' ? 12 : mood === 'surprised' ? -10 : mood === 'excited' ? -6 : -3;
  const browRightRotate =
    mood === 'serious' ? -12 : mood === 'surprised' ? 10 : mood === 'excited' ? 6 : 3;
  const browYOffset = mood === 'surprised' || mood === 'excited' ? -5 : mood === 'serious' ? 3 : 0;

  const skin = '#F2C19E';
  const skinShadow = '#DDA37D';
  const hair = '#23202E';
  const jacket = '#1E6B52'; // Verde pino navideño limpio
  const jacketShadow = '#144D3B';
  const shirt = '#FFF7E8';
  const scarf = '#E63946';
  const scarfShadow = '#B82530';
  const pants = '#26324A';

  return (
    <div
      style={{
        width: 340,
        height: 460,
        transform: `translateY(${breatheY}px) scale(${scale}) scaleX(${flipX ? -1 : 1})`,
        transformOrigin: 'bottom center',
        ...style,
      }}
    >
      <svg
        width="340"
        height="460"
        viewBox="0 0 340 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sombra de contacto en el suelo / apoyo */}
        <ellipse cx="170" cy="442" rx="95" ry="14" fill="rgba(21,24,34,0.16)" />

        {/* PIERNAS */}
        <rect
          x="122"
          y="366"
          width="42"
          height="72"
          rx="16"
          fill={pants}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
        />
        <rect
          x="176"
          y="366"
          width="42"
          height="72"
          rx="16"
          fill={pants}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
        />

        {/* ZAPATOS */}
        <path
          d="M110 434C110 422 126 418 148 418H166V440H116C112 440 110 437 110 434Z"
          fill={THEME.gold}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
          strokeLinejoin="round"
        />
        <path
          d="M230 434C230 422 214 418 192 418H174V440H224C228 440 230 437 230 434Z"
          fill={THEME.gold}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
          strokeLinejoin="round"
        />

        {/* TORSO / CHAQUETA */}
        <path
          d="M104 236C104 214 128 202 170 202C212 202 236 214 236 236L242 372C242 384 230 392 216 392H124C110 392 98 384 98 372L104 236Z"
          fill={jacket}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeThick}
          strokeLinejoin="round"
        />
        {/* Sombra cel lateral del torso */}
        <path
          d="M196 206C220 210 234 222 236 240L240 370C240 382 228 389 216 389H196V206Z"
          fill={jacketShadow}
        />
        {/* Camisa central */}
        <path
          d="M145 206H195L188 372H152L145 206Z"
          fill={shirt}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
          strokeLinejoin="round"
        />
        {/* Cresta/botón dorado */}
        <circle cx="170" cy="272" r="5" fill={THEME.gold} stroke={THEME.ink} strokeWidth="3" />
        <circle cx="170" cy="306" r="5" fill={THEME.gold} stroke={THEME.ink} strokeWidth="3" />
        <circle cx="170" cy="340" r="5" fill={THEME.gold} stroke={THEME.ink} strokeWidth="3" />

        {/* BUFANDA NAVIDEÑA ROJA */}
        <path
          d="M116 208C146 226 194 226 224 208C228 220 225 234 214 240C188 250 152 250 126 240C115 234 112 220 116 208Z"
          fill={scarf}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
          strokeLinejoin="round"
        />
        {/* Punta de bufanda colgando */}
        <path
          d="M190 236L208 238L216 294L198 302L186 292L190 236Z"
          fill={scarf}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
          strokeLinejoin="round"
        />
        <path d="M187 284L214 282L216 294L198 302L186 292Z" fill={scarfShadow} />
        <line x1="194" y1="300" x2="192" y2="312" stroke={THEME.gold} strokeWidth="4" strokeLinecap="round" />
        <line x1="204" y1="300" x2="206" y2="312" stroke={THEME.gold} strokeWidth="4" strokeLinecap="round" />

        {/* BRAZO IZQUIERDO SEGÚN POSE */}
        {pose === 'pointDown' ? (
          <g transform={`translate(0, ${armWave * 0.4})`}>
            <path
              d="M108 236C80 250 66 286 76 322"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M108 236C80 250 66 286 76 322"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            <circle cx="80" cy="332" r="20" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
          </g>
        ) : (
          <g transform={`rotate(${armWave * 0.8}, 108, 236)`}>
            <path
              d="M108 236C72 246 58 278 66 308"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M108 236C72 246 58 278 66 308"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            <circle cx="68" cy="316" r="19" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
          </g>
        )}

        {/* BRAZO DERECHO SEGÚN POSE */}
        {pose === 'explain' && (
          <g transform={`rotate(${-14 + armWave * 1.1}, 230, 236)`}>
            <path
              d="M230 236C268 230 284 198 282 162"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M230 236C268 230 284 198 282 162"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            {/* Mano señalando hacia la escena */}
            <circle cx="282" cy="154" r="20" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
            <rect
              x="278"
              y="118"
              width="12"
              height="28"
              rx="6"
              transform="rotate(14, 284, 132)"
              fill={skin}
              stroke={THEME.ink}
              strokeWidth="4.5"
            />
          </g>
        )}

        {pose === 'present' && (
          <g transform={`rotate(${-8 + armWave * 0.8}, 230, 236)`}>
            <path
              d="M230 236C262 248 286 232 298 196"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M230 236C262 248 286 232 298 196"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            <ellipse
              cx="304"
              cy="186"
              rx="22"
              ry="16"
              transform="rotate(-22, 304, 186)"
              fill={skin}
              stroke={THEME.ink}
              strokeWidth={THEME.strokeWidth}
            />
          </g>
        )}

        {pose === 'phone' && (
          <g transform={`rotate(${armWave * 0.5}, 230, 236)`}>
            <path
              d="M230 236C268 242 284 220 264 194"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M230 236C268 242 284 220 264 194"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            {/* Smartphone cartoon */}
            <g transform="translate(238, 130) rotate(8)">
              <rect
                x="0"
                y="0"
                width="48"
                height="82"
                rx="10"
                fill={THEME.ink}
                stroke={THEME.ink}
                strokeWidth="4"
              />
              <rect x="6" y="8" width="36" height="62" rx="5" fill={THEME.skyTop} />
              <circle cx="24" cy="30" r="10" fill={THEME.gold} stroke={THEME.ink} strokeWidth="2.5" />
              <rect x="11" y="46" width="26" height="14" rx="4" fill={THEME.red} stroke={THEME.ink} strokeWidth="2.5" />
              <circle cx="24" cy="76" r="2.6" fill="#7D869B" />
            </g>
            <circle cx="262" cy="192" r="18" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
          </g>
        )}

        {pose === 'pointDown' && (
          <g transform={`translate(0, ${Math.abs(Math.sin(frame * 0.22)) * 12})`}>
            <path
              d="M230 236C268 258 274 304 246 346"
              stroke={THEME.ink}
              strokeWidth="42"
              strokeLinecap="round"
            />
            <path
              d="M230 236C268 258 274 304 246 346"
              stroke={jacket}
              strokeWidth="30"
              strokeLinecap="round"
            />
            {/* Mano con índice apuntando hacia abajo */}
            <circle cx="238" cy="356" r="20" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
            <rect
              x="228"
              y="366"
              width="14"
              height="36"
              rx="7"
              transform="rotate(14, 235, 384)"
              fill={skin}
              stroke={THEME.ink}
              strokeWidth="4.8"
            />
          </g>
        )}

        {/* CUELLO */}
        <rect
          x="152"
          y="182"
          width="36"
          height="32"
          rx="10"
          fill={skinShadow}
          stroke={THEME.ink}
          strokeWidth={THEME.strokeWidth}
        />

        {/* CABEZA CON INCLINACIÓN SUTIL */}
        <g transform={`rotate(${headTilt}, 170, 178)`}>
          {/* Orejas */}
          <circle cx="96" cy="134" r="18" fill={skin} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />
          <circle cx="244" cy="134" r="18" fill={skinShadow} stroke={THEME.ink} strokeWidth={THEME.strokeWidth} />

          {/* Rostro */}
          <rect
            x="100"
            y="62"
            width="140"
            height="136"
            rx="62"
            fill={skin}
            stroke={THEME.ink}
            strokeWidth={THEME.strokeThick}
          />
          {/* Sombra suave lateral de la cara */}
          <path
            d="M196 68C222 76 237 100 237 128C237 166 212 192 178 195C204 185 216 158 216 126C216 98 208 80 196 68Z"
            fill={skinShadow}
            opacity="0.7"
          />

          {/* Cabello base */}
          <path
            d="M98 118C94 74 126 48 170 48C214 48 246 74 242 118C232 94 214 82 178 82C142 82 118 92 98 118Z"
            fill={hair}
            stroke={THEME.ink}
            strokeWidth={THEME.strokeWidth}
            strokeLinejoin="round"
          />

          {/* Mejillas cálidas */}
          <ellipse cx="128" cy="148" rx="12" ry="7" fill="#F28482" opacity="0.45" />
          <ellipse cx="212" cy="148" rx="12" ry="7" fill="#F28482" opacity="0.45" />

          {/* Cejas */}
          <g transform={`translate(0, ${browYOffset})`}>
            <rect
              x="126"
              y="102"
              width="28"
              height="8"
              rx="4"
              fill={hair}
              transform={`rotate(${browLeftRotate}, 140, 106)`}
            />
            <rect
              x="186"
              y="102"
              width="28"
              height="8"
              rx="4"
              fill={hair}
              transform={`rotate(${browRightRotate}, 200, 106)`}
            />
          </g>

          {/* Ojos */}
          {isBlinking ? (
            <>
              <path d="M128 128Q140 135 152 128" stroke={THEME.ink} strokeWidth="5" strokeLinecap="round" />
              <path d="M188 128Q200 135 212 128" stroke={THEME.ink} strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="140" cy="128" rx="10" ry="12" fill={THEME.ink} />
              <circle cx="143" cy="123" r="3.6" fill={THEME.white} />
              <ellipse cx="200" cy="128" rx="10" ry="12" fill={THEME.ink} />
              <circle cx="203" cy="123" r="3.6" fill={THEME.white} />
            </>
          )}

          {/* Nariz minimalista */}
          <path
            d="M168 134C172 140 174 146 167 148"
            stroke={THEME.ink}
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Boca con lip-sync */}
          {mouthOpen > 0.25 ? (
            <g>
              <path
                d={`M148 160Q170 ${160 + 26 * mouthOpen} 192 160Q170 ${178 + 14 * mouthOpen} 148 160Z`}
                fill="#7B1E28"
                stroke={THEME.ink}
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              <path
                d="M155 161Q170 166 185 161"
                stroke={THEME.white}
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          ) : (
            <path
              d={
                mood === 'serious'
                  ? 'M152 168Q170 162 188 168'
                  : 'M148 162Q170 178 192 162'
              }
              stroke={THEME.ink}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {/* GORRO NAVIDEÑO 2D CARTOON */}
          {christmasHat && (
            <g transform="translate(0, -14)">
              <path
                d="M96 86C112 24 188 6 244 46C256 54 274 72 276 92L252 96C236 74 220 72 200 74L104 92Z"
                fill={THEME.red}
                stroke={THEME.ink}
                strokeWidth={THEME.strokeThick}
                strokeLinejoin="round"
              />
              <path
                d="M214 34C236 44 256 64 268 88L252 92C240 68 228 52 214 34Z"
                fill={THEME.redDark}
              />
              {/* Pompón */}
              <circle
                cx="274"
                cy="98"
                r="18"
                fill={THEME.white}
                stroke={THEME.ink}
                strokeWidth={THEME.strokeWidth}
              />
              {/* Borde blanco esponjoso */}
              <rect
                x="88"
                y="74"
                width="166"
                height="28"
                rx="14"
                fill={THEME.white}
                stroke={THEME.ink}
                strokeWidth={THEME.strokeThick}
              />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
