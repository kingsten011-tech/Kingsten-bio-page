import React from 'react';
import CompanyLogo from '../CompanyLogo';
import CardGlowBorder from '../motion/CardGlowBorder';
import { brandGlowStyle } from '../../lib/brandTokens';

/** Matches Notable Projects — plain logo on card surface */
const CaseStudyCard = ({ study }) => (
  <div
    data-testid={`case-study-${study.id}`}
    className="premium-card ambient-surface spark-interactive relative overflow-hidden bg-white/[0.03] rounded-2xl site-card-pad border border-white/10 hover:border-white/20 flex flex-col touch-manipulation"
    style={brandGlowStyle(study.brandId)}
  >
    <CardGlowBorder brand />
    <div className="relative z-[1] flex flex-col">
      <div className="card-logo-row">
        <CompanyLogo id={study.brandId} size="sm" />
      </div>

      <p className="font-mono text-[10px] uppercase tracking-wider text-white/45 mb-1.5">
        {study.category}
      </p>
      <h3 className="font-display font-black text-lg lg:text-xl leading-tight tracking-tight text-white mb-3">
        {study.title}
      </h3>

      <ul className="space-y-1.5 mb-4">
        {study.highlights.map((item, i) => (
          <li key={i} className="text-[13px] text-white/75 leading-snug flex gap-2">
            <span className="text-[#CFEA6B] font-mono text-[10px] mt-0.5 flex-shrink-0">·</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-dashed border-white/10">
        {study.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white/65"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default CaseStudyCard;
