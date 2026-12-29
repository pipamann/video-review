// The notes panel's left edge, to drag: how wide the panel is, kept in this browser (`vr.player` side). A double click
// brings the usual width back. While it moves, the width goes straight to the page (--side-w, player.css): the player
// renders once, at the end.
import type { PointerEvent } from 'react';
import { clamp } from '../lib/format.ts';
import '../styles/sidegrip.css';

/** The narrowest panel whose head and composer still fit; the widest is player.css's (40vw). */
const MIN = 280;

export function SideGrip({ onWidth }: { onWidth: (px: string | undefined) => void }) {
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const grip = e.currentTarget;
    const player = grip.parentElement as HTMLElement;
    grip.setPointerCapture(e.pointerId);
    let px: string | undefined;
    const move = (m: globalThis.PointerEvent) => {
      px = `${Math.round(clamp(player.getBoundingClientRect().right - m.clientX, MIN, window.innerWidth * 0.4))}px`;
      player.style.setProperty('--side-w', px);
    };
    const end = () => {
      grip.removeEventListener('pointermove', move);
      if (px) onWidth(px);
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('lostpointercapture', end, { once: true });
  };
  return <div className="side-grip" aria-hidden="true" onPointerDown={drag} onDoubleClick={() => onWidth(undefined)} data-testid="side-grip" />;
}
