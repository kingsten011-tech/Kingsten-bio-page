import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import CompanyLogo from '../CompanyLogo';
import CardGlowBorder from '../motion/CardGlowBorder';
import FocusCard from '../motion/FocusCard';
import { brandGlowStyle } from '../../lib/brandTokens';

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

/**
 * Compact tile: logo, label, title and one headline result.
 * Hover (or tap / keyboard focus) magnifies it in place and reveals the detail,
 * floating over its neighbours so nothing else on the page moves.
 */
const HoverTile = ({ item, open, onToggle, testIdPrefix }) => (
  <div className="project-tile-wrap" data-open={open ? 'true' : undefined}>
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={`${item.title}: ${item.metric}. Show details`}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}
      data-testid={`${testIdPrefix}-${item.id}`}
      className="project-tile group rounded-xl p-4 lg:p-5 border border-white/10 flex flex-col overflow-hidden touch-manipulation cursor-pointer"
      style={brandGlowStyle(item.companyId)}
    >
      <CardGlowBorder brand />
      <div className="relative z-[1] flex flex-col flex-1">
        <div className="flex items-center justify-between gap-3 mb-3">
          <CompanyLogo id={item.companyId} size="sm" />
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[9px] font-bold tracking-wider ${LABEL_STYLES[item.label]}`}
          >
            {item.label}
          </span>
        </div>
        <h3 className="font-display font-black text-[15px] lg:text-base leading-tight tracking-tight text-white">
          {item.title}
        </h3>
        <div className="project-tile-body">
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
        <div className="mt-auto pt-3 font-mono text-[10.5px] text-[#CFEA6B] flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true">→</span>
            <span>{item.metric}</span>
          </span>
          <Plus size={13} aria-hidden="true" className="project-tile-plus flex-shrink-0 text-white/35" />
        </div>
      </div>
    </div>
  </div>
);

const HoverTileGrid = ({ items, testIdPrefix, startIndex = 0 }) => {
  const [openId, setOpenId] = useState(null);
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      {items.map((item, index) => (
        <FocusCard
          key={item.id}
          index={startIndex + (index % 4)}
          className={`project-tile-cell relative ${openId === item.id ? 'is-open' : ''}`}
        >
          <HoverTile
            item={item}
            testIdPrefix={testIdPrefix}
            open={openId === item.id}
            onToggle={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
          />
        </FocusCard>
      ))}
    </div>
  );
};

export default HoverTileGrid;
