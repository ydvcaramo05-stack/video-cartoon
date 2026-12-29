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
import {
  ChristmasLights,
  FestiveSnowfall,
  PottedPlant,
  WainscotingWall,
} from '../components/ArchitectureDecor';
import { CameraRig } from '../components/CameraRig';
import { Character2D } from '../components/Character2D';
import { FONT_FAMILY, THEME } from '../components/theme';

interface SceneProps {
  durationInFrames: number;
  isSpeaking: boolean;
}

const Bookshelf: React.FC<{ x: number; y: number; width?: number }> = ({
  x,
  y,
  width = 270,
}) => {
  const rowColors = [
    [THEME.red, THEME.gold, THEME.teal, '#457B9D', THEME.orange, THEME.pineGreen],
    ['#E9C46A', THEME.pineGreen, '#E76F51', '#264653', THEME.red, THEME.blueLight],
    [THEME.teal, THEME.red, '#F4A261', '#5E60CE', THEME.gold, '#2A9D8F'],
  ];

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height: 490,
        backgroundColor: THEME.woodDark,
        border: `7px solid ${THEME.ink}`,
        borderRadius: 18,
        padding: '16px 14px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: `0 10px 0 rgba(21,24,34,0.18)`,
      }}
    >
      {rowColors.map((colors, rIdx) => (
        <div
          key={rIdx}
          style={{
            height: 132,
            backgroundColor: '#4E2D16',
            border: `4.5px solid ${THEME.ink}`,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-around',
            padding: '0 8px 6px',
            gap: 4,
          }}
        >
          {colors.map((c, bIdx) => (
            <div
              key={bIdx}
              style={{
                width: 28 + ((bIdx + rIdx) % 2) * 5,
                height: 76 + ((bIdx * 17 + rIdx * 11) % 36),
                backgroundColor: c,
                border: `3.5px solid ${THEME.ink}`,
                borderRadius: 5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 6,
                  backgroundColor: 'rgba(255,255,255,0.45)',
                  marginTop: -28,
                }}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export const Scene2Offer: React.FC<SceneProps> = ({
  durationInFrames,
  isSpeaking,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const crossFrame = Math.round(durationInFrames * 0.3);
  const guideFrame = Math.round(durationInFrames * 0.48);

  const priceCardPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  const slashProgress = interpolate(frame, [crossFrame, crossFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const priceShrink = interpolate(frame, [guideFrame - 6, guideFrame + 10], [1, 0.72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const priceYOffset = interpolate(frame, [guideFrame - 6, guideFrame + 10], [0, -185], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const priceOpacity = interpolate(frame, [guideFrame - 6, guideFrame + 10], [1, 0.82], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const guidePop = spring({
    frame: Math.max(0, frame - guideFrame),
    fps,
    config: { damping: 11, stiffness: 195, mass: 0.8 },
  });

  const ribbonPop = spring({
    frame: Math.max(0, frame - (guideFrame + 16)),
    fps,
    config: { damping: 9, stiffness: 230, mass: 0.65 },
  });

  const showExcited = frame >= guideFrame;
  const raysRotate = frame * 0.45;

  return (
    <AbsoluteFill style={{ backgroundColor: '#F3DFBE', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={crossFrame} durationInFrames={18}>
        <Audio src={staticFile('sfx/slash.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={guideFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/pop.wav')} volume={0.42} />
      </Sequence>
      <Sequence from={guideFrame + 14} durationInFrames={24}>
        <Audio src={staticFile('sfx/chime.wav')} volume={0.34} />
      </Sequence>

      <CameraRig
        durationInFrames={durationInFrames}
        zoomFrom={1.0}
        zoomTo={1.07}
        panXFrom={10}
        panXTo={-10}
        shakeFrame={crossFrame}
        shakeIntensity={14}
      >
        {/* Arquitectura clásica con arco central y pilares */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #F8E8CC 0%, #EAD1AA 70%, #DEC095 100%)',
          }}
        />
        {/* Arco decorativo central */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 295,
            width: 500,
            height: 760,
            transform: 'translateX(-50%)',
            borderRadius: '250px 250px 0 0',
            backgroundColor: '#FFF5E1',
            border: `8px solid ${THEME.ink}`,
            boxShadow: 'inset 0 18px 0 rgba(21,24,34,0.08)',
          }}
        />

        {/* Estantes cargados de libros */}
        <Bookshelf x={28} y={405} width={255} />
        <Bookshelf x={797} y={405} width={255} />

        {/* Zócalo y piso */}
        <WainscotingWall top={990} wallColor="#E5C89E" panelColor="#D4B07C" />
        <PottedPlant x={896} y={962} scale={1.1} />

        <ChristmasLights top={6} />
        <FestiveSnowfall count={12} color="rgba(255,255,255,0.68)" />

        {/* TARJETA +$200 USD (se tacha con golpe rojo) */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 560,
            transform: `translate(-50%, ${priceYOffset}px) scale(${priceCardPop * priceShrink}) rotate(-3deg)`,
            opacity: priceOpacity,
            zIndex: 24,
          }}
        >
          <div
            style={{
              position: 'relative',
              backgroundColor: THEME.white,
              border: `8px solid ${THEME.ink}`,
              borderRadius: 34,
              padding: '30px 62px',
              boxShadow: `0 12px 0 ${THEME.ink}`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 30,
                letterSpacing: 1.5,
                color: '#6A7185',
                marginBottom: 8,
              }}
            >
              CURSO TÍPICO
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 98,
                lineHeight: 1,
                color: THEME.ink,
                whiteSpace: 'nowrap',
              }}
            >
              +$200 USD
            </div>

            {/* Tachón rojo animado */}
            {slashProgress > 0 && (
              <svg
                viewBox="0 0 560 220"
                style={{
                  position: 'absolute',
                  inset: -12,
                  width: 'calc(100% + 24px)',
                  height: 'calc(100% + 24px)',
                  overflow: 'visible',
                  pointerEvents: 'none',
                }}
              >
                <line
                  x1="36"
                  y1="190"
                  x2={36 + 488 * Math.min(1, slashProgress * 1.4)}
                  y2={190 - 160 * Math.min(1, slashProgress * 1.4)}
                  stroke={THEME.ink}
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                <line
                  x1="36"
                  y1="190"
                  x2={36 + 488 * Math.min(1, slashProgress * 1.4)}
                  y2={190 - 160 * Math.min(1, slashProgress * 1.4)}
                  stroke={THEME.red}
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {slashProgress > 0.35 && (
                  <>
                    <line
                      x1="46"
                      y1="30"
                      x2={46 + 470 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      y2={30 + 162 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      stroke={THEME.ink}
                      strokeWidth="36"
                      strokeLinecap="round"
                    />
                    <line
                      x1="46"
                      y1="30"
                      x2={46 + 470 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      y2={30 + 162 * Math.min(1, (slashProgress - 0.35) / 0.65)}
                      stroke={THEME.red}
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </svg>
            )}
          </div>
        </div>

        {/* GUÍA 2D COMPLETA + AVISO DE 7 DÍAS POR NAVIDAD */}
        {frame >= guideFrame - 2 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 590,
              width: 560,
              transform: `translate(-50%, 0) scale(${0.45 + guidePop * 0.55})`,
              zIndex: 28,
            }}
          >
            {/* Rayos dorados giratorios */}
            <svg
              width="660"
              height="660"
              viewBox="-330 -330 660 660"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: `translate(-50%, -50%) rotate(${raysRotate}deg)`,
                pointerEvents: 'none',
                opacity: 0.72,
              }}
            >
              {Array.from({ length: 12 }).map((_, i) => (
                <polygon
                  key={i}
                  points="0,0 -26,-320 26,-320"
                  fill={i % 2 === 0 ? THEME.goldLight : '#FFEBA8'}
                  transform={`rotate(${i * 30})`}
                />
              ))}
            </svg>

            {/* Libro / Guía 2D hero */}
            <div
              style={{
                position: 'relative',
                backgroundColor: THEME.pineGreen,
                border: `8px solid ${THEME.ink}`,
                borderRadius: 34,
                padding: '34px 36px 38px',
                boxShadow: `0 16px 0 ${THEME.ink}`,
                textAlign: 'center',
              }}
            >
              {/* Lomo izquierdo de la guía */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 34,
                  backgroundColor: THEME.pineDark,
                  borderRight: `6px solid ${THEME.ink}`,
                  borderRadius: '26px 0 0 26px',
                }}
              />

              <div
                style={{
                  marginLeft: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    backgroundColor: THEME.gold,
                    border: `5px solid ${THEME.ink}`,
                    borderRadius: 999,
                    padding: '8px 24px',
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 28,
                    color: THEME.ink,
                    letterSpacing: 1,
                  }}
                >
                  ★ EDICIÓN NAVIDAD ★
                </div>

                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 64,
                    lineHeight: 1.02,
                    color: THEME.white,
                    textShadow: `0 5px 0 ${THEME.ink}`,
                  }}
                >
                  GUÍA 2D
                  <br />
                  COMPLETA
                </div>

                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: '#E6F9F2',
                  }}
                >
                  Videos animados con IA gratis
                </div>

                {/* Mini iconos visuales */}
                <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
                  {['PERSONAJES', 'MAPAS', 'VOCES'].map((label) => (
                    <div
                      key={label}
                      style={{
                        backgroundColor: THEME.cream,
                        border: `4px solid ${THEME.ink}`,
                        borderRadius: 14,
                        padding: '6px 14px',
                        fontFamily: FONT_FAMILY,
                        fontWeight: 900,
                        fontSize: 21,
                        color: THEME.ink,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Etiqueta roja de 7 DÍAS */}
              <div
                style={{
                  position: 'absolute',
                  right: -34,
                  top: -36,
                  backgroundColor: THEME.red,
                  border: `6px solid ${THEME.ink}`,
                  borderRadius: 999,
                  padding: '16px 28px',
                  transform: `scale(${ribbonPop}) rotate(9deg)`,
                  boxShadow: `0 8px 0 ${THEME.ink}`,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 42,
                    lineHeight: 0.95,
                    color: THEME.white,
                    textShadow: `0 3px 0 ${THEME.ink}`,
                  }}
                >
                  7 DÍAS
                </div>
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 18,
                    color: THEME.goldLight,
                    marginTop: 2,
                  }}
                >
                  SOLO NAVIDAD
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PERSONAJE 2D ABAJO IZQUIERDA */}
        <Character2D
          pose="present"
          mood={showExcited ? 'excited' : 'serious'}
          isSpeaking={isSpeaking}
          christmasHat
          scale={1.16}
          style={{ position: 'absolute', left: 36, top: 1090, zIndex: 30 }}
        />
      </CameraRig>
    </AbsoluteFill>
  );
};
