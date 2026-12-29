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
import { ChristmasLights, FestiveSnowfall } from '../components/ArchitectureDecor';
import { CameraRig } from '../components/CameraRig';
import { Character2D } from '../components/Character2D';
import { FONT_FAMILY, THEME } from '../components/theme';

interface SceneProps {
  durationInFrames: number;
  isSpeaking: boolean;
}

/**
 * Escena 4: Cierre limpio SIN bucle.
 * Personaje 2D señalando hacia abajo donde destaca "OFERTA NAVIDAD 3.000 BS"
 * y llamado al enlace de la descripción o comentario fijado.
 */
export const Scene4CTA: React.FC<SceneProps> = ({
  durationInFrames,
  isSpeaking,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.78 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.72 },
  });

  // Flechas descendentes suaves y contenidas (sin bucle brusco al final)
  const settleFade = interpolate(
    frame,
    [0, 12, Math.max(20, durationInFrames - 1)],
    [0, 1, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const arrowBob =
    frame < durationInFrames - 18 ? Math.sin(frame * 0.24) * 8 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#1B4332', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={6} durationInFrames={22}>
        <Audio src={staticFile('sfx/rise.wav')} volume={0.36} />
      </Sequence>
      <Sequence from={26} durationInFrames={22}>
        <Audio src={staticFile('sfx/chime.wav')} volume={0.3} />
      </Sequence>

      <CameraRig
        durationInFrames={durationInFrames}
        zoomFrom={1.03}
        zoomTo={1.0}
        enterPop
      >
        {/* Fondo arquitectónico festivo con arco dorado y rojo pino */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #163B30 0%, #1E5643 58%, #133128 100%)',
          }}
        />
        {/* Rayos radiales muy sutiles */}
        <svg
          width="1080"
          height="1920"
          viewBox="-540 -960 1080 1920"
          style={{ position: 'absolute', inset: 0, opacity: 0.14 }}
        >
          {Array.from({ length: 16 }).map((_, i) => (
            <polygon
              key={i}
              points="0,120 -55,-1100 55,-1100"
              fill={THEME.gold}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </svg>

        {/* Arco arquitectónico cálido detrás del personaje */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 330,
            width: 780,
            height: 1280,
            transform: 'translateX(-50%)',
            borderRadius: '390px 390px 42px 42px',
            backgroundColor: THEME.cream,
            border: `10px solid ${THEME.ink}`,
            boxShadow: `0 18px 0 ${THEME.ink}`,
          }}
        />

        <ChristmasLights top={6} />
        <FestiveSnowfall count={16} color="rgba(255, 224, 130, 0.78)" />

        {/* PERSONAJE 2D SEÑALANDO HACIA ABAJO */}
        <Character2D
          pose="pointDown"
          mood="excited"
          isSpeaking={isSpeaking}
          christmasHat
          scale={1.36}
          style={{
            position: 'absolute',
            left: '50%',
            marginLeft: -170,
            top: 410,
            zIndex: 25,
          }}
        />

        {/* Flechas animadas apuntando a la oferta */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 865,
            transform: `translate(-50%, ${arrowBob}px)`,
            opacity: settleFade,
            display: 'flex',
            gap: 28,
            zIndex: 26,
          }}
        >
          {[0, 1].map((i) => (
            <svg key={i} width="54" height="54" viewBox="0 0 54 54" fill="none">
              <path
                d="M27 6V40M27 40L12 25M27 40L42 25"
                stroke={THEME.ink}
                strokeWidth="13"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M27 6V40M27 40L12 25M27 40L42 25"
                stroke={THEME.red}
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ))}
        </div>

        {/* TARJETA HERO: OFERTA NAVIDAD / 3.000 BS */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 938,
            width: 820,
            transform: `translateX(-50%) scale(${0.65 + cardPop * 0.35})`,
            opacity: Math.min(1, cardPop * 1.4),
            zIndex: 30,
          }}
        >
          <div
            style={{
              position: 'relative',
              backgroundColor: THEME.red,
              border: `9px solid ${THEME.ink}`,
              borderRadius: 40,
              padding: '38px 34px 36px',
              boxShadow: `0 16px 0 ${THEME.ink}`,
              textAlign: 'center',
            }}
          >
            {/* Cintillo superior */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: -34,
                transform: 'translateX(-50%)',
                backgroundColor: THEME.gold,
                border: `6px solid ${THEME.ink}`,
                borderRadius: 999,
                padding: '8px 34px',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 32,
                letterSpacing: 1.5,
                color: THEME.ink,
                whiteSpace: 'nowrap',
                boxShadow: `0 6px 0 ${THEME.ink}`,
              }}
            >
              ★ OFERTA NAVIDAD • 7 DÍAS ★
            </div>

            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 132,
                lineHeight: 0.96,
                color: THEME.white,
                textShadow: `0 8px 0 ${THEME.ink}`,
                marginTop: 18,
              }}
            >
              3.000 BS
            </div>

            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 34,
                color: THEME.goldLight,
                textShadow: `0 3px 0 ${THEME.ink}`,
              }}
            >
              Guía completa para crear videos 2D con IA gratis
            </div>
          </div>
        </div>

        {/* LLAMADO A LA ACCIÓN: ENLACE EN DESCRIPCIÓN O COMENTARIO FIJADO */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 1272,
            width: 820,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
            transform: `translateX(-50%) translateY(${(1 - ctaPop) * 32}px)`,
            opacity: ctaPop,
            zIndex: 32,
          }}
        >
          <div
            style={{
              width: '100%',
              backgroundColor: THEME.white,
              border: `6.5px solid ${THEME.ink}`,
              borderRadius: 28,
              padding: '20px 30px',
              boxShadow: `0 9px 0 ${THEME.ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 34,
              color: THEME.ink,
              textAlign: 'center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                width: 44,
                height: 44,
                borderRadius: 999,
                backgroundColor: THEME.teal,
                border: `4px solid ${THEME.ink}`,
                alignItems: 'center',
                justifyContent: 'center',
                color: THEME.white,
                fontSize: 24,
              }}
            >
              ↓
            </span>
            ENLACE EN LA DESCRIPCIÓN
          </div>

          <div
            style={{
              width: '100%',
              backgroundColor: THEME.gold,
              border: `6.5px solid ${THEME.ink}`,
              borderRadius: 28,
              padding: '20px 30px',
              boxShadow: `0 9px 0 ${THEME.ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 34,
              color: THEME.ink,
              textAlign: 'center',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                width: 44,
                height: 44,
                borderRadius: 999,
                backgroundColor: THEME.red,
                border: `4px solid ${THEME.ink}`,
                alignItems: 'center',
                justifyContent: 'center',
                color: THEME.white,
                fontSize: 24,
              }}
            >
              ★
            </span>
            O EN EL COMENTARIO FIJADO
          </div>
        </div>
      </CameraRig>
    </AbsoluteFill>
  );
};
