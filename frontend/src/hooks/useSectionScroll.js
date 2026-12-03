import { useEffect } from 'react';
import Lenis from 'lenis';

const LABEL_CLEARANCE = 48; // px; matches `scroll-margin-top: 3rem` so labels clear the floating nav
const SNAP_ZONE = 0.3; // settle forward onto a section starting within this fraction of the viewport ahead
const BACK_ZONE = 0.1; // or back onto one you overshot by less than this
const IDLE_MS = 160; // how long scrolling must be still before settling

// Document-relative top from offsetTop, which ignores CSS transforms, so sections
// mid reveal animation (translated a few px) still report their true position.
const layoutTop = (el) => {
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  return top;
};

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/**
 * Fluid desktop scrolling: wheel/trackpad input is smoothed with momentum (Lenis),
 * so the page always moves continuously with your hand. When you stop near the
 * start of a section, it eases gently onto it (label clear of the nav).
 * Touch devices, small screens and prefers-reduced-motion keep native scrolling.
 */
export const useSectionScroll = (selector = '[data-snap-section]') => {
  useEffect(() => {
    const desktop = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!desktop.matches || reduced.matches) return undefined;

    const lenis = new Lenis({
      lerp: 0.085, // lower = silkier glide
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
    });
    window.__lenis = lenis;

    let rafId = 0;
    let idleTimer = 0;
    let snapping = false;

    const starts = () =>
      [...document.querySelectorAll(selector)].map((el) =>
        Math.max(0, layoutTop(el) - (el.id === 'hero' ? 0 : LABEL_CLEARANCE))
      );

    const settle = () => {
      if (snapping || lenis.isStopped) return;
      const y = lenis.scroll;
      const vh = window.innerHeight;
      // Settle forward onto a section coming up in the direction you were scrolling,
      // or back only if you barely overshot one — never yank you backwards far.
      const ahead = vh * SNAP_ZONE;
      const behind = vh * BACK_ZONE;
      let best = null;
      starts().forEach((s) => {
        const d = (s - y) * lastDir; // >0: ahead of you, <0: behind you
        const ok = (d > 2 && d < ahead) || (d < -2 && -d < behind);
        if (ok && (best === null || Math.abs(s - y) < Math.abs(best - y))) best = s;
      });
      if (best === null) return;
      snapping = true;
      lenis.scrollTo(best, {
        duration: 0.9,
        easing: easeOutExpo,
        onComplete: () => {
          snapping = false;
        },
      });
    };

    let lastDir = 1;
    lenis.on('scroll', ({ direction }) => {
      if (direction) lastDir = direction;
      clearTimeout(idleTimer);
      if (!snapping) idleTimer = setTimeout(settle, IDLE_MS);
    });

    // A new wheel gesture always wins over an in-progress settle.
    const onWheel = () => {
      if (snapping) snapping = false;
    };
    window.addEventListener('wheel', onWheel, { passive: true });

    // Pause while the photo viewer (or anything else) locks body scroll.
    const lockObserver = new MutationObserver(() => {
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    lockObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(idleTimer);
      window.removeEventListener('wheel', onWheel);
      lockObserver.disconnect();
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [selector]);
};

/** Scroll to an element through Lenis when it's active (keeps motion consistent). */
export const scrollToElement = (el, { offset = -LABEL_CLEARANCE, immediate = false } = {}) => {
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el.id === 'hero' ? 0 : el, { offset, immediate, duration: 1.1, easing: easeOutExpo });
  } else {
    el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }
};

export default useSectionScroll;
