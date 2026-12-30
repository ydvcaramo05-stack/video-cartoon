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
import { FONT_FAMILY } from '../components/theme';
import { type WordTiming, getKeywordLocalFrame } from '../config/videoConfig';

interface KineticSceneProps {
  durationInFrames: number;
  sceneStartFrame: number;
  words: WordTiming[];
}

/**
 * Escena 1 — Gancho de valor gratis:
 * "Este tipo de videos animados con IA los puedes hacer GRATIS e ilimitados."
 * Zoom marcado + whoosh ("fu") en "GRATIS".
 */
export const Scene1Studio: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gratisFrame = getKeywordLocalFrame(
    words,
    ['gratis'],
    sceneStartFrame,
    durationInFrames,
    0.58
  );

  const isGratisHit = frame >= gratisFrame;

  const enterPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  const gratisPop = spring({
    frame: Math.max(0, frame - gratisFrame),
    fps,
    config: { damping: 10, stiffness: 300, mass: 0.5 },
  });

  const camZoom = isGratisHit
    ? interpolate(frame, [gratisFrame, gratisFrame + 10, durationInFrames], [1.0, 1.14, 1.06], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : interpolate(frame, [0, Math.max(1, gratisFrame)], [1.08, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });

  return (
    <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      {gratisFrame > 3 && (
        <Sequence from={gratisFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.55} />
        </Sequence>
      )}

      {/* Fondo moderno oscuro con cuadrícula sutil y halo verde esmeralda */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 50% 42%, rgba(34,197,94,0.22) 0%, rgba(15,23,42,0.92) 48%, #070A12 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <AbsoluteFill
        style={{
          transform: `scale(${camZoom})`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 64px 210px',
          gap: 30,
        }}
      >
        {/* Píldora superior de categoría */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 28px',
            borderRadius: 999,
            backgroundColor: '#131B2E',
            border: '2px solid rgba(56,189,248,0.45)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.4)',
            transform: `scale(${0.86 + enterPop * 0.14})`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: '#22C55E',
              boxShadow: '0 0 12px #22C55E',
            }}
          />
          <span
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 800,
              fontSize: 28,
              letterSpacing: 1.8,
              color: '#E2E8F0',
            }}
          >
            VIDEOS ANIMADOS CON IA
          </span>
        </div>

        {/* Tarjeta principal oscura moderna */}
        <div
          style={{
            width: '100%',
            backgroundColor: 'rgba(17, 24, 39, 0.92)',
            border: isGratisHit
              ? '3px solid rgba(34,197,94,0.85)'
              : '2px solid rgba(148,163,184,0.22)',
            borderRadius: 36,
            padding: '54px 44px',
            boxShadow: isGratisHit
              ? '0 28px 80px rgba(34,197,94,0.28)'
              : '0 24px 64px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            transform: `scale(${isGratisHit ? 0.9 + gratisPop * 0.16 : 0.9 + enterPop * 0.1})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 800,
              fontSize: 40,
              color: '#94A3B8',
              letterSpacing: 0.5,
              textTransform: 'uppercase',
            }}
          >
            {isGratisHit ? 'SIN PAGAR MENSUALIDADES' : 'ESTE TIPO DE VIDEOS'}
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: isGratisHit ? 148 : 88,
              lineHeight: 0.96,
              color: isGratisHit ? '#22C55E' : '#F8FAFC',
              letterSpacing: -2,
              textAlign: 'center',
              textShadow: isGratisHit
                ? '0 0 42px rgba(34,197,94,0.45)'
                : '0 6px 24px rgba(0,0,0,0.4)',
            }}
          >
            {isGratisHit ? 'GRATIS' : 'HECHOS CON IA'}
          </div>

          <div
            style={{
              display: 'flex',
              gap: 14,
              flexWrap: 'wrap',
              justifyContent: 'center',
              marginTop: 8,
            }}
          >
            {(isGratisHit
              ? ['ILIMITADOS', '9:16 VERTICAL', 'SIN MARCA']
              : ['9:16 TIKTOK', 'AUTOMÁTICO', 'SUBTÍTULOS']
            ).map((label) => (
              <div
                key={label}
                style={{
                  padding: '10px 24px',
                  borderRadius: 999,
                  backgroundColor: isGratisHit
                    ? 'rgba(34,197,94,0.16)'
                    : 'rgba(148,163,184,0.12)',
                  border: isGratisHit
                    ? '2px solid rgba(34,197,94,0.5)'
                    : '2px solid rgba(148,163,184,0.2)',
                  fontFamily: FONT_FAMILY,
                  fontWeight: 800,
                  fontSize: 26,
                  color: isGratisHit ? '#86EFAC' : '#CBD5E1',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
