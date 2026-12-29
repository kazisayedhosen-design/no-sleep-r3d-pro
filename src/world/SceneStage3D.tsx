import React, { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import {
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import * as THREE from 'three';

const textureCache = new Map<string, THREE.Texture>();
const pendingCache = new Map<string, Promise<THREE.Texture>>();

export function loadSceneTexture(asset: string): Promise<THREE.Texture> {
  const existing = textureCache.get(asset);
  if (existing) {
    return Promise.resolve(existing);
  }
  const inflight = pendingCache.get(asset);
  if (inflight) {
    return inflight;
  }

  const promise = new Promise<THREE.Texture>((resolve, reject) => {
    const loader = new THREE.TextureLoader();
    loader.load(
      staticFile(asset),
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        textureCache.set(asset, tex);
        pendingCache.delete(asset);
        resolve(tex);
      },
      undefined,
      (err) => {
        pendingCache.delete(asset);
        reject(err instanceof Error ? err : new Error(`Failed to load ${asset}`));
      }
    );
  });

  pendingCache.set(asset, promise);
  return promise;
}

export function preloadSceneTextures(assets: string[]): Promise<THREE.Texture[]> {
  return Promise.all(Array.from(new Set(assets)).map(loadSceneTexture));
}

export interface SceneItem {
  id: string;
  asset: string;
  startFrame: number;
  endFrame: number;
  badge: string;
  mood: string;
  primaryLight: string;
  accentLight: string;
  cameraPreset: string;
  shakeFrames: number;
}

interface SceneStage3DProps {
  scene: SceneItem;
}

export const SceneStage3D: React.FC<SceneStage3DProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { camera } = useThree();

  const localFrame = Math.max(0, frame - scene.startFrame);
  const durFrames = Math.max(1, scene.endFrame - scene.startFrame);
  const u = Math.min(1, localFrame / durFrames);
  const eu = u * u * (3 - 2 * u);
  const t = localFrame / fps;

  const [texture, setTexture] = useState<THREE.Texture | null>(
    () => textureCache.get(scene.asset) ?? null
  );

  useEffect(() => {
    const cached = textureCache.get(scene.asset);
    if (cached) {
      setTexture(cached);
      return;
    }

    let cancelled = false;
    const handle = delayRender(`Loading texture ${scene.asset}`);
    loadSceneTexture(scene.asset)
      .then((tex) => {
        if (!cancelled) {
          setTexture(tex);
          continueRender(handle);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          cancelRender(err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [scene.asset]);

  // Deterministic 3D camera dolly, subtle parallax orbit & impact camera shake
  let camZ = interpolate(eu, [0, 1], [6.75, 6.05]);
  let camX = 0.08 * Math.sin(t * 1.4);
  let camY = 0.06 * Math.cos(t * 1.1);
  let rotZ = 0.012 * Math.sin(t * 1.2);

  if (scene.cameraPreset === 'pull_wide' || scene.cameraPreset === 'pull_cozy') {
    camZ = interpolate(eu, [0, 1], [6.05, 6.80]);
  } else if (scene.cameraPreset === 'drift_right' || scene.cameraPreset === 'sweep_split') {
    camX += interpolate(eu, [0, 1], [-0.22, 0.22]);
  } else if (scene.cameraPreset === 'pan_left') {
    camX += interpolate(eu, [0, 1], [0.22, -0.22]);
  } else if (scene.cameraPreset === 'climax_shake') {
    camZ = interpolate(eu, [0, 1], [6.65, 5.75]);
  }

  if (scene.shakeFrames > 0 && localFrame < scene.shakeFrames) {
    const decay = Math.pow(1 - localFrame / scene.shakeFrames, 2);
    camX += 0.16 * decay * Math.sin(localFrame * 2.1);
    camY += 0.14 * decay * Math.cos(localFrame * 1.9);
    rotZ += 0.03 * decay * Math.sin(localFrame * 2.4);
  }

  camera.position.set(camX, camY, camZ);
  camera.rotation.set(0, 0, rotZ);
  camera.lookAt(camX * 0.25, camY * 0.25, 0);

  // Subtle 3D perspective depth tilt on the cinema plate
  const plateRotY = 0.045 * Math.sin(t * 0.9);
  const plateRotX = 0.025 * Math.cos(t * 0.7);

  return (
    <group rotation={[plateRotX, plateRotY, 0]}>
      {/* Main High-Craft Realistic-Cartoon 3D Plate (9:16 overscanned for zero edge gaps) */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[6.4, 11.38]} />
        <meshStandardMaterial
          map={texture ?? undefined}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
};
