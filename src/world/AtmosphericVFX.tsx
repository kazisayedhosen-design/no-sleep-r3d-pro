import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface AtmosphericVFXProps {
  accentColor: string;
  mood: string;
}

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  speedY: number;
  driftX: number;
  size: number;
  phase: number;
}

// 100% deterministic pseudo-random generator (no Math.random at render time)
function seeded(i: number): number {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export const AtmosphericVFX: React.FC<AtmosphericVFXProps> = ({
  accentColor,
  mood,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const seeds = useMemo<ParticleSeed[]>(() => {
    return Array.from({ length: 36 }, (_, i) => ({
      x: (seeded(i * 3 + 1) - 0.5) * 6.5,
      y: (seeded(i * 3 + 2) - 0.5) * 11.0,
      z: 0.4 + seeded(i * 3 + 3) * 1.8,
      speedY: 0.25 + seeded(i * 5 + 4) * 0.65,
      driftX: (seeded(i * 7 + 5) - 0.5) * 0.45,
      size: 0.025 + seeded(i * 11 + 6) * 0.045,
      phase: seeded(i * 13 + 7) * Math.PI * 2,
    }));
  }, []);

  const isBurst = mood === 'climax_burst' || mood === 'overheat_red';
  const speedMul = isBurst ? 2.1 : mood === 'neon_horror' ? 1.5 : 0.9;

  return (
    <group>
      {seeds.map((p, idx) => {
        const yLoop = ((p.y + t * p.speedY * speedMul + 5.5) % 11.0) - 5.5;
        const xWave = p.x + Math.sin(t * 1.8 + p.phase) * p.driftX;
        const scale = p.size * (0.75 + 0.35 * Math.sin(t * 4.0 + p.phase));
        return (
          <mesh key={idx} position={[xWave, yLoop, p.z]}>
            <octahedronGeometry args={[scale, 0]} />
            <meshBasicMaterial
              color={accentColor}
              transparent
              opacity={isBurst ? 0.68 : 0.42}
            />
          </mesh>
        );
      })}
    </group>
  );
};
