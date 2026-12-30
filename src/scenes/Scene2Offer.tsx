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
 * Corte 2 (Solución):
 * "Con esta GUÍA creas videos animados con inteligencia artificial gratis e ilimitados."
 * -> Zoom enorme en la palabra "GUÍA" (que llene la pantalla) y luego en "GRATIS E ILIMITADOS".
 */
export const Scene2Offer: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const guiaFrame = getKeywordLocalFrame(
    words,
    ['guia'],
    sceneStartFrame,
    durationInFrames,
    0.16
  );
  const gratisFrame = getKeywordLocalFrame(
    words,
    ['gratis'],
    sceneStartFrame,
    durationInFrames,
    0.66
  );

  const isGratisPhase = frame >= gratisFrame;

  const guiaSlam = spring({
    frame: Math.max(0, frame - guiaFrame),
    fps,
    config: { damping: 9, stiffness: 260, mass: 0.6 },
  });
  const gratisSlam = spring({
    frame: Math.max(0, frame - gratisFrame),
    fps,
    config: { damping: 9, stiffness: 290, mass: 0.55 },
  });

  // Zoom enorme que llena la pantalla en "GUÍA"
  const guiaScale =
    frame >= guiaFrame
      ? interpolate(guiaSlam, [0, 1], [0.4, 1.18])
      : 0.88;

  const raysRot = frame * 1.1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isGratisPhase ? '#064E3B' : '#0B2E59',
        overflow: 'hidden',
      }}
    >
      {/* SFX whoosh en entrada, GUÍA y GRATIS E ILIMITADOS */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      {guiaFrame > 3 && (
        <Sequence from={guiaFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.56} />
        </Sequence>
      )}
      {gratisFrame > guiaFrame + 5 && (
        <Sequence from={gratisFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.52} />
        </Sequence>
      )}

      {/* Fondo dinámico radial + rayos giratorios */}
      <div
        style={{
          position: 'absolute',
          inset: -120,
          background: isGratisPhase
            ? 'radial-gradient(circle at 50% 44%, #10B981 0%, #047857 45%, #022C22 100%)'
            : 'radial-gradient(circle at 50% 44%, #2563EB 0%, #1E3A8A 48%, #0A1836 100%)',
        }}
      />
      <svg
        width="1400"
        height="1400"
        viewBox="-700 -700 1400 1400"
        style={{
          position: 'absolute',
          left: '50%',
          top: '44%',
          transform: `translate(-50%, -50%) rotate(${raysRot}deg)`,
          opacity: 0.22,
          pointerEvents: 'none',
        }}
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <polygon
            key={i}
            points="0,0 -52,-760 52,-760"
            fill={isGratisPhase ? '#FFD60A' : '#7DD3FC'}
            transform={`rotate(${i * (360 / 14)})`}
          />
        ))}
      </svg>

      {!isGratisPhase ? (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 170,
          }}
        >
          <div
            style={{
              backgroundColor: THEME.white,
              border: `7px solid ${THEME.ink}`,
              borderRadius: 999,
              padding: '12px 36px',
              boxShadow: `0 8px 0 ${THEME.ink}`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 42,
              color: THEME.ink,
              textTransform: 'uppercase',
              marginBottom: 18,
            }}
          >
            CON ESTA
          </div>

          {/* GUÍA ENORME LLENANDO LA PANTALLA */}
          <div
            style={{
              transform: `scale(${guiaScale}) rotate(-3deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFD60A',
                border: `12px solid ${THEME.ink}`,
                borderRadius: 48,
                padding: '28px 46px',
                boxShadow: `0 22px 0 ${THEME.ink}`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 256,
                  lineHeight: 0.88,
                  color: THEME.ink,
                  letterSpacing: -6,
                  whiteSpace: 'nowrap',
                }}
              >
                GUÍA
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              display: 'flex',
              gap: 18,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {['VIDEOS ANIMADOS', 'IA REAL'].map((label, idx) => (
              <div
                key={label}
                style={{
                  backgroundColor: idx === 0 ? '#FF3B4E' : '#38BDF8',
                  border: `6px solid ${THEME.ink}`,
                  borderRadius: 22,
                  padding: '14px 28px',
                  boxShadow: `0 8px 0 ${THEME.ink}`,
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 38,
                  color: idx === 0 ? THEME.white : THEME.ink,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 44px 170px',
            gap: 26,
            transform: `scale(${0.8 + gratisSlam * 0.28})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFD60A',
              border: `10px solid ${THEME.ink}`,
              borderRadius: 38,
              padding: '26px 56px',
              boxShadow: `0 18px 0 ${THEME.ink}`,
              transform: 'rotate(-2deg)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 158,
                lineHeight: 0.9,
                color: THEME.ink,
              }}
            >
              GRATIS
            </div>
          </div>

          <div
            style={{
              backgroundColor: THEME.white,
              border: `9px solid ${THEME.ink}`,
              borderRadius: 34,
              padding: '22px 44px',
              boxShadow: `0 16px 0 ${THEME.ink}`,
              transform: 'rotate(2deg)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 82,
                lineHeight: 0.95,
                color: '#047857',
                letterSpacing: -1,
                whiteSpace: 'nowrap',
              }}
            >
              E ILIMITADOS
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, marginTop: 10 }}>
            {['SIN PAGAR', '2D CARTOON', 'FÁCIL'].map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: '#111827',
                  border: `5px solid ${THEME.white}`,
                  borderRadius: 999,
                  padding: '10px 24px',
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 28,
                  color: '#FFD60A',
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
