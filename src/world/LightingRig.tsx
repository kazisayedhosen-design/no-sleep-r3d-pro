import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface LightingRigProps {
  primaryColor: string;
  accentColor: string;
  mood: string;
}

export const LightingRig: React.FC<LightingRigProps> = ({
  primaryColor,
  accentColor,
  mood,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Deterministic subtle breathing & dramatic pulse for horror/overheat/climax acts
  const pulse =
    mood === 'overheat_red' || mood === 'neon_horror' || mood === 'climax_burst'
      ? 1.0 + 0.25 * Math.sin(t * 7.5)
      : 1.0 + 0.06 * Math.sin(t * 2.0);

  return (
    <>
      <ambientLight intensity={1.15} color="#ffffff" />
      <directionalLight
        position={[3.5, 4.5, 6]}
        intensity={0.85 * pulse}
        color={primaryColor}
      />
      <pointLight
        position={[-3.2, -2.0, 4.5]}
        intensity={0.65 * pulse}
        color={accentColor}
        distance={18}
      />
    </>
  );
};
