import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';

interface MotionHUDProps {
  badgeText: string;
  brandName: string;
  showSafeZones?: boolean;
}

export const MotionHUD: React.FC<MotionHUDProps> = ({
  badgeText,
  brandName,
  showSafeZones = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const s = width / 1080;
  const progress = Math.min(1, frame / Math.max(1, durationInFrames));

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* Top-Left Bangla Chapter Pill (Safe Zone) */}
      {badgeText ? (
        <div
          style={{
            position: 'absolute',
            left: Math.round(72 * s),
            top: Math.round(155 * s),
            padding: `${Math.round(10 * s)}px ${Math.round(28 * s)}px`,
            borderRadius: Math.round(28 * s),
            backgroundColor: 'rgba(14, 18, 34, 0.78)',
            border: `${Math.round(3 * s)}px solid rgba(255, 217, 59, 0.92)`,
            fontFamily: "'BanglaBoldLocal', 'Hind Siliguri', sans-serif",
            fontSize: Math.round(36 * s),
            fontWeight: 700,
            color: '#FFE669',
          }}
        >
          {badgeText}
        </div>
      ) : null}

      {/* Top-Right Brand Badge (Safe Zone) */}
      {brandName ? (
        <div
          style={{
            position: 'absolute',
            right: Math.round(72 * s),
            top: Math.round(160 * s),
            padding: `${Math.round(9 * s)}px ${Math.round(20 * s)}px`,
            borderRadius: Math.round(18 * s),
            backgroundColor: 'rgba(10, 12, 22, 0.62)',
            border: `${Math.round(2 * s)}px solid rgba(255, 255, 255, 0.45)`,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: Math.round(26 * s),
            fontWeight: 800,
            letterSpacing: 1.2,
            color: 'rgba(255, 255, 255, 0.9)',
          }}
        >
          {brandName}
        </div>
      ) : null}

      {/* Bottom Safe-Zone Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: Math.round(72 * s),
          right: Math.round(72 * s),
          top: Math.round(height * 0.854),
          height: Math.max(4, Math.round(6 * s)),
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          borderRadius: 99,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${(progress * 100).toFixed(2)}%`,
            height: '100%',
            backgroundColor: '#FFD93B',
          }}
        />
      </div>

      {/* Optional Playbook v2 Safe-Zone Debug Overlay */}
      {showSafeZones ? (
        <>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 230 * s, background: 'rgba(255,0,0,0.22)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 420 * s, background: 'rgba(255,0,0,0.22)' }} />
          <div style={{ position: 'absolute', top: 900 * s, right: 0, width: 150 * s, height: 800 * s, background: 'rgba(255,0,0,0.22)' }} />
        </>
      ) : null}
    </div>
  );
};
