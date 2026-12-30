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
 * Escena 2 — Cómo es todo:
 * "Armas la estructura y el guion con Antigravity, subes los cambios a GitHub y dejas que el flujo automático
 * genere la voz, sincronice los subtítulos y renderice todo sin necesitar una PC pesada ni pagar mensualidades."
 * Zoom marcado + whoosh ("fu") en ANTIGRAVITY y GITHUB.
 */
export const Scene2Offer: React.FC<KineticSceneProps> = ({
  durationInFrames,
  sceneStartFrame,
  words,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const antiFrame = getKeywordLocalFrame(
    words,
    ['antigravity'],
    sceneStartFrame,
    durationInFrames,
    0.2
  );
  const githubFrame = getKeywordLocalFrame(
    words,
    ['github'],
    sceneStartFrame,
    durationInFrames,
    0.38
  );
  const autoFrame = getKeywordLocalFrame(
    words,
    ['flujo', 'automatico', 'genere'],
    sceneStartFrame,
    durationInFrames,
    0.55
  );
  const noPcFrame = getKeywordLocalFrame(
    words,
    ['necesitar', 'pesada', 'mensualidades'],
    sceneStartFrame,
    durationInFrames,
    0.8
  );

  const stage =
    frame >= noPcFrame
      ? 'nopc'
      : frame >= autoFrame
      ? 'auto'
      : frame >= githubFrame
      ? 'github'
      : 'antigravity';

  const popAnti = spring({
    frame: Math.max(0, frame - antiFrame),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });
  const popGithub = spring({
    frame: Math.max(0, frame - githubFrame),
    fps,
    config: { damping: 11, stiffness: 280, mass: 0.55 },
  });
  const popAuto = spring({
    frame: Math.max(0, frame - autoFrame),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });
  const popNoPc = spring({
    frame: Math.max(0, frame - noPcFrame),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });

  const stageZoom =
    stage === 'antigravity' && frame >= antiFrame
      ? interpolate(popAnti, [0, 1], [1.0, 1.1])
      : stage === 'github'
      ? interpolate(popGithub, [0, 1], [0.94, 1.1])
      : stage === 'auto'
      ? interpolate(popAuto, [0, 1], [0.95, 1.03])
      : interpolate(popNoPc, [0, 1], [0.95, 1.05]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090D16', overflow: 'hidden' }}>
      <Sequence from={0} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      {antiFrame > 4 && (
        <Sequence from={antiFrame} durationInFrames={16}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.5} />
        </Sequence>
      )}
      <Sequence from={githubFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.54} />
      </Sequence>
      <Sequence from={autoFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.44} />
      </Sequence>
      <Sequence from={noPcFrame} durationInFrames={16}>
        <Audio src={staticFile('sfx/whoosh.wav')} volume={0.48} />
      </Sequence>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            stage === 'github'
              ? 'radial-gradient(circle at 50% 42%, rgba(99,102,241,0.24) 0%, #0B1020 55%, #070A12 100%)'
              : stage === 'nopc'
              ? 'radial-gradient(circle at 50% 42%, rgba(34,197,94,0.20) 0%, #0B1020 55%, #070A12 100%)'
              : 'radial-gradient(circle at 50% 42%, rgba(56,189,248,0.22) 0%, #0B1020 55%, #070A12 100%)',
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
          padding: '0 58px 220px',
          transform: `scale(${stageZoom})`,
        }}
      >
        {/* Indicador limpio de pasos 1 - 2 - 3 */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            marginBottom: 38,
          }}
        >
          {[
            { num: '1', label: 'ANTIGRAVITY', active: stage === 'antigravity' },
            { num: '2', label: 'GITHUB', active: stage === 'github' },
            { num: '3', label: 'AUTO', active: stage === 'auto' || stage === 'nopc' },
          ].map((s) => (
            <div
              key={s.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '10px 22px',
                borderRadius: 999,
                backgroundColor: s.active ? '#38BDF8' : 'rgba(17,24,39,0.88)',
                border: s.active
                  ? '2px solid #7DD3FC'
                  : '2px solid rgba(148,163,184,0.22)',
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 23,
                color: s.active ? '#070A12' : '#94A3B8',
              }}
            >
              <span>{s.num}</span>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {stage === 'antigravity' && (
          <div
            style={{
              width: '100%',
              backgroundColor: 'rgba(17, 24, 39, 0.94)',
              border: '3px solid rgba(56,189,248,0.72)',
              borderRadius: 36,
              padding: '54px 44px',
              boxShadow: '0 26px 80px rgba(56,189,248,0.22)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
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
              PASO 01 • ESTRUCTURA Y GUION
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 96,
                lineHeight: 0.96,
                color: '#F8FAFC',
                letterSpacing: -2,
                textAlign: 'center',
                textShadow: '0 0 38px rgba(56,189,248,0.4)',
              }}
            >
              ANTIGRAVITY
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 32,
                color: '#CBD5E1',
                textAlign: 'center',
              }}
            >
              Escenas + código Remotion listos
            </div>
          </div>
        )}

        {stage === 'github' && (
          <div
            style={{
              width: '100%',
              backgroundColor: 'rgba(17, 24, 39, 0.94)',
              border: '3px solid rgba(129,140,248,0.78)',
              borderRadius: 36,
              padding: '54px 44px',
              boxShadow: '0 26px 80px rgba(99,102,241,0.28)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 800,
                fontSize: 32,
                color: '#A5B4FC',
                letterSpacing: 1.5,
              }}
            >
              PASO 02 • SUBES LOS CAMBIOS
            </div>
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 132,
                lineHeight: 0.94,
                color: '#F8FAFC',
                letterSpacing: -2,
                textShadow: '0 0 38px rgba(129,140,248,0.42)',
              }}
            >
              GITHUB
            </div>
            <div
              style={{
                padding: '12px 28px',
                borderRadius: 16,
                backgroundColor: '#0B1020',
                border: '2px solid rgba(148,163,184,0.28)',
                fontFamily: 'monospace',
                fontWeight: 700,
                fontSize: 30,
                color: '#86EFAC',
              }}
            >
              git push origin main
            </div>
          </div>
        )}

        {stage === 'auto' && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {[
              { title: 'VOZ AUTOMÁTICA', sub: 'Audio por escena con Edge TTS', color: '#38BDF8' },
              { title: 'SUBTÍTULOS SYNC', sub: 'Palabra por palabra en tiempo real', color: '#F59E0B' },
              { title: 'RENDER EN LA NUBE', sub: 'MP4 vertical 1080×1920 listo', color: '#22C55E' },
            ].map((item, i) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: 'rgba(17, 24, 39, 0.94)',
                  border: `2.5px solid ${item.color}`,
                  borderRadius: 28,
                  padding: '28px 34px',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.42)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  transform: `translateY(${(1 - popAuto) * (24 + i * 12)}px)`,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 20,
                    backgroundColor: item.color,
                    color: '#070A12',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 34,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 900,
                      fontSize: 40,
                      color: '#F8FAFC',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 700,
                      fontSize: 28,
                      color: '#94A3B8',
                    }}
                  >
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {stage === 'nopc' && (
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(17,24,39,0.95)',
                border: '3px solid rgba(248,113,113,0.75)',
                borderRadius: 32,
                padding: '38px 36px',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(0,0,0,0.45)',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 56,
                  color: '#FCA5A5',
                  textDecoration: 'line-through',
                  textDecorationThickness: 6,
                }}
              >
                PC PESADA
              </div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(17,24,39,0.95)',
                border: '3px solid rgba(34,197,94,0.8)',
                borderRadius: 32,
                padding: '38px 36px',
                textAlign: 'center',
                boxShadow: '0 20px 60px rgba(34,197,94,0.2)',
              }}
            >
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 56,
                  color: '#86EFAC',
                }}
              >
                SIN MENSUALIDADES
              </div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
