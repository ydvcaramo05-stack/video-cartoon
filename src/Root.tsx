import React from 'react';
import { Composition } from 'remotion';
import {
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_TOTAL_FRAMES,
  VIDEO_WIDTH,
} from './config/videoConfig';
import { NavidadCartoonVideo } from './Video';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="NavidadCartoonVideo"
      component={NavidadCartoonVideo}
      durationInFrames={VIDEO_TOTAL_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};
