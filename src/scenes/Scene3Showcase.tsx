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
import { VenezuelaMap } from '../components/VenezuelaMap';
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
 * Corte 3 (Venezuela):
 * "Si estás en VENEZUELA, no necesitas pagar cursos de doscientos dólares."
 * -> Zoom rápido en "VENEZUELA" y corte seco con "fu" hacia "$200 USD" tachado en rojo.
 */
export const Scene3Showcase: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const veFrame = getKeywordLocalFrame(
    words,
    ['venezuela'],
    sceneStartFrame,
    durationInFrames,
    0.24
  );
  const doscientosFrame = getKeywordLocalFrame(
    words,
    ['doscientos', '200'],
    sceneStartFrame,
    durationInFrames,
    0.66
  );

  const isPriceCut = frame >= doscientosFrame;

  const vePop = spring({
    frame: Math.max(0, frame - veFrame),
    fps,
    config: { damping: 9, stiffness: 280, mass: 0.55 },
  });
  const pricePop = spring({
    frame: Math.max(0, frame - doscientosFrame),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.5 },
  });
  const slashProgress = interpolate(
    frame,
    [doscientosFrame + 4, doscientosFrame + 13],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const dtShake = frame - (doscientosFrame + 4);
  const shakeX =
    dtShake >= 0 && dtShake <= 10 ? Math.sin(dtShake * 3.6) * 20 * (1 - dtShake / 10) : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isPriceCut ? '#1A0B0E' : '#102A63',
        overflow: 'hidden',
      }}
    >
      {/* SFX whoosh en entrada, VENEZUELA y corte seco hacia $200 USD */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      {veFrame > 3 && (
        <Sequence from={veFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.5} />
        </Sequence>
      )}
      <Sequence from={doscientosFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.58} />
      </Sequence>
      <Sequence from={doscientosFrame + 4} durationInFrames={16}>
        <Audio src={staticFile('sfx/slash.wav')} volume={0.48} />
      </Sequence>

      {!isPriceCut ? (
        <AbsoluteFill
          style={{
            background: 'linear-gradient(180deg, #FFD13B 0%, #1D56B8 52%, #B91C1C 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 170,
          }}
        >
          {/* Halo sutil de líneas */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 20px, transparent 20px, transparent 74px)',
            }}
          />

          <div
            style={{
              transform: `scale(${frame >= veFrame ? 0.85 + vePop * 0.28 : 0.92})`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <div
              style={{
                backgroundColor: THEME.white,
                border: `8px solid ${THEME.ink}`,
                borderRadius: 30,
                padding: '14px 42px',
                boxShadow: `0 12px 0 ${THEME.ink}`,
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 90,
                lineHeight: 1,
                color: THEME.ink,
                letterSpacing: -1,
                transform: 'rotate(-2deg)',
              }}
            >
              VENEZUELA
            </div>

            <VenezuelaMap
              showSign={false}
              startFrame={0}
              width={560}
              style={{ marginTop: 6 }}
            />

            <div
              style={{
                backgroundColor: '#111827',
                border: `6px solid ${THEME.white}`,
                borderRadius: 999,
                padding: '12px 34px',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 36,
                color: '#FFD60A',
                marginTop: -12,
              }}
            >
              NO NECESITAS PAGAR CURSOS CAROS
            </div>
          </div>
        </AbsoluteFill>
      ) : (
        /* CORTE SECO HACIA "$200 USD" TACHADO EN ROJO */
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 44%, #450A0A 0%, #1C070A 60%, #0A0304 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 170,
            transform: `translateX(${shakeX}px) scale(${0.86 + pricePop * 0.2})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FF3B4E',
              border: `6px solid ${THEME.ink}`,
              borderRadius: 999,
              padding: '10px 36px',
              boxShadow: `0 7px 0 ${THEME.ink}`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 38,
              color: THEME.white,
              marginBottom: 28,
            }}
          >
            OTROS CURSOS COBRAN
          </div>

          <div
            style={{
              position: 'relative',
              backgroundColor: THEME.white,
              border: `12px solid ${THEME.ink}`,
              borderRadius: 44,
              padding: '44px 72px',
              boxShadow: `0 22px 0 ${THEME.ink}`,
              transform: 'rotate(-3deg)',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 162,
                lineHeight: 0.94,
                color: THEME.ink,
                whiteSpace: 'nowrap',
              }}
            >
              $200 USD
            </div>

            {/* Tachón rojo en X grueso */}
            {slashProgress > 0 && (
              <svg
                viewBox="0 0 780 280"
                style={{
                  position: 'absolute',
                  inset: -24,
                  width: 'calc(100% + 48px)',
                  height: 'calc(100% + 48px)',
                  overflow: 'visible',
                  pointerEvents: 'none',
                }}
              >
                <line
                  x1="36"
                  y1="244"
                  x2={36 + 708 * Math.min(1, slashProgress * 1.6)}
                  y2={244 - 208 * Math.min(1, slashProgress * 1.6)}
                  stroke={THEME.ink}
                  strokeWidth="44"
                  strokeLinecap="round"
                />
                <line
                  x1="36"
                  y1="244"
                  x2={36 + 708 * Math.min(1, slashProgress * 1.6)}
                  y2={244 - 208 * Math.min(1, slashProgress * 1.6)}
                  stroke="#FF1E38"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                {slashProgress > 0.35 && (
                  <>
                    <line
                      x1="44"
                      y1="36"
                      x2={44 + 694 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      y2={36 + 208 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      stroke={THEME.ink}
                      strokeWidth="44"
                      strokeLinecap="round"
                    />
                    <line
                      x1="44"
                      y1="36"
                      x2={44 + 694 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      y2={36 + 208 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      stroke="#FF1E38"
                      strokeWidth="26"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            )}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
