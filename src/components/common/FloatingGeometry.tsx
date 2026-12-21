import { useState } from 'react';
import { cn } from '../../utils/assetUrl';

export type GeometryVariant = 'cube' | 'orbital' | 'mini-cube';

export interface GeometrySlot {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  scale?: number;
}

interface FloatingGeometryProps {
  variant: GeometryVariant;
  slots?: GeometrySlot[];
  className?: string;
}

function pickRandomSlot(slots: GeometrySlot[] | undefined): GeometrySlot | null {
  if (!slots || slots.length === 0) return null;
  const index = Math.floor(Math.random() * slots.length);
  return slots[index];
}

/**
 * Lightweight pure-CSS 3D wireframe geometric accents.
 * Picks a fresh safe perimeter slot on every page load so models appear
 * at different tasteful locations without overlapping content.
 */
export function FloatingGeometry({ variant, slots, className }: FloatingGeometryProps) {
  const [slot] = useState<GeometrySlot | null>(() => pickRandomSlot(slots));
  const [phaseDelay] = useState<string>(() => `-${(Math.random() * 14).toFixed(2)}s`);

  const positionStyle = slot
    ? {
        top: slot.top,
        bottom: slot.bottom,
        left: slot.left,
        right: slot.right,
        transform: slot.scale ? `scale(${slot.scale})` : undefined,
      }
    : undefined;

  if (variant === 'cube') {
    return (
      <div
        aria-hidden="true"
        style={positionStyle}
        className={cn('geo-scene geo-scene-lg pointer-events-none select-none', className)}
      >
        <div className="geo-float-slow" style={{ animationDelay: phaseDelay }}>
          <div className="geo-cube" style={{ animationDelay: phaseDelay }}>
            <span className="geo-face geo-front" />
            <span className="geo-face geo-back" />
            <span className="geo-face geo-right" />
            <span className="geo-face geo-left" />
            <span className="geo-face geo-top" />
            <span className="geo-face geo-bottom" />
            <span className="geo-inner-cube">
              <span className="geo-inner-face geo-in-front" />
              <span className="geo-inner-face geo-in-back" />
              <span className="geo-inner-face geo-in-right" />
              <span className="geo-inner-face geo-in-left" />
              <span className="geo-inner-face geo-in-top" />
              <span className="geo-inner-face geo-in-bottom" />
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'orbital') {
    return (
      <div
        aria-hidden="true"
        style={positionStyle}
        className={cn('geo-scene geo-scene-md pointer-events-none select-none', className)}
      >
        <div className="geo-float-alt geo-orbital" style={{ animationDelay: phaseDelay }}>
          <span className="geo-ring geo-ring-1" style={{ animationDelay: phaseDelay }} />
          <span className="geo-ring geo-ring-2" style={{ animationDelay: phaseDelay }} />
          <span className="geo-ring geo-ring-3" style={{ animationDelay: phaseDelay }} />
          <span className="geo-core-dot" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={positionStyle}
      className={cn('geo-scene geo-scene-sm pointer-events-none select-none', className)}
    >
      <div className="geo-float-slow" style={{ animationDelay: phaseDelay }}>
        <div className="geo-mini-cube" style={{ animationDelay: phaseDelay }}>
          <span className="geo-mini-face geo-m-front" />
          <span className="geo-mini-face geo-m-back" />
          <span className="geo-mini-face geo-m-right" />
          <span className="geo-mini-face geo-m-left" />
          <span className="geo-mini-face geo-m-top" />
          <span className="geo-mini-face geo-m-bottom" />
        </div>
      </div>
    </div>
  );
}
