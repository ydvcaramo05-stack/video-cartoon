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
import { BottomBadge } from './components/BottomBadge';
import { KaraokeSubtitles } from './components/KaraokeSubtitles';
import { TopSceneBar } from './components/TopSceneBar';
import { THEME } from './components/theme';
import {
  TIMELINE,
  isVoiceSpeakingAtFrame,
} from './config/videoConfig';
import { Scene1Studio } from './scenes/Scene1Studio';
import { Scene2Offer } from './scenes/Scene2Offer';
import { Scene3Showcase } from './scenes/Scene3Showcase';
import { Scene4CTA } from './scenes/Scene4CTA';

loadFont('normal', {
  weights: ['700', '800', '900'],
  subsets: ['latin', 'latin-ext'],
});

const SceneTransitionFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 3, 8], [0.55, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: THEME.cream,
        opacity,
        pointerEvents: 'none',
        zIndex: 38,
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

  const speaking = activeScene
    ? isVoiceSpeakingAtFrame(activeScene.words, globalFrame)
    : false;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.cream, overflow: 'hidden' }}>
      {/* Audio principal narrado con Edge TTS (escenas unidas con 0.2s de respiro) */}
      {hasVoiceoverAudio && (
        <Audio src={staticFile('audio/voiceover.mp3')} volume={1} />
      )}

      {/* Secuencias de las 4 escenas */}
      {scenes.map((scene) => {
        const content = (() => {
          switch (scene.id) {
            case 'scene1':
              return (
                <Scene1Studio
                  durationInFrames={scene.durationInFrames}
                  isSpeaking={speaking}
                />
              );
            case 'scene2':
              return (
                <Scene2Offer
                  durationInFrames={scene.durationInFrames}
                  isSpeaking={speaking}
                />
              );
            case 'scene3':
              return (
                <Scene3Showcase
                  durationInFrames={scene.durationInFrames}
                  isSpeaking={speaking}
                />
              );
            case 'scene4':
            default:
              return (
                <Scene4CTA
                  durationInFrames={scene.durationInFrames}
                  isSpeaking={speaking}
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
            {scene.index > 0 && <SceneTransitionFlash />}
            <BottomBadge text={scene.badge} accentColor={scene.accent} />
          </Sequence>
        );
      })}

      {/* Píldora superior de escena + barra fina de progreso */}
      {activeScene && (
        <TopSceneBar
          sceneTitle={activeScene.badge}
          sceneIndex={activeScene.index}
          sceneStartFrame={activeScene.startFrame}
          accentColor={activeScene.accent}
          totalFrames={totalFrames}
        />
      )}

      {/* Subtítulos karaoke centrados en mayúsculas gruesas con contorno negro y píldora activa */}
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
