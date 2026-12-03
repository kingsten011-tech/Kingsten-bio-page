import React from 'react';

const ShowcaseInsightAside = ({ insight, tags, tagVariant = 'lime' }) => (
  <aside className="flex flex-col">
    <div className="premium-card-inner relative rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 p-4 lg:p-5 flex flex-col">
      <div className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2">
        {insight.title}
      </div>
      <p className="text-[13px] text-white/70 leading-snug">{insight.body}</p>
      {tags?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-dashed border-white/10">
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/45 mb-2">
            Focus Areas
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className={
                  tagVariant === 'lime'
                    ? 'inline-flex items-center px-3 py-1.5 rounded-md bg-[#CFEA6B]/10 border border-[#CFEA6B]/20 font-mono text-[10px] text-[#CFEA6B]'
                    : 'inline-flex items-center px-3 py-1.5 rounded-md bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white/65'
                }
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </aside>
);

export default ShowcaseInsightAside;
