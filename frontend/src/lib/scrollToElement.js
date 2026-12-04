/**
 * Document-relative top from offsetTop. Unlike getBoundingClientRect, this
 * ignores CSS transforms, so a section that is mid reveal-animation (shifted
 * a few px) still reports its true position.
 */
export const layoutTop = (el) => {
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  return top;
};

const navClearance = (el) => parseFloat(getComputedStyle(el).scrollMarginTop) || 0;

/**
 * Jump to a section with the browser's native smooth scroll (compositor-driven,
 * so it keeps pace with 60/120/144Hz displays). Sections set
 * `scroll-margin-top` in App.css where their headings need to clear the nav.
 */
export const scrollToElement = (el, { immediate = false } = {}) => {
  if (!el) return;
  const top = el.id === 'hero' ? 0 : Math.max(0, layoutTop(el) - navClearance(el));
  window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
};

export default scrollToElement;
