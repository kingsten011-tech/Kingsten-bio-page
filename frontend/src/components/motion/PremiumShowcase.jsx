import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  showcaseBacklightVariants,
  showcasePanelVariants,
  showcaseTransition,
} from '../../lib/showcaseMotion';
import { BRAND_TOKENS } from '../../lib/brandTokens';
import { LogoSelectorRow } from './LogoSelector';

const isTypingTarget = (el) =>
  el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);

const ArrowButton = ({ direction, onClick, label, className = '' }) => {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`showcase-arrow group inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/[0.04] text-white/70 backdrop-blur-sm hover:bg-[#CFEA6B] hover:border-[#CFEA6B] hover:text-black transition-colors duration-200 ${className}`}
    >
      <Icon size={18} className={`transition-transform duration-200 ${direction === 'prev' ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
    </button>
  );
};

/**
 * Centered showcase: one panel visible at a time, prev/next arrows, logo selector,
 * and left/right arrow-key navigation while the section is on screen.
 *
 * Every panel is also rendered invisibly in the same grid cell, so the stage is
 * always as tall as the tallest panel and nothing below it shifts on change.
 */
const PremiumShowcase = ({
  activeId,
  onSelect,
  selectorItems,
  renderPanel,
  reducedMotion,
  selectorTestIdPrefix,
  selectorAriaLabel,
  panelTestId,
}) => {
  const rootRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);
  const ids = selectorItems.map((item) => item.id);
  const index = Math.max(0, ids.indexOf(activeId));
  const activeItem = selectorItems[index];
  const brand = BRAND_TOKENS[activeItem?.brandId];

  const go = useCallback(
    (step, { focusTab = false } = {}) => {
      const next = ids[(index + step + ids.length) % ids.length];
      onSelect(next);
      if (focusTab) {
        // Keep keyboard focus on the matching tab (ARIA tabs pattern).
        requestAnimationFrame(() => {
          rootRef.current?.querySelector(`[data-testid="${selectorTestIdPrefix}-${next}"]`)?.focus();
        });
      }
    },
    [ids, index, onSelect, selectorTestIdPrefix]
  );

  // On narrow screens the logo row scrolls sideways: keep the active logo centred.
  useEffect(() => {
    const row = rootRef.current?.querySelector('.logo-selector-row');
    const tab = rootRef.current?.querySelector(`[data-testid="${selectorTestIdPrefix}-${activeId}"]`);
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    const rowRect = row.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const left = row.scrollLeft + (tabRect.left - rowRect.left) - (row.clientWidth - tabRect.width) / 2;
    row.scrollTo({ left, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [activeId, selectorTestIdPrefix, reducedMotion]);

  // Track whether the showcase is meaningfully on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Left / right arrow keys switch companies while the section is visible.
  useEffect(() => {
    if (!inView) return undefined;
    const onKey = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (isTypingTarget(document.activeElement)) return;
      e.preventDefault();
      const tabFocused = rootRef.current?.contains(document.activeElement) &&
        document.activeElement?.getAttribute('role') === 'tab';
      go(e.key === 'ArrowLeft' ? -1 : 1, { focusTab: tabFocused });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inView, go]);

  const prevLabel = `Previous: ${selectorItems[(index - 1 + ids.length) % ids.length]?.ariaLabel}`;
  const nextLabel = `Next: ${selectorItems[(index + 1) % ids.length]?.ariaLabel}`;

  return (
    <div ref={rootRef} className="premium-showcase space-y-4 sm:space-y-5">
      <div className="premium-showcase-stage relative xl:px-16">
        {/* Side arrows (wide screens) */}
        <div className="hidden xl:flex absolute inset-y-0 left-0 items-center z-[5]">
          <ArrowButton direction="prev" onClick={() => go(-1)} label={prevLabel} />
        </div>
        <div className="hidden xl:flex absolute inset-y-0 right-0 items-center z-[5]">
          <ArrowButton direction="next" onClick={() => go(1)} label={nextLabel} />
        </div>

        <div className="showcase-stack grid">
          {/* Invisible sizers: reserve the tallest panel's height */}
          {ids.map((id) => (
            <div key={`sizer-${id}`} className="showcase-sizer" aria-hidden="true" inert="">
              {renderPanel(id, { sizer: true })}
            </div>
          ))}

          <div className="showcase-live relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeId}
                className="experience-showcase relative w-full h-full"
                variants={showcasePanelVariants(reducedMotion)}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={showcaseTransition(reducedMotion)}
                data-testid={panelTestId}
                role="tabpanel"
                aria-label={activeItem?.ariaLabel}
                drag={touch && !reducedMotion ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                dragDirectionLock
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60 || info.velocity.x < -450) go(1);
                  else if (info.offset.x > 60 || info.velocity.x > 450) go(-1);
                }}
              >
                {brand?.backlight && (
                  <motion.div
                    aria-hidden="true"
                    className="experience-card-backlight"
                    style={{ background: brand.backlight }}
                    variants={showcaseBacklightVariants(reducedMotion)}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={showcaseTransition(reducedMotion)}
                  />
                )}
                {renderPanel(activeId, { sizer: false })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3">
        <ArrowButton direction="prev" onClick={() => go(-1)} label={prevLabel} className="xl:hidden flex-shrink-0" />
        <LogoSelectorRow
          items={selectorItems}
          activeId={activeId}
          onSelect={onSelect}
          reducedMotion={reducedMotion}
          testIdPrefix={selectorTestIdPrefix}
          ariaLabel={selectorAriaLabel}
        />
        <ArrowButton direction="next" onClick={() => go(1)} label={nextLabel} className="xl:hidden flex-shrink-0" />
      </div>

      <div className="showcase-counter flex items-center justify-center gap-3 font-mono text-[11px] text-white/40" aria-live="polite">
        <span className="tabular-nums text-white/70">
          {String(index + 1).padStart(2, '0')} <span className="text-white/30">/ {String(ids.length).padStart(2, '0')}</span>
        </span>
        <span className="hidden sm:inline text-white/20">·</span>
        <span className="hidden sm:inline-flex items-center gap-1.5">
          <kbd className="showcase-kbd">←</kbd>
          <kbd className="showcase-kbd">→</kbd>
          to switch
        </span>
      </div>
    </div>
  );
};

export default PremiumShowcase;
