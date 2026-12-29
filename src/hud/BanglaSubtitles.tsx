import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface SubtitleCue {
  startFrame: number;
  endFrame: number;
  text: string;
  highlightIndex: number;
}

interface BanglaSubtitlesProps {
  cues: SubtitleCue[];
  styleVariant?: 'comic-ribbon' | 'pill-pop' | 'frosted-glass';
}

export const BanglaSubtitles: React.FC<BanglaSubtitlesProps> = ({
  cues,
  styleVariant = 'comic-ribbon',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const active = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const pop = spring({
    frame: frame - active.startFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });

  const words = active.text.split(' ');
  const scaleFactor = width / 1080;
  const fontSize = Math.round(74 * scaleFactor);

  return (
    <div
      style={{
          position: 'absolute',
          left: Math.round(70 * scaleFactor),
          right: Math.round(150 * scaleFactor),
          top: Math.round(height * 0.695),
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          pointerEvents: 'none',
          transform: `scale(${0.92 + 0.08 * pop})`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: Math.round(14 * scaleFactor),
            padding:
              styleVariant === 'frosted-glass'
                ? `${Math.round(12 * scaleFactor)}px ${Math.round(24 * scaleFactor)}px`
                : 0,
            borderRadius: Math.round(22 * scaleFactor),
            backgroundColor:
              styleVariant === 'frosted-glass' ? 'rgba(12, 16, 30, 0.68)' : 'transparent',
          }}
        >
          {words.map((word, idx) => {
            const isHi = idx === active.highlightIndex;
            return (
              <span
                key={idx}
                style={{
                  fontFamily: "'BanglaBoldLocal', 'Hind Siliguri', sans-serif",
                  fontSize,
                  lineHeight: 1.35,
                  fontWeight: 700,
                  color: isHi ? '#FFD93B' : '#FFFFFF',
                  WebkitTextStroke: `${Math.round(4 * scaleFactor)}px #120E1D`,
                  paintOrder: 'stroke fill',
                  textShadow: `0 ${Math.round(6 * scaleFactor)}px ${Math.round(14 * scaleFactor)}px rgba(0,0,0,0.92)`,
                  backgroundColor:
                    styleVariant === 'pill-pop' && isHi ? '#E63946' : 'transparent',
                  padding:
                    styleVariant === 'pill-pop' && isHi
                      ? `0 ${Math.round(14 * scaleFactor)}px`
                      : 0,
                  borderRadius: Math.round(14 * scaleFactor),
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
  );
};
