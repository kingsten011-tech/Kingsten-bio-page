import { useEffect } from 'react';

const LABEL_CLEARANCE = 48; // px; matches `scroll-margin-top: 3rem` so labels clear the floating nav
const PAGE = 0.85; // fraction of the viewport moved per step inside a tall section
const MIN_STEP = 0.3; // never make a step smaller than this fraction of the viewport
const GESTURE_GAP = 140; // ms of wheel silence that marks a new gesture (filters trackpad inertia)

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Document-relative top from offsetTop, which ignores CSS transforms, so sections
// mid reveal animation (translated a few px) still report their true position.
const layoutTop = (el) => {
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  return top;
};

const isTypingTarget = (el) =>
  el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);

/**
 * Desktop "section to section" scrolling: each wheel gesture (or PageUp/PageDown/Space)
 * glides to the next or previous section. Sections taller than the viewport are
 * paged through in screen-sized steps so no content is skipped.
 * Disabled for touch/coarse pointers, small screens, and prefers-reduced-motion.
 */
export const useSectionScroll = (selector = '[data-snap-section]') => {
  useEffect(() => {
    const desktop = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let animating = false;
    let rafId = 0;
    let lastWheel = 0;

    const enabled = () => desktop.matches && !reduced.matches && document.body.style.overflow !== 'hidden';

    const starts = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const list = [...document.querySelectorAll(selector)]
        .map((el) => Math.max(0, Math.round(layoutTop(el) - (el.id === 'hero' ? 0 : LABEL_CLEARANCE))))
        .filter((v) => v <= max)
        .sort((a, b) => a - b);
      if (!list.length || list[0] !== 0) list.unshift(0);
      if (list[list.length - 1] < max) list.push(max);
      return { list, max };
    };

    const targetFor = (dir) => {
      const { list, max } = starts();
      const y = window.scrollY;
      const vh = window.innerHeight;
      let i = 0;
      for (let k = 0; k < list.length; k += 1) if (list[k] <= y + 8) i = k;
      const start = list[i];
      const end = list[i + 1] ?? max;
      let target;
      const minStep = vh * MIN_STEP;
      if (dir > 0) {
        // Plenty of this section still below the fold? page down within it first.
        target = end - (y + vh) > minStep ? Math.min(y + vh * PAGE, end - vh) : end;
        if (target - y < minStep) target = end;
      } else if (y - start > 10) {
        target = y - start < minStep ? start : Math.max(y - vh * PAGE, start);
      } else {
        const prev = list[i - 1] ?? 0;
        // Land on the previous section's last screen, or its top if it's short.
        target = start - vh - prev > minStep ? start - vh : prev;
      }
      return Math.min(Math.max(0, Math.round(target)), max);
    };

    const animateTo = (target) => {
      const from = window.scrollY;
      const dist = target - from;
      if (Math.abs(dist) < 2) return;
      const duration = Math.min(1050, Math.max(650, Math.abs(dist) * 0.55));
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      animating = true;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / duration);
        window.scrollTo(0, from + dist * easeInOutCubic(t));
        if (t < 1) rafId = requestAnimationFrame(step);
        else {
          animating = false;
          html.style.scrollBehavior = prevBehavior;
        }
      };
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e) => {
      if (!enabled() || e.ctrlKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // horizontal scrolling (e.g. logo row)
      e.preventDefault();
      const now = performance.now();
      const newGesture = now - lastWheel > GESTURE_GAP;
      lastWheel = now;
      if (animating || !newGesture || Math.abs(e.deltaY) < 2) return;
      animateTo(targetFor(Math.sign(e.deltaY)));
    };

    const onKey = (e) => {
      if (!enabled() || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (isTypingTarget(document.activeElement)) return;
      const active = document.activeElement;
      const onButton = active && (active.tagName === 'BUTTON' || active.getAttribute('role') === 'button');
      let dir = 0;
      if (e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey && !onButton)) dir = 1;
      else if (e.key === 'PageUp' || (e.key === ' ' && e.shiftKey && !onButton)) dir = -1;
      if (!dir) return;
      e.preventDefault();
      if (!animating) animateTo(targetFor(dir));
    };

    // Any manual scrollbar drag / nav jump cancels a running glide.
    const cancel = () => {
      if (!animating) return;
      cancelAnimationFrame(rafId);
      animating = false;
      document.documentElement.style.scrollBehavior = '';
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', cancel);
    return () => {
      cancel();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', cancel);
    };
  }, [selector]);
};

export default useSectionScroll;
