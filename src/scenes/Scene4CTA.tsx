import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FestiveSnowfall } from '../components/ArchitectureDecor';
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
 * Corte 4 (Oferta y cierre):
 * "Solo por Navidad, llévatela por siete días a tres mil bolívares. Entra al enlace de mi perfil o comenta GUÍA."
 * -> Zoom en "3.000 BS" y cierre seco en "ENLACE EN PERFIL / COMENTA GUÍA".
 */
export const Scene4CTA: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const priceFrame = getKeywordLocalFrame(
    words,
    ['tres', 'mil', 'bolivares'],
    sceneStartFrame,
    durationInFrames,
    0.42
  );
  const ctaFrame = getKeywordLocalFrame(
    words,
    ['entra', 'enlace'],
    sceneStartFrame,
    durationInFrames,
    0.66
  );

  const isPriceZoom = frame >= priceFrame && frame < ctaFrame;
  const isCTAClose = frame >= ctaFrame;

  const introPop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 250, mass: 0.6 },
  });
  const pricePop = spring({
    frame: Math.max(0, frame - priceFrame),
    fps,
    config: { damping: 8, stiffness: 300, mass: 0.55 },
  });
  const ctaPop = spring({
    frame: Math.max(0, frame - ctaFrame),
    fps,
    config: { damping: 10, stiffness: 300, mass: 0.55 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isCTAClose ? '#0B132B' : '#0F3D2E',
        overflow: 'hidden',
      }}
    >
      {/* SFX whoosh en entrada, 3.000 BS y cierre seco ENLACE EN PERFIL / COMENTA GUÍA */}
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      {priceFrame > 4 && (
        <Sequence from={priceFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.54} />
        </Sequence>
      )}
      <Sequence from={ctaFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.54} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          inset: -80,
          background: isCTAClose
            ? 'radial-gradient(circle at 50% 42%, #1E293B 0%, #0F172A 62%, #020617 100%)'
            : 'radial-gradient(circle at 50% 42%, #1E6B52 0%, #0F3D2E 58%, #072018 100%)',
        }}
      />
      <FestiveSnowfall count={18} color="rgba(255, 224, 130, 0.65)" />

      {/* Sub-fase 1: SOLO POR NAVIDAD / 7 DÍAS */}
      {!isPriceZoom && !isCTAClose && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 170,
            gap: 28,
            transform: `scale(${0.86 + introPop * 0.14})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFD60A',
              border: `8px solid ${THEME.ink}`,
              borderRadius: 999,
              padding: '14px 44px',
              boxShadow: `0 10px 0 ${THEME.ink}`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 44,
              color: THEME.ink,
              letterSpacing: 1,
            }}
          >
            ★ SOLO POR NAVIDAD ★
          </div>

          <div
            style={{
              backgroundColor: '#FF3B4E',
              border: `11px solid ${THEME.ink}`,
              borderRadius: 42,
              padding: '38px 72px',
              boxShadow: `0 20px 0 ${THEME.ink}`,
              transform: 'rotate(-2deg)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 164,
                lineHeight: 0.92,
                color: THEME.white,
                textShadow: `0 10px 0 ${THEME.ink}`,
              }}
            >
              7 DÍAS
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 40,
                color: '#FFD60A',
              }}
            >
              OFERTA POR TIEMPO LIMITADO
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Sub-fase 2: ZOOM EN "3.000 BS" */}
      {isPriceZoom && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 170,
            transform: `scale(${0.76 + pricePop * 0.34})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFD60A',
              border: `7px solid ${THEME.ink}`,
              borderRadius: 999,
              padding: '12px 42px',
              boxShadow: `0 9px 0 ${THEME.ink}`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 42,
              color: THEME.ink,
              marginBottom: 24,
            }}
          >
            SOLO NAVIDAD • 7 DÍAS
          </div>

          <div
            style={{
              backgroundColor: '#FF3B4E',
              border: `12px solid ${THEME.ink}`,
              borderRadius: 48,
              padding: '44px 58px',
              boxShadow: `0 22px 0 ${THEME.ink}`,
              transform: 'rotate(-2.5deg)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 184,
                lineHeight: 0.9,
                color: THEME.white,
                textShadow: `0 12px 0 ${THEME.ink}`,
                whiteSpace: 'nowrap',
              }}
            >
              3.000 BS
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* Sub-fase 3: CIERRE SECO EN "ENLACE EN PERFIL / COMENTA GUÍA" */}
      {isCTAClose && (
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 48px 160px',
            gap: 28,
            transform: `scale(${0.9 + ctaPop * 0.12})`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FF3B4E',
              border: `6px solid ${THEME.ink}`,
              borderRadius: 999,
              padding: '10px 34px',
              boxShadow: `0 7px 0 ${THEME.ink}`,
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 34,
              color: THEME.white,
              letterSpacing: 1,
            }}
          >
            OFERTA NAVIDAD • 3.000 BS
          </div>

          <div
            style={{
              width: '100%',
              backgroundColor: THEME.white,
              border: `10px solid ${THEME.ink}`,
              borderRadius: 36,
              padding: '38px 34px',
              boxShadow: `0 16px 0 ${THEME.ink}`,
              textAlign: 'center',
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 64,
              lineHeight: 1.05,
              color: THEME.ink,
            }}
          >
            ENLACE EN PERFIL
          </div>

          <div
            style={{
              width: '100%',
              backgroundColor: '#FFD60A',
              border: `10px solid ${THEME.ink}`,
              borderRadius: 36,
              padding: '40px 34px',
              boxShadow: `0 16px 0 ${THEME.ink}`,
              textAlign: 'center',
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1,
              color: THEME.ink,
              transform: 'rotate(-1.5deg)',
            }}
          >
            COMENTA GUÍA
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
