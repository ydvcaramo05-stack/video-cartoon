import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONT_FAMILY, THEME } from '../components/theme';
import {
  type WordTiming,
  getKeywordLocalFrame,
} from '../config/videoConfig';

interface KineticSceneProps {
  durationInFrames: number;
  sceneStartFrame: number;
  words: WordTiming[];
}

/**
 * Corte 1 (Gancho):
 * "¿Sigues pagando dólares caros para animar tus videos? ¡Deja de perder tu plata!"
 * -> Zoom fuerte en "DÓLARES" y "PLATA" con SFX whoosh ("fu").
 */
export const Scene1Studio: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dolaresFrame = getKeywordLocalFrame(
    words,
    ['dolares', 'dolar'],
    sceneStartFrame,
    durationInFrames,
    0.22
  );
  const plataFrame = getKeywordLocalFrame(
    words,
    ['plata'],
    sceneStartFrame,
    durationInFrames,
    0.72
  );

  // Fase 1 -> Fase 2 (corte seco al llegar "deja" o cerca de "plata")
  const dejaFrame = getKeywordLocalFrame(
    words,
    ['deja'],
    sceneStartFrame,
    durationInFrames,
    0.58
  );

  const isPhase2 = frame >= dejaFrame;

  // Zooms pronunciados de golpe
  const enterZoom = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 250, mass: 0.6 },
  });
  const dolaresPop = spring({
    frame: Math.max(0, frame - dolaresFrame),
    fps,
    config: { damping: 9, stiffness: 290, mass: 0.55 },
  });
  const plataPop = spring({
    frame: Math.max(0, frame - plataFrame),
    fps,
    config: { damping: 8, stiffness: 320, mass: 0.5 },
  });

  // Sacudida de cámara en impactos
  const shakeOffset = (hit: number, amp = 16) => {
    const dt = frame - hit;
    if (dt < 0 || dt > 10) return 0;
    return Math.sin(dt * 3.4) * amp * (1 - dt / 10);
  };
  const shakeX = shakeOffset(dolaresFrame, 14) + shakeOffset(plataFrame, 20);
  const shakeY = shakeOffset(plataFrame, 10) * 0.7;

  // Zoom general pronunciado y rápido
  const baseZoom = isPhase2
    ? interpolate(frame, [dejaFrame, Math.max(dejaFrame + 1, durationInFrames)], [1.14, 1.03], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : interpolate(frame, [0, Math.max(1, dejaFrame)], [1.12, 1.02], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  const bgShift = (frame * 6) % 120;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPhase2 ? '#1A0B12' : '#101624',
        overflow: 'hidden',
      }}
    >
      {/* SFX whoosh en entrada y en las palabras clave DÓLARES y PLATA */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.45} />
      </Sequence>
      {dolaresFrame > 4 && (
        <Sequence from={dolaresFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.5} />
        </Sequence>
      )}
      {dejaFrame > dolaresFrame + 6 && (
        <Sequence from={dejaFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.42} />
        </Sequence>
      )}
      {plataFrame > dejaFrame + 3 && (
        <Sequence from={plataFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.54} />
        </Sequence>
      )}

      {/* Fondo dinámico con líneas de velocidad diagonales */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          background: isPhase2
            ? 'radial-gradient(circle at 50% 42%, #7F1D1D 0%, #2B0A12 58%, #0F0508 100%)'
            : 'radial-gradient(circle at 50% 42%, #1E2D52 0%, #111827 62%, #080C16 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: -140,
          backgroundImage:
            'repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 18px, transparent 18px, transparent 60px)',
          transform: `translate(${bgShift}px, ${bgShift * 0.4}px)`,
        }}
      />

      {/* Tarjetas flotantes de billetes "$" decorativas */}
      {[
        { x: 64, y: 310, r: -14 },
        { x: 850, y: 360, r: 16 },
        { x: 96, y: 1180, r: 12 },
        { x: 830, y: 1140, r: -12 },
      ].map((tile, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: tile.x,
            top: tile.y + Math.sin(frame * 0.16 + i * 1.4) * 14,
            width: 144,
            height: 86,
            borderRadius: 18,
            backgroundColor: isPhase2 ? '#FF3B4E' : '#22C55E',
            border: `6px solid ${THEME.ink}`,
            boxShadow: `0 9px 0 ${THEME.ink}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `rotate(${tile.r + Math.sin(frame * 0.1 + i) * 4}deg) scale(${0.8 + enterZoom * 0.2})`,
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 48,
            color: THEME.white,
          }}
        >
          $$$
        </div>
      ))}

      {/* Escena central con zoom pronunciado */}
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${baseZoom})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 48px 180px',
        }}
      >
        {!isPhase2 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 28,
              transform: `scale(${0.82 + enterZoom * 0.18})`,
            }}
          >
            <div
              style={{
                backgroundColor: THEME.white,
                border: `7px solid ${THEME.ink}`,
                borderRadius: 999,
                padding: '14px 40px',
                boxShadow: `0 8px 0 ${THEME.ink}`,
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 44,
                letterSpacing: 1,
                color: THEME.ink,
                textTransform: 'uppercase',
              }}
            >
              ¿SIGUES PAGANDO
            </div>

            {/* Palabra clave DÓLARES con ZOOM FUERTE */}
            <div
              style={{
                backgroundColor: '#FFD60A',
                border: `10px solid ${THEME.ink}`,
                borderRadius: 36,
                padding: '28px 54px',
                boxShadow: `0 18px 0 ${THEME.ink}`,
                transform: `rotate(-3deg) scale(${frame >= dolaresFrame ? 0.8 + dolaresPop * 0.34 : 0.94})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 138,
                  lineHeight: 0.95,
                  color: THEME.ink,
                  letterSpacing: -2,
                  whiteSpace: 'nowrap',
                }}
              >
                DÓLARES
              </div>
            </div>

            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 66,
                color: THEME.white,
                textTransform: 'uppercase',
                textAlign: 'center',
                WebkitTextStroke: `8px ${THEME.ink}`,
                paintOrder: 'stroke fill',
                textShadow: `0 8px 0 ${THEME.ink}`,
              }}
            >
              CAROS PARA ANIMAR?
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 30,
            }}
          >
            <div
              style={{
                backgroundColor: '#FF3B4E',
                border: `8px solid ${THEME.ink}`,
                borderRadius: 28,
                padding: '16px 46px',
                boxShadow: `0 10px 0 ${THEME.ink}`,
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 54,
                color: THEME.white,
                textTransform: 'uppercase',
                textShadow: `0 4px 0 ${THEME.ink}`,
                transform: 'rotate(2deg)',
              }}
            >
              ¡DEJA DE PERDER TU
            </div>

            {/* Palabra clave PLATA con ZOOM FUERTE */}
            <div
              style={{
                backgroundColor: THEME.white,
                border: `11px solid ${THEME.ink}`,
                borderRadius: 40,
                padding: '30px 72px',
                boxShadow: `0 20px 0 ${THEME.ink}`,
                transform: `rotate(-3deg) scale(${frame >= plataFrame ? 0.78 + plataPop * 0.42 : 0.92})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 172,
                  lineHeight: 0.92,
                  color: '#FF3B4E',
                  WebkitTextStroke: `6px ${THEME.ink}`,
                  paintOrder: 'stroke fill',
                  textShadow: `0 10px 0 ${THEME.ink}`,
                }}
              >
                PLATA!
              </div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
