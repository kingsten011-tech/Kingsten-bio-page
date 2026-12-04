import { useEffect } from 'react';
import { layoutTop } from '../lib/scrollToElement';

const PANELS = '(min-width: 1024px) and (min-height: 600px)'; // keep in sync with App.css
const EDGE = 2; // px tolerance for "already on a section edge"

/**
 * Directional section paging for laptops and desktops, on top of native scrolling.
 *
 * Scrolling itself stays 100% native (compositor-driven, so it keeps up with
 * 120/144Hz screens). Only when a scroll gesture has fully finished (including
 * trackpad momentum) does this run once: if the page stopped between two
 * sections, it glides on to the next section in the direction you were
 * scrolling. Even a small nudge past a section edge moves on to the next one,
 * and the page never rests half-way. A section taller than the screen can still
 * be read freely until you reach its end.
 *
 * Phones/tablets and reduced-motion users keep plain scrolling (with gentle
 * CSS snapping on phones, see App.css).
 */
export const useSectionSnap = (selector) => {
  useEffect(() => {
    const panels = window.matchMedia(PANELS);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    let startY = window.scrollY; // where the current gesture began
    let gestureActive = false;
    let settling = false;
    let idleTimer = 0;

    const sections = () =>
      [...document.querySelectorAll(selector)].map((el) => {
        const top = layoutTop(el);
        return { top, bottom: top + el.offsetHeight };
      });

    const settle = () => {
      const y = window.scrollY;
      const dir = Math.sign(y - startY);
      gestureActive = false;
      if (settling) {
        settling = false; // this scrollend was our own glide finishing
        return;
      }
      if (!dir || !panels.matches || reduced.matches) return;
      if (document.body.style.overflow === 'hidden') return; // photo viewer open

      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const list = sections();
      const edges = [...new Set([...list.map((s) => Math.min(s.top, max)), max])].sort((a, b) => a - b);
      if (edges.some((e) => Math.abs(e - y) <= EDGE)) return; // resting on a section edge

      // Inside a section taller than the screen: let it be read freely.
      const current = list.find((s) => s.top <= y && y < s.bottom);
      if (current && current.bottom - current.top > vh + EDGE) {
        const insideDown = dir > 0 && y + vh < current.bottom - EDGE;
        const insideUp = dir < 0 && y > current.top + EDGE;
        if (insideDown || insideUp) return;
      }

      const target = dir > 0 ? edges.find((e) => e > y) : [...edges].reverse().find((e) => e < y);
      if (target === undefined) return;
      settling = true;
      window.scrollTo({ top: target, behavior: 'smooth' });
    };

    const hasScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (!gestureActive && !settling) {
        gestureActive = true;
        startY = lastRestY;
      }
      if (!hasScrollEnd) {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(onEnd, 140);
      }
    };

    let lastRestY = window.scrollY;
    const onEnd = () => {
      settle();
      lastRestY = window.scrollY;
    };

    // A new wheel/touch/key input during our glide means you're taking over.
    const onInput = () => {
      if (settling) {
        settling = false;
        gestureActive = true;
        startY = window.scrollY;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (hasScrollEnd) window.addEventListener('scrollend', onEnd);
    window.addEventListener('wheel', onInput, { passive: true });
    window.addEventListener('keydown', onInput);
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener('scroll', onScroll);
      if (hasScrollEnd) window.removeEventListener('scrollend', onEnd);
      window.removeEventListener('wheel', onInput);
      window.removeEventListener('keydown', onInput);
    };
  }, [selector]);
};

export default useSectionSnap;
