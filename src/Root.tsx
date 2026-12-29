import React from 'react';
import { Composition } from 'remotion';
import { NoSleepR3DComposition, CompositionProps } from './Composition';

const DEFAULT_PROPS: CompositionProps = {
  brandName: 'K A SAYED',
  subtitleStyle: 'comic-ribbon',
  showSafeZones: false,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainShort9x16"
        component={NoSleepR3DComposition}
        durationInFrames={2353}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={DEFAULT_PROPS}
      />
      <Composition
        id="MainShort2K"
        component={NoSleepR3DComposition}
        durationInFrames={2353}
        fps={30}
        width={1440}
        height={2560}
        defaultProps={DEFAULT_PROPS}
      />
      <Composition
        id="MainLong16x9"
        component={NoSleepR3DComposition}
        durationInFrames={2353}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={DEFAULT_PROPS}
      />
    </>
  );
};
