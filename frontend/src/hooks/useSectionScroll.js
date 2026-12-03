import { useEffect } from 'react';
import Lenis from 'lenis';

// Sections are full-screen panels on desktop (nav sits in their top padding), so land on their exact top.
const PANELS = '(min-width: 1024px) and (min-height: 600px)'; // keep in sync with App.css
// Below that, keep labels clear of the floating nav (matches `scroll-margin-top: 3rem`).
const clearance = () => (window.matchMedia(PANELS).matches ? 0 : 48);
const SNAP_AHEAD = 0.5; // glide forward onto a section whose start is within this fraction of the viewport
const SNAP_BEHIND = 0.12; // or back onto one you overshot by less than this
const IDLE = { trackpad: 140, mouse: 200 }; // ms without wheel input that ends a gesture

// Document-relative top from offsetTop, which ignores CSS transforms, so sections
// mid reveal animation (translated a few px) still report their true position.
const layoutTop = (el) => {
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  return top;
};

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

// Mouse wheels send big, evenly sized notches (or line/page units); trackpads send
// a fast stream of small, uneven pixel deltas with a long momentum tail.
const isMouseWheel = (e) =>
  e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));

/**
 * Fluid section-to-section scrolling for laptops and desktops.
 *  - Trackpad: the page follows your fingers; when the swipe (and its momentum)
 *    ends near a section, it glides onto it. The momentum tail can't stall the glide.
 *  - Mouse wheel: each notch scrolls smoothly; pausing near a section glides onto it.
 * Phones and tablets keep native momentum scrolling, with CSS scroll-snap in App.css.
 */
export const useSectionScroll = (selector = '[data-snap-section]') => {
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (coarse.matches || reduced.matches) return undefined;

    const lenis = new Lenis({
      lerp: 0.13, // follows the hand closely while staying smooth
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
    });
    window.__lenis = lenis;

    let rafId = 0;
    let idleTimer = 0;
    let settling = false;
    let tailMag = 0; // last momentum delta seen while settling
    let dir = 1;
    let kind = 'trackpad';
    let gestureStart = 0; // scroll position when the current gesture began

    const starts = () =>
      [...document.querySelectorAll(selector)].map((el) =>
        Math.max(0, layoutTop(el) - (el.id === 'hero' ? 0 : clearance()))
      );

    const settle = () => {
      if (lenis.isStopped) return;
      const y = lenis.targetScroll; // where the page is heading, not where it is mid-glide
      const vh = window.innerHeight;
      let best = null;
      starts().forEach((s) => {
        const d = (s - y) * dir; // >0 ahead of you, <0 behind you
        const crossed = (s - gestureStart) * dir > 2; // only settle back onto one you scrolled past
        const ok = (d > 2 && d < vh * SNAP_AHEAD) || (d <= 2 && crossed && -d < vh * SNAP_BEHIND);
        if (ok && (best === null || Math.abs(s - y) < Math.abs(best - y))) best = s;
      });
      if (best === null || Math.abs(best - lenis.scroll) < 2) return;
      settling = true;
      lenis.scrollTo(best, {
        duration: 0.85,
        easing: easeOutExpo,
        onComplete: () => {
          settling = false;
        },
      });
    };

    // Capture phase: runs before Lenis's own wheel listener, so we can drop
    // trackpad momentum that would otherwise interrupt a glide.
    const onWheel = (e) => {
      const dy = e.deltaY;
      if (!dy || Math.abs(e.deltaX) > Math.abs(dy)) return; // sideways gestures aren't ours
      const mouse = isMouseWheel(e);
      const d = Math.sign(dy);
      const mag = Math.abs(dy);

      if (settling) {
        // Trackpad momentum decays; a new swipe accelerates or reverses.
        const isTail = !mouse && d === dir && mag <= tailMag * 1.15 + 1;
        if (isTail) {
          tailMag = mag;
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        settling = false; // a deliberate new gesture always wins
      }

      if (!idleTimer || d !== dir) gestureStart = lenis.targetScroll;
      kind = mouse ? 'mouse' : 'trackpad';
      dir = d;
      tailMag = mag;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        idleTimer = 0;
        settle();
      }, IDLE[kind]);
    };
    window.addEventListener('wheel', onWheel, { passive: false, capture: true });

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
      window.removeEventListener('wheel', onWheel, { capture: true });
      lockObserver.disconnect();
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, [selector]);
};

/** Scroll to an element through Lenis when it's active (keeps motion consistent). */
export const scrollToElement = (el, { offset, immediate = false } = {}) => {
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el.id === 'hero' ? 0 : el, { offset: offset ?? -clearance(), immediate, duration: 1.1, easing: easeOutExpo });
  } else {
    el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
  }
};

export default useSectionScroll;
