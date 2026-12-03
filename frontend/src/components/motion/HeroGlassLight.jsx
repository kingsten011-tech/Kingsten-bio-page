import React, { useEffect, useRef } from 'react';
import { useMotionCapabilities } from '../../hooks/useMotionCapabilities';

const lerp = (start, end, amount) => start + (end - start) * amount;

const gradient = (x, y) => `
  radial-gradient(ellipse 50% 42% at ${x}% ${y}%,
    rgba(255, 255, 255, 0.08) 0%,
    rgba(255, 255, 255, 0.02) 38%,
    transparent 70%),
  radial-gradient(ellipse 38% 32% at ${x + 3}% ${y - 5}%,
    rgba(203, 213, 225, 0.03) 0%,
    transparent 58%)`;

/**
 * Soft light that follows the pointer across the hero. Writes straight to the
 * element's style (no React re-renders) and only animates while the pointer
 * moves, so it costs nothing while you scroll or read.
 */
const HeroGlassLight = () => {
  const { heroGlass } = useMotionCapabilities();
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!heroGlass || !el) return undefined;
    const section = el.closest('#hero');
    if (!section) return undefined;

    const target = { x: 50, y: 40 };
    const current = { x: 50, y: 40 };
    let frame = 0;

    const tick = () => {
      current.x = lerp(current.x, target.x, 0.08);
      current.y = lerp(current.y, target.y, 0.08);
      el.style.background = gradient(current.x, current.y);
      const settled = Math.abs(current.x - target.x) < 0.05 && Math.abs(current.y - target.y) < 0.05;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      const rect = section.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width) * 100;
      target.y = ((event.clientY - rect.top) / rect.height) * 100;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    el.style.background = gradient(current.x, current.y);
    section.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      section.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [heroGlass]);

  if (!heroGlass) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-glass-light pointer-events-none absolute inset-0 z-[1]"
    />
  );
};

export default HeroGlassLight;
