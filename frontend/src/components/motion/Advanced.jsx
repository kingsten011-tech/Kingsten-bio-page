import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { MOTION_EASE } from '../../lib/motionTokens';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

/**
 * Word-by-word masked reveal. Each word slides up from behind a clip edge.
 * `segments` lets one heading mix styles: [{ text, className }].
 */
export const RevealText = ({
  segments,
  text,
  as: Tag = 'span',
  className = '',
  delay = 0,
  stagger = 0.045,
  once = false,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount: 0.4 });
  const parts = segments ?? [{ text, className: '' }];

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {parts.map((seg, i) => (
          <span key={i} className={seg.className}>
            {seg.text}
            {i < parts.length - 1 ? ' ' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  let wordIndex = 0;
  return (
    <Tag ref={ref} className={className}>
      {parts.map((seg, si) => {
        const words = seg.text.split(' ').filter(Boolean);
        return (
          <span key={si} className={seg.className}>
            {words.map((word, wi) => {
              const i = wordIndex;
              wordIndex += 1;
              const trailing = wi < words.length - 1 || si < parts.length - 1;
              return (
                <span
                  key={`${si}-${wi}`}
                  className="reveal-word-mask"
                >
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: '105%', opacity: 0 }}
                    animate={inView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
                    transition={
                      inView
                        ? { duration: 0.8, ease: EASE_OUT_EXPO, delay: delay + i * stagger }
                        : { duration: 0 }
                    }
                  >
                    {word}
                  </motion.span>
                  {trailing ? ' ' : ''}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
};

/** Animated number that counts up the first time it scrolls into view. */
export const CountUp = ({ value, prefix = '', suffix = '', decimals = 0, duration = 1.6 }) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  // Counts up every time it scrolls into view (either direction) and resets when it leaves.
  const inView = useInView(ref, { amount: 0.6 });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return undefined;
    }
    if (!inView) {
      setDisplay(0);
      return undefined;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value, duration, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

/** Pulls its child gently toward the cursor (fine pointers only). */
export const Magnetic = ({ children, strength = 0.28, className = '' }) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(!reducedMotion && window.matchMedia('(pointer: fine)').matches);
  }, [reducedMotion]);

  const onMove = (e) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={enabled ? { x: sx, y: sy } : undefined}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
};

/** Numbered section label with a lime rule that draws in, plus a revealed title. */
export const SectionHeading = ({
  index,
  label,
  title,
  aside,
  dark = false,
  compact = false,
  className = '',
  titleClassName = '',
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.6 });
  const segments = Array.isArray(title) ? title : [{ text: title, className: '' }];

  return (
    <div className={`site-section-header ${className}`}>
      <div ref={ref} className="section-label-row flex items-center gap-3 mb-5">
        <span className={`font-mono text-[11px] tabular-nums text-[#CFEA6B]`}>
          {index}
        </span>
        {reducedMotion ? (
          <span aria-hidden="true" className="block h-px w-12 bg-[#CFEA6B]" />
        ) : (
          <motion.span
            aria-hidden="true"
            className="block h-px w-12 origin-left bg-[#CFEA6B]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: inView ? 1 : 0 }}
            transition={inView ? { duration: 0.9, ease: EASE_OUT_EXPO } : { duration: 0 }}
          />
        )}
        <span className={`font-mono text-[11px] uppercase tracking-[0.18em] text-white/50`}>
          {label}
        </span>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-6">
        <RevealText
          as="h2"
          segments={segments}
          className={`font-display font-black leading-[1.04] tracking-tight max-w-3xl lg:max-w-5xl ${
            compact ? 'section-title-sm text-[1.75rem] sm:text-[30px] lg:text-[40px]' : 'section-title-lg text-[2rem] sm:text-[36px] lg:text-[52px]'
          } text-white ${titleClassName}`}
        />
        {aside ? (
          <p className={`font-mono text-[11px] leading-relaxed max-w-xs text-white/45`}>
            {aside}
          </p>
        ) : null}
      </div>
    </div>
  );
};

/** Thin lime reading-progress bar pinned to the top of the viewport. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 h-[2px] z-[70] origin-left bg-[#CFEA6B]"
      style={{ scaleX }}
    />
  );
};

/** Film-grain texture for depth; purely decorative. */
export const GrainOverlay = () => <div aria-hidden="true" className="grain-overlay" />;

/** Fades + lifts children into view, staggered by index. */
export const Stagger = ({ children, index = 0, className = '' }) => {
  const reducedMotion = usePrefersReducedMotion();
  if (reducedMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.7, ease: MOTION_EASE, delay: index * 0.07 }}
    >
      {children}
    </motion.div>
  );
};

/** Returns the id of the section currently nearest the top of the viewport. */
export const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let current = null;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids]);
  return active;
};
