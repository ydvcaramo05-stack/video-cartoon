import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/Nunito';
import { KaraokeSubtitles } from './components/KaraokeSubtitles';
import { TIMELINE } from './config/videoConfig';
import { Scene1Studio } from './scenes/Scene1Studio';
import { Scene2Offer } from './scenes/Scene2Offer';
import { Scene3Showcase } from './scenes/Scene3Showcase';

loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['latin', 'latin-ext'],
});

const SceneFlashCut: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 2, 7], [0.42, 0.16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#E2E8F0',
        opacity,
        pointerEvents: 'none',
        zIndex: 48,
      }}
    />
  );
};

export const NavidadCartoonVideo: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { scenes, hasVoiceoverAudio, totalFrames } = TIMELINE;

  const activeScene =
    scenes.find(
      (s) => globalFrame >= s.startFrame && globalFrame < s.endFrame
    ) ?? scenes[scenes.length - 1];

  const progressPct = Math.min(
    100,
    Math.max(2, (globalFrame / Math.max(1, totalFrames - 1)) * 100)
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#070A12', overflow: 'hidden' }}>
      {/* Voz dinámica generada con Edge TTS (es-MX-JorgeNeural, +18%) */}
      {hasVoiceoverAudio && (
        <Audio src={staticFile('audio/voiceover.mp3')} volume={1} />
      )}

      {/* 3 escenas rápidas sincronizadas dinámicamente al audio real */}
      {scenes.map((scene) => {
        const content = (() => {
          switch (scene.id) {
            case 'scene1':
              return (
                <Scene1Studio
                  durationInFrames={scene.durationInFrames}
                  sceneStartFrame={scene.startFrame}
                  words={scene.words}
                />
              );
            case 'scene2':
              return (
                <Scene2Offer
                  durationInFrames={scene.durationInFrames}
                  sceneStartFrame={scene.startFrame}
                  words={scene.words}
                />
              );
            case 'scene3':
            default:
              return (
                <Scene3Showcase
                  durationInFrames={scene.durationInFrames}
                  sceneStartFrame={scene.startFrame}
                  words={scene.words}
                />
              );
          }
        })();

        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            name={scene.id}
          >
            {content}
            {scene.index > 0 && <SceneFlashCut />}
          </Sequence>
        );
      })}

      {/* Barra fina de progreso moderna arriba */}
      <div
        style={{
          position: 'absolute',
          top: 48,
          left: 52,
          right: 52,
          height: 8,
          borderRadius: 999,
          backgroundColor: 'rgba(148, 163, 184, 0.24)',
          overflow: 'hidden',
          zIndex: 60,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            borderRadius: 999,
            background: 'linear-gradient(90deg, #22C55E 0%, #38BDF8 55%, #F59E0B 100%)',
          }}
        />
      </div>

      {/* Subtítulos limpios, centrados abajo, al ritmo de la voz */}
      {activeScene && (
        <KaraokeSubtitles
          words={activeScene.words}
          accentColor={activeScene.accent}
          sceneStartFrame={activeScene.startFrame}
        />
      )}
    </AbsoluteFill>
  );
};
