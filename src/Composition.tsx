import React, { useEffect, useState } from 'react';
import { ThreeCanvas } from '@remotion/three';
import {
  AbsoluteFill,
  Audio,
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import sceneTimeline from '../public/data/scene_timeline.json';
import subtitleCues from '../public/data/subtitles.json';
import { LightingRig } from './world/LightingRig';
import { AtmosphericVFX } from './world/AtmosphericVFX';
import { preloadSceneTextures, SceneItem, SceneStage3D } from './world/SceneStage3D';
import { BanglaSubtitles, SubtitleCue } from './hud/BanglaSubtitles';
import { MotionHUD } from './hud/MotionHUD';

export type CompositionProps = {
  brandName: string;
  subtitleStyle: 'comic-ribbon' | 'pill-pop' | 'frosted-glass';
  showSafeZones: boolean;
};

const SCENES = sceneTimeline as SceneItem[];
const CUES = subtitleCues as SubtitleCue[];

export const NoSleepR3DComposition: React.FC<CompositionProps> = ({
  brandName,
  subtitleStyle,
  showSafeZones,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const [assetsReadyHandle] = useState(() =>
    delayRender('Preloading 3D scene textures and Bangla font')
  );

  useEffect(() => {
    let cancelled = false;
    const assets = SCENES.map((s) => s.asset);
    const fontPromise =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.load("700 74px 'BanglaBoldLocal'").then(() => document.fonts.ready)
        : Promise.resolve();

    Promise.all([preloadSceneTextures(assets), fontPromise])
      .then(() => {
        if (!cancelled) {
          continueRender(assetsReadyHandle);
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
  }, [assetsReadyHandle]);

  const currentScene =
    SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    SCENES[SCENES.length - 1];

  const localFrame = frame - currentScene.startFrame;
  const flashOpacity =
    (currentScene.id === 'S04' || currentScene.id === 'S11') && localFrame < 4
      ? (1 - localFrame / 4) * 0.45
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0D18' }}>
      <style>{`
        @font-face {
          font-family: 'BanglaBoldLocal';
          src: url('${staticFile('fonts/NotoSansBengali-Bold.ttf')}') format('truetype');
          font-weight: 700;
          font-style: normal;
          font-display: block;
        }
      `}</style>
      <Audio src={staticFile('audio/mix_master.mp3')} />

      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0, 6.7] }}
      >
        <LightingRig
          primaryColor={currentScene.primaryLight}
          accentColor={currentScene.accentLight}
          mood={currentScene.mood}
        />
        <SceneStage3D scene={currentScene} />
        <AtmosphericVFX
          accentColor={currentScene.accentLight}
          mood={currentScene.mood}
        />
      </ThreeCanvas>

      {/* Impact Flash Pop on S04 Monster Reveal & S11 Climax Shatter */}
      {flashOpacity > 0 ? (
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(255, 255, 255, ${flashOpacity.toFixed(3)})`,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <MotionHUD
        badgeText={currentScene.badge}
        brandName={brandName}
        showSafeZones={showSafeZones}
      />

      <BanglaSubtitles cues={CUES} styleVariant={subtitleStyle} />
    </AbsoluteFill>
  );
};
