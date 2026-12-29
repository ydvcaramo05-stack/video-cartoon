import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface CameraRigProps {
  children: React.ReactNode;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  durationInFrames: number;
  shakeFrame?: number;
  shakeIntensity?: number;
  enterPop?: boolean;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  children,
  zoomFrom = 1,
  zoomTo = 1.045,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  durationInFrames,
  shakeFrame = -1,
  shakeIntensity = 0,
  enterPop = true,
}) => {
  const frame = useCurrentFrame();
  const safeDur = Math.max(2, durationInFrames);

  const baseZoom = interpolate(frame, [0, safeDur], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panX = interpolate(frame, [0, safeDur], [panXFrom, panXTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panY = interpolate(frame, [0, safeDur], [panYFrom, panYTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pequeña transición ágil de entrada (zoom pop suave en los primeros 9 frames)
  const enterBoost = enterPop
    ? interpolate(frame, [0, 9], [0.06, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  // Sacudida corta tipo impacto cartoon (ej. tachón de +$200 USD)
  let shakeX = 0;
  let shakeY = 0;
  if (shakeFrame >= 0 && shakeIntensity > 0) {
    const dt = frame - shakeFrame;
    if (dt >= 0 && dt <= 12) {
      const decay = 1 - dt / 12;
      shakeX = Math.sin(dt * 3.1) * shakeIntensity * decay;
      shakeY = Math.cos(dt * 4.3) * shakeIntensity * 0.65 * decay;
    }
  }

  // Movimiento sutil orgánico de cámara en mano
  const driftX = Math.sin(frame * 0.045) * 4;
  const driftY = Math.cos(frame * 0.036) * 3;

  return (
    <AbsoluteFill
      style={{
        overflow: 'hidden',
        transform: `translate(${panX + shakeX + driftX}px, ${panY + shakeY + driftY}px) scale(${baseZoom + enterBoost})`,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
