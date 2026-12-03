import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import CompanyLogo from '../CompanyLogo';
import CardGlowBorder from '../motion/CardGlowBorder';
import { brandGlowStyle } from '../../lib/brandTokens';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const LABEL_STYLES = {
  // Projects
  SHIPPED: 'bg-[#D4F1B5] text-[#3b6308]',
  LAUNCHED: 'bg-[#E0DAFB] text-[#4a3da7]',
  ADOPTED: 'bg-[#CFE9F5] text-[#1f5778]',
  LED: 'bg-[#FFE7B3] text-[#7a5200]',
  // Problems
  NICHE: 'bg-[#E0DAFB] text-[#4a3da7]',
  'NEW ROLE': 'bg-[#D4F1B5] text-[#3b6308]',
  SCALE: 'bg-[#FFE7B3] text-[#7a5200]',
  PROCESS: 'bg-[#CFE9F5] text-[#1f5778]',
  CLOSING: 'bg-[#F8D2E2] text-[#9b2c5e]',
  LEADERSHIP: 'bg-[#FFD9C7] text-[#8a3a12]',
  SOURCING: 'bg-[#D7F0EA] text-[#1d6355]',
};

// Layout tuning
const ROW_BASE = { 2: 165, 3: 176, 4: 180 }; // px per row at rest, by column count
const ACTIVE_ROW = 2; // fr weight of the hovered row
const IDLE_ROW = 0.8; // fr weight of the other rows while one is hovered
const ACTIVE_COL = 2.6; // flex-grow of the hovered tile
const IDLE_COL = 0.8; // flex-grow of its row siblings
const RESHUFFLE_PX = 240; // scroll distance between reshuffles

const rand = (min, max) => +(min + Math.random() * (max - min)).toFixed(2);
const makeSizes = (n) => ({
  w: Array.from({ length: n }, () => rand(0.75, 1.4)),
  h: Array.from({ length: n }, () => rand(0.82, 1.22)),
  stack: Array.from({ length: n }, () => Math.round(rand(100, 138))),
});

const columnsFor = (width) => (width >= 1280 ? 4 : width >= 1024 ? 3 : width >= 640 ? 2 : 1);

const useColumns = () => {
  const [cols, setCols] = useState(() => (typeof window === 'undefined' ? 4 : columnsFor(window.innerWidth)));
  useEffect(() => {
    const onResize = () => setCols(columnsFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return cols;
};

const Tile = ({ item, active, dim, testIdPrefix, onActivate, onToggle }) => {
  const pointerType = useRef('mouse');
  return (
  <div
    role="button"
    tabIndex={0}
    aria-expanded={active}
    aria-label={`${item.title}: ${item.metric}. Show details`}
    data-testid={`${testIdPrefix}-${item.id}`}
    data-active={active ? 'true' : undefined}
    data-dim={dim ? 'true' : undefined}
    onPointerMove={(e) => e.pointerType === 'mouse' && onActivate()}
    onPointerDown={(e) => {
      pointerType.current = e.pointerType;
    }}
    onClick={() => {
      // Mouse users already opened it by hovering; taps toggle.
      if (pointerType.current !== 'mouse') onToggle();
    }}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onToggle();
      }
    }}
    onFocus={(e) => {
      if (e.currentTarget.matches(':focus-visible')) onActivate();
    }}
    className="amoeba-tile group rounded-xl p-4 border border-white/10 flex flex-col overflow-hidden touch-manipulation cursor-pointer"
    style={brandGlowStyle(item.companyId)}
  >
    <CardGlowBorder brand />
    <div className="relative z-[1] flex flex-col flex-1 min-h-0">
      <div className="flex items-center justify-between gap-3 mb-3">
        <CompanyLogo id={item.companyId} size="sm" />
        <span
          className={`amoeba-fade inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[9px] font-bold tracking-wider whitespace-nowrap ${LABEL_STYLES[item.label]}`}
        >
          {item.label}
        </span>
      </div>
      <h3 className="amoeba-title font-display font-black leading-tight tracking-tight text-white">{item.title}</h3>
      <div className="amoeba-body">
        <div className="overflow-hidden">
          {item.problem ? (
            <dl className="pt-2.5 space-y-2">
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40 mb-0.5">Problem</dt>
                <dd className="text-[13px] text-white/75 leading-snug">{item.problem}</dd>
              </div>
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40 mb-0.5">What I did</dt>
                <dd className="text-[13px] text-white/75 leading-snug">{item.approach}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-[13px] text-white/75 leading-snug pt-2">{item.description}</p>
          )}
        </div>
      </div>
      <div className="amoeba-fade mt-auto pt-3 font-mono text-[10.5px] text-[#CFEA6B] flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 min-w-0">
          <span aria-hidden="true">→</span>
          <span className="truncate">{item.metric}</span>
        </span>
        <Plus size={13} aria-hidden="true" className="amoeba-plus flex-shrink-0 text-white/35" />
      </div>
    </div>
  </div>
  );
};

/**
 * "Amoeba" grid: tiles rest at varied sizes that reshuffle as you scroll.
 * The hovered (or tapped / focused) tile swells in width and height while the
 * rest shrink to make room. The grid's total height stays fixed, so nothing
 * else on the page moves. Single-column phones fall back to an accordion.
 */
const HoverTileGrid = ({ items, testIdPrefix }) => {
  const cols = useColumns();
  const reducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(null);
  const [sizes, setSizes] = useState(() => makeSizes(items.length));
  const rootRef = useRef(null);
  const activeRef = useRef(null);
  activeRef.current = activeId;

  const reshuffle = useCallback(() => setSizes(makeSizes(items.length)), [items.length]);

  // New sizes each time the grid scrolls into view, and again every so often while scrolling past.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion) return undefined;
    let inView = false;
    let lastY = window.scrollY;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !inView) {
        reshuffle();
        lastY = window.scrollY;
      }
      inView = entry.isIntersecting;
    });
    io.observe(el);
    const onScroll = () => {
      if (!inView || activeRef.current) return;
      if (Math.abs(window.scrollY - lastY) > RESHUFFLE_PX) {
        lastY = window.scrollY;
        reshuffle();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reshuffle, reducedMotion]);

  const rows = useMemo(() => {
    const out = [];
    for (let i = 0; i < items.length; i += cols) out.push(items.slice(i, i + cols).map((item, j) => ({ item, index: i + j })));
    return out;
  }, [items, cols]);

  const activeRow = activeId ? rows.findIndex((row) => row.some(({ item }) => item.id === activeId)) : -1;

  const tileFor = ({ item }) => (
    <Tile
      item={item}
      active={activeId === item.id}
      dim={activeId !== null && activeId !== item.id}
      testIdPrefix={testIdPrefix}
      onActivate={() => activeRef.current !== item.id && setActiveId(item.id)}
      onToggle={() => setActiveId((cur) => (cur === item.id ? null : item.id))}
    />
  );

  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setActiveId(null);
  };

  if (cols === 1) {
    return (
      <div ref={rootRef} className="amoeba-stack" onBlur={onBlur}>
        {rows.map(([cell]) => (
          <div key={cell.item.id} className="amoeba-cell" style={{ minHeight: sizes.stack[cell.index] }}>
            {tileFor(cell)}
          </div>
        ))}
      </div>
    );
  }

  const rowWeights = rows.map((_, r) =>
    activeRow === -1 ? sizes.h[r] : r === activeRow ? ACTIVE_ROW : IDLE_ROW
  );

  return (
    <div
      ref={rootRef}
      className="amoeba-grid"
      style={{
        gridTemplateRows: rowWeights.map((w) => `${w}fr`).join(' '),
        height: rows.length * ROW_BASE[cols],
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setActiveId(null)}
      onBlur={onBlur}
    >
      {rows.map((row, r) => (
        <div key={r} className="amoeba-row">
          {row.map((cell) => {
            const grow =
              r !== activeRow ? sizes.w[cell.index] : cell.item.id === activeId ? ACTIVE_COL : IDLE_COL;
            return (
              <div key={cell.item.id} className="amoeba-cell" style={{ flexGrow: grow }}>
                {tileFor(cell)}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default HoverTileGrid;
