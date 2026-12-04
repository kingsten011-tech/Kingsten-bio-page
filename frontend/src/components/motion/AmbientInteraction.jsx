import { useEffect, useRef } from 'react';
import { useMotionCapabilities } from '../../hooks/useMotionCapabilities';

const SURFACE_SELECTOR = '.ambient-surface, .ambient-surface-dark';
const PROXIMITY_RADIUS = 340;
const lerp = (start, end, amount) => start + (end - start) * amount;

const AmbientInteraction = () => {
  const { ambient } = useMotionCapabilities();
  const pointer = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!ambient) return undefined;

    let frame = 0;
    // Only surfaces on screen are measured, and the loop only runs while the
    // pointer moves (plus a short glide to settle); idle scrolling costs nothing.
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else {
            visible.delete(entry.target);
            entry.target.style.setProperty('--ambient-prox', '0');
          }
        }),
      { rootMargin: '40px' }
    );
    const observeAll = () => document.querySelectorAll(SURFACE_SELECTOR).forEach((el) => io.observe(el));
    observeAll();
    let rescan = 0; // new cards (e.g. after a tab switch) get picked up, batched
    const mo = new MutationObserver(() => {
      clearTimeout(rescan);
      rescan = setTimeout(observeAll, 300);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const tick = () => {
      smooth.current.x = lerp(smooth.current.x, pointer.current.x, 0.09);
      smooth.current.y = lerp(smooth.current.y, pointer.current.y, 0.09);
      const px = smooth.current.x;
      const py = smooth.current.y;

      visible.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const nearX = Math.max(rect.left, Math.min(px, rect.right));
        const nearY = Math.max(rect.top, Math.min(py, rect.bottom));
        const edgeDist = Math.hypot(px - nearX, py - nearY);
        const proximity = Math.max(0, 1 - edgeDist / PROXIMITY_RADIUS);
        if (proximity === 0) {
          if (el.style.getPropertyValue('--ambient-prox') !== '0') el.style.setProperty('--ambient-prox', '0');
          return;
        }

        const localX = ((px - rect.left) / rect.width) * 100;
        const localY = ((py - rect.top) / rect.height) * 100;
        const dx = px - (rect.left + rect.width / 2);
        const dy = py - (rect.top + rect.height / 2);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

        el.style.setProperty('--ambient-x', `${Math.max(0, Math.min(100, localX))}%`);
        el.style.setProperty('--ambient-y', `${Math.max(0, Math.min(100, localY))}%`);
        el.style.setProperty('--ambient-prox', proximity.toFixed(3));
        el.style.setProperty('--ambient-angle', `${angle}deg`);
        el.style.setProperty('--ambient-depth', `${(proximity * 0.6).toFixed(3)}px`);
      });

      const settled =
        Math.abs(px - pointer.current.x) < 0.5 && Math.abs(py - pointer.current.y) < 0.5;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      pointer.current = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      visible.forEach((el) => el.style.setProperty('--ambient-prox', '0'));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frame);
      clearTimeout(rescan);
      io.disconnect();
      mo.disconnect();
      document.querySelectorAll(SURFACE_SELECTOR).forEach((el) => {
        el.style.removeProperty('--ambient-prox');
        el.style.removeProperty('--ambient-x');
        el.style.removeProperty('--ambient-y');
        el.style.removeProperty('--ambient-angle');
        el.style.removeProperty('--ambient-depth');
      });
    };
  }, [ambient]);

  return null;
};

export default AmbientInteraction;
