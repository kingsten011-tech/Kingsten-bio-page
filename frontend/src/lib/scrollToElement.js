/**
 * Jump to a section with the browser's native smooth scroll. Native scrolling
 * runs on the compositor, so it keeps pace with the display's refresh rate
 * (60, 120, 144Hz...) with no JavaScript in the loop. Sections set
 * `scroll-margin-top` in App.css so their headings clear the floating nav.
 */
export const scrollToElement = (el, { immediate = false } = {}) => {
  if (!el) return;
  if (el.id === 'hero') {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }
  el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
};

export default scrollToElement;
