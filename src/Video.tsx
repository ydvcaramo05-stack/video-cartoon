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
import { THEME } from './components/theme';
import { TIMELINE } from './config/videoConfig';
import { Scene1Studio } from './scenes/Scene1Studio';
import { Scene2Offer } from './scenes/Scene2Offer';
import { Scene3Showcase } from './scenes/Scene3Showcase';
import { Scene4CTA } from './scenes/Scene4CTA';

loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['latin', 'latin-ext'],
});

const SceneFlashCut: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 2, 6], [0.7, 0.3, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.white,
        opacity,
        pointerEvents: 'none',
        zIndex: 45,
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
    <AbsoluteFill style={{ backgroundColor: '#0A0F1C', overflow: 'hidden' }}>
      {/* Audio principal dinámico generado con Edge TTS (es-MX-JorgeNeural, +3%) */}
      {hasVoiceoverAudio && (
        <Audio src={staticFile('audio/voiceover.mp3')} volume={1} />
      )}

      {/* 4 cortes rápidos sin personajes, sincronizados al audio real */}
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
              return (
                <Scene3Showcase
                  durationInFrames={scene.durationInFrames}
                  sceneStartFrame={scene.startFrame}
                  words={scene.words}
                />
              );
            case 'scene4':
            default:
              return (
                <Scene4CTA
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

      {/* Barra fina de progreso superior */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 44,
          right: 44,
          height: 12,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.28)',
          border: `3.5px solid ${THEME.ink}`,
          overflow: 'hidden',
          zIndex: 55,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            borderRadius: 999,
            background: 'linear-gradient(90deg, #FFD60A 0%, #FF3B4E 100%)',
          }}
        />
      </div>

      {/* Subtítulos karaoke grandes, limpios y legibles al ritmo de la voz */}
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
