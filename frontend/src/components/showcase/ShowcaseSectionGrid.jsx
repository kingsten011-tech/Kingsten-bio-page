import React from 'react';

export const ShowcaseBulletList = ({ items }) => (
  <ul className="space-y-1.5">
    {items.map((item, i) => (
      <li key={i} className="text-[13px] text-white/75 leading-relaxed flex gap-2">
        <span className="text-[#CFEA6B] font-mono text-[10px] mt-1 flex-shrink-0">·</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const ShowcaseSectionBlock = ({ title, items }) => (
  <div className="premium-card-inner relative rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 lg:p-4">
    <h4 className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2">{title}</h4>
    <ul className="space-y-1.5">
      {items.map((item, i) => (
        <li key={i} className="text-[13px] text-white/75 leading-relaxed flex gap-2">
          <span className="text-[#CFEA6B] font-mono text-[10px] mt-1 flex-shrink-0">·</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);
