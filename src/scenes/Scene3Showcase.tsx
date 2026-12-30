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
import { VenezuelaMap } from '../components/VenezuelaMap';
import { type WordTiming, getKeywordLocalFrame } from '../config/videoConfig';

interface KineticSceneProps {
  durationInFrames: number;
  sceneStartFrame: number;
  words: WordTiming[];
}

/**
 * Escena 3 — Oferta al final:
 * "Si estás en Venezuela y quieres ahorrarte horas probando a ciegas, te dejo la GUÍA paso a paso:
 * por Navidad está 7 días a solo 3.000 Bs. Toca el enlace de mi perfil o comenta GUÍA."
 * Zoom marcado + whoosh ("fu") en VENEZUELA, GUÍA y 3.000 BS.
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
    0.08
  );
  const guiaFrame = getKeywordLocalFrame(
    words,
    ['guia'],
    sceneStartFrame,
    durationInFrames,
    0.34
  );
  const priceFrame = getKeywordLocalFrame(
    words,
    ['3000', 'bs', 'navidad'],
    sceneStartFrame,
    durationInFrames,
    0.58
  );
  const ctaFrame = getKeywordLocalFrame(
    words,
    ['toca', 'enlace', 'perfil'],
    sceneStartFrame,
    durationInFrames,
    0.8
  );

  const stage =
    frame >= ctaFrame
      ? 'cta'
      : frame >= priceFrame
      ? 'price'
      : frame >= guiaFrame
      ? 'guia'
      : 'venezuela';

  const popVe = spring({
    frame: Math.max(0, frame - veFrame),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });
  const popGuia = spring({
    frame: Math.max(0, frame - guiaFrame),
    fps,
    config: { damping: 10, stiffness: 300, mass: 0.52 },
  });
  const popPrice = spring({
    frame: Math.max(0, frame - priceFrame),
    fps,
    config: { damping: 9, stiffness: 300, mass: 0.52 },
  });
  const popCta = spring({
    frame: Math.max(0, frame - ctaFrame),
    fps,
    config: { damping: 12, stiffness: 270, mass: 0.55 },
  });

  const zoom =
    stage === 'venezuela'
      ? interpolate(popVe, [0, 1], [0.96, 1.08])
      : stage === 'guia'
      ? interpolate(popGuia, [0, 1], [0.9, 1.12])
      : stage === 'price'
      ? interpolate(popPrice, [0, 1], [0.88, 1.14])
      : interpolate(popCta, [0, 1], [0.95, 1.03]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={guiaFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.54} />
      </Sequence>
      <Sequence from={priceFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.56} />
      </Sequence>
      <Sequence from={ctaFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.48} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            stage === 'price'
              ? 'radial-gradient(circle at 50% 42%, rgba(245,158,11,0.24) 0%, #0F172A 56%, #070A12 100%)'
              : stage === 'guia'
              ? 'radial-gradient(circle at 50% 42%, rgba(56,189,248,0.22) 0%, #0F172A 56%, #070A12 100%)'
              : 'radial-gradient(circle at 50% 42%, rgba(234,179,8,0.18) 0%, #0F172A 56%, #070A12 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px 220px',
          transform: `scale(${zoom})`,
        }}
      >
        {stage === 'venezuela' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div
              style={{
                padding: '12px 34px',
                borderRadius: 999,
                backgroundColor: 'rgba(17,24,39,0.92)',
                border: '2px solid rgba(250,204,21,0.7)',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 48,
                color: '#FDE047',
                letterSpacing: 1,
              }}
            >
              VENEZUELA
            </div>
            <VenezuelaMap showSign={false} startFrame={0} width={480} />
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 800,
                fontSize: 34,
                color: '#CBD5E1',
                textAlign: 'center',
              }}
            >
              Ahórrate horas probando a ciegas
            </div>
          </div>
        )}

        {stage === 'guia' && (
          <div
            style={{
              width: '100%',
              backgroundColor: 'rgba(17,24,39,0.95)',
              border: '3px solid rgba(56,189,248,0.82)',
              borderRadius: 40,
              padding: '58px 44px',
              boxShadow: '0 28px 80px rgba(56,189,248,0.24)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 800,
                fontSize: 32,
                color: '#7DD3FC',
                letterSpacing: 1.5,
              }}
            >
              PASO A PASO
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 184,
                lineHeight: 0.9,
                color: '#F8FAFC',
                textShadow: '0 0 42px rgba(56,189,248,0.45)',
              }}
            >
              GUÍA
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 32,
                color: '#94A3B8',
              }}
            >
              Antigravity + GitHub + Remotion + Edge TTS
            </div>
          </div>
        )}

        {stage === 'price' && (
          <div
            style={{
              width: '100%',
              backgroundColor: 'rgba(17,24,39,0.96)',
              border: '3px solid #F59E0B',
              borderRadius: 40,
              padding: '52px 42px',
              boxShadow: '0 28px 90px rgba(245,158,11,0.28)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                padding: '10px 30px',
                borderRadius: 999,
                backgroundColor: 'rgba(239,68,68,0.2)',
                border: '2px solid rgba(248,113,113,0.7)',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 30,
                color: '#FCA5A5',
                letterSpacing: 1.2,
              }}
            >
              NAVIDAD • SOLO 7 DÍAS
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 158,
                lineHeight: 0.94,
                color: '#FBBF24',
                textShadow: '0 0 44px rgba(245,158,11,0.4)',
                whiteSpace: 'nowrap',
              }}
            >
              3.000 BS
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 32,
                color: '#E2E8F0',
              }}
            >
              Acceso a la guía completa paso a paso
            </div>
          </div>
        )}

        {stage === 'cta' && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                padding: '10px 28px',
                borderRadius: 999,
                backgroundColor: 'rgba(245,158,11,0.18)',
                border: '2px solid rgba(245,158,11,0.7)',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 28,
                color: '#FDE68A',
                letterSpacing: 1,
              }}
            >
              NAVIDAD • 7 DÍAS • 3.000 BS
            </div>
            <div
              style={{
                width: '100%',
                backgroundColor: '#131B2E',
                border: '2.5px solid rgba(56,189,248,0.7)',
                borderRadius: 28,
                padding: '34px 32px',
                textAlign: 'center',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 52,
                color: '#F8FAFC',
                boxShadow: '0 18px 48px rgba(0,0,0,0.45)',
              }}
            >
              ENLACE EN MI PERFIL
            </div>
            <div
              style={{
                width: '100%',
                backgroundColor: '#F59E0B',
                border: '3px solid #FDE68A',
                borderRadius: 28,
                padding: '36px 32px',
                textAlign: 'center',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 64,
                color: '#070A12',
                boxShadow: '0 22px 60px rgba(245,158,11,0.32)',
              }}
            >
              COMENTA GUÍA
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
