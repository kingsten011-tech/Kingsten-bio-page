import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, GraduationCap, Maximize2, X } from 'lucide-react';
import { SectionHeading, Stagger } from './motion/Advanced';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PHOTOS = [
  {
    id: 'marina-bay-blue',
    title: 'Marina Bay in blue',
    note: 'Night · Singapore',
    tile: 'sm:col-span-2 lg:col-span-2',
    ratio: 'aspect-[16/9]',
  },
  {
    id: 'blue-hour-traffic',
    title: 'Red light, blue car',
    note: 'Street · Singapore',
    tile: 'sm:row-span-2',
    ratio: 'aspect-[3/4]',
  },
  {
    id: 'skyline-reflections',
    title: 'Skyline reflections',
    note: 'Night · Singapore',
    tile: '',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'under-the-overpass',
    title: 'Under the overpass',
    note: 'Street · Singapore',
    tile: '',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'cbd-long-exposure',
    title: 'Light trails',
    note: 'Long exposure · Singapore',
    tile: '',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'orange-pan',
    title: 'Panning in orange',
    note: 'Motion · Singapore',
    tile: '',
    ratio: 'aspect-[4/3]',
  },
  {
    id: 'marina-bay-red',
    title: 'Marina Bay in red',
    note: 'Night · Singapore',
    tile: 'sm:col-span-2 lg:col-span-2',
    ratio: 'aspect-[16/9]',
  },
];

const src = (id) => `/images/photography/${id}.jpg`;

const PhotoTile = ({ photo, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    data-testid={`photo-${photo.id}`}
    aria-label={`Open photo: ${photo.title}`}
    className={`photo-tile group relative block w-full h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] ${photo.ratio} sm:aspect-auto`}
  >
    <img
      src={src(photo.id)}
      alt={photo.title}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-black/0 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="absolute left-4 right-4 bottom-3.5 flex items-end justify-between gap-3 text-left">
      <div>
        <div className="font-display font-black text-[15px] text-white leading-tight">{photo.title}</div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55 mt-1">{photo.note}</div>
      </div>
      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#CFEA6B] text-black inline-flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 transition-all duration-300">
        <Maximize2 size={14} />
      </span>
    </div>
  </button>
);

const Lightbox = ({ index, onClose, onStep, reducedMotion }) => {
  const photo = PHOTOS[index];
  const rootRef = useRef(null);

  // True full screen where the browser allows it (not iOS Safari); leaving it closes the viewer.
  useEffect(() => {
    const el = rootRef.current;
    if (el?.requestFullscreen && !document.fullscreenElement) {
      el.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    }
    const onChange = () => {
      if (!document.fullscreenElement) onClose();
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [onClose]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); onStep(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); onStep(1); }
    };
    // Capture phase so the Experience showcase's arrow keys don't also fire.
    window.addEventListener('keydown', onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prev;
    };
  }, [onClose, onStep]);

  const navBtn =
    'absolute z-[2] top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/15 bg-black/40 backdrop-blur text-white/80 hover:bg-[#CFEA6B] hover:text-black hover:border-[#CFEA6B] inline-flex items-center justify-center transition-colors';

  return (
    <motion.div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      data-testid="photo-lightbox"
      className="fixed inset-0 z-[90] bg-black overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.25 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        autoFocus
        className="absolute top-4 right-4 z-[2] w-11 h-11 rounded-full bg-black/45 backdrop-blur text-white hover:bg-[#CFEA6B] hover:text-black inline-flex items-center justify-center transition-colors"
      >
        <X size={18} />
      </button>

      <AnimatePresence mode="wait" initial={false}>
        <motion.img
          key={photo.id}
          src={src(photo.id)}
          alt={photo.title}
          decoding="async"
          draggable={false}
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-0 w-full h-full object-contain select-none"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          drag={reducedMotion ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60 || info.velocity.x < -450) onStep(1);
            else if (info.offset.x > 60 || info.velocity.x > 450) onStep(-1);
          }}
        />
      </AnimatePresence>

      <div
        className="absolute inset-x-0 bottom-0 z-[2] pointer-events-none bg-gradient-to-t from-black/70 to-transparent pt-16 pb-5 text-center"
      >
        <div className="font-display font-black text-lg text-white">{photo.title}</div>
        <div className="font-mono text-[11px] text-white/55 mt-1">
          {photo.note} · {String(index + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous photo"
        className={`${navBtn} left-3 sm:left-6`}
        onClick={(e) => { e.stopPropagation(); onStep(-1); }}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        aria-label="Next photo"
        className={`${navBtn} right-3 sm:right-6`}
        onClick={(e) => { e.stopPropagation(); onStep(1); }}
      >
        <ChevronRight size={18} />
      </button>
    </motion.div>
  );
};

const Photography = () => {
  const reducedMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + PHOTOS.length) % PHOTOS.length)),
    []
  );

  const tiles = PHOTOS.map((photo, i) => (
    <Stagger key={photo.id} index={(i % 3) + 1} className={photo.tile}>
      <PhotoTile photo={photo} onOpen={() => setOpen(i)} />
    </Stagger>
  ));

  return (
    <section id="photography" data-testid="photography-section" className="site-section panel-fill bg-[#0a0a09]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="06"
          compact
          label="Street photographer"
          title={[{ text: 'Street photography,' }, { text: 'after dark.', className: 'text-white/30' }]}
          aside="Click any frame to open it full screen. ← → or swipe to browse, Esc to close."
        />

        <div className="panel-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:auto-rows-[220px] lg:auto-rows-auto lg:grid-rows-3 gap-3 lg:min-h-[480px]">
          {/* Intro */}
          <Stagger index={0} className="sm:col-span-2 lg:col-span-1">
            <div className="relative h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:p-[clamp(14px,2vh,24px)] flex flex-col justify-between gap-3 overflow-hidden">
              <div className="w-10 h-10 lg:w-8 lg:h-8 rounded-xl bg-[#CFEA6B]/10 border border-[#CFEA6B]/20 text-[#CFEA6B] inline-flex items-center justify-center">
                <Camera size={18} />
              </div>
              <div>
                <p className="font-display font-bold text-[17px] lg:text-[clamp(14px,1.9vh,18px)] text-white/85 leading-snug tracking-tight">
                  I'm an avid street photographer. I chase light, motion and reflections through
                  the city at night.{' '}
                  <span className="text-white/45">It's the same habit as sourcing: spot what others walk past.</span>
                </p>
              </div>
            </div>
          </Stagger>

          {tiles[0]}
          {tiles[1]}
          {tiles[2]}
          {tiles[3]}
          {tiles[4]}
          {tiles[5]}
          {tiles[6]}

          {/* Education */}
          <Stagger index={3} className="sm:col-span-2 lg:col-span-1">
            <div className="relative h-full rounded-2xl bg-[#CFEA6B] text-black p-5 lg:p-[clamp(14px,2vh,24px)] flex flex-col justify-between gap-3 overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-black/60">Studied it</span>
                <GraduationCap size={18} />
              </div>
              <div>
                <div className="font-display font-black text-[22px] lg:text-[clamp(18px,2.6vh,26px)] leading-[1.05] tracking-tight mb-2">
                  BSc, Design &amp; Visual Communication
                </div>
                <p className="text-[13px] lg:text-[clamp(11.5px,1.5vh,13px)] text-black/70 leading-snug">
                  PSG College of Arts and Science, 2012–2015. I chose the degree because I love photography.
                </p>
              </div>
            </div>
          </Stagger>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open !== null && (
            <Lightbox index={open} onClose={close} onStep={step} reducedMotion={reducedMotion} />
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Photography;
