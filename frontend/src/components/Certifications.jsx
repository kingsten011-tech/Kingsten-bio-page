import React from 'react';
import { GraduationCap, Award } from 'lucide-react';
import CardGlowBorder from './motion/CardGlowBorder';
import { SectionHeading } from './motion/Advanced';

const education = [
  {
    institution: 'GRD School of Commerce & International Business',
    degree: 'MBA — HR (with Marketing & Finance)',
    period: '2016 — 2018',
  },
  {
    institution: 'PSG College of Arts and Science',
    degree: 'B.Sc. Design & Visual Communications',
    period: '2012 — 2015',
    note: 'Pursued for the love of photography.',
  },
];

const certifications = [
  { title: 'Effective Sourcing Strategies', provider: 'SocialTalent', id: '125822' },
  { title: 'Strategic Sourcing Models', provider: 'SocialTalent', id: '119079' },
  { title: 'Expert Sourcing', provider: 'SocialTalent', id: '245332' },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      data-testid="certifications-section"
      className="site-section bg-[#0E0E0C]"
    >
      <div className="max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {/* Education */}
          <div>
            <SectionHeading
              compact
              index="07"
              label="Education"
              title={[{ text: 'Roots in business' }, { text: '& design.', className: 'text-white/30' }]}
            />
            <div className="space-y-3">
              {education.map((edu, i) => (
                <div
                  key={i}
                  data-testid={`education-${i}`}
                  className="premium-card ambient-surface spark-interactive relative overflow-hidden bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex items-start gap-3.5"
                >
                  <CardGlowBorder />
                  <div className="w-10 h-10 rounded-xl bg-[#CFEA6B]/10 border border-[#CFEA6B]/20 flex items-center justify-center flex-shrink-0 relative z-[1]">
                    <GraduationCap size={18} className="text-[#CFEA6B]" />
                  </div>
                  <div className="flex-1 relative z-[1]">
                    <h3 className="font-display font-bold text-base text-white leading-tight mb-1">
                      {edu.institution}
                    </h3>
                    <p className="text-[13px] text-white/70 mb-1.5">{edu.degree}</p>
                    <div className="font-mono text-[11px] text-white/45">{edu.period}</div>
                    {edu.note && (
                      <p className="text-[11px] italic text-white/45 mt-2.5">{edu.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <SectionHeading
              compact
              index="08"
              label="Certifications"
              title={[{ text: 'Always' }, { text: 'sharpening.', className: 'text-white/30' }]}
            />
            <div className="space-y-3">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  data-testid={`certification-${i}`}
                  className="premium-card ambient-surface spark-interactive relative overflow-hidden bg-white/[0.03] border border-white/10 rounded-2xl p-5 flex items-center gap-3.5"
                >
                  <CardGlowBorder />
                  <div className="w-10 h-10 rounded-xl bg-[#CFEA6B]/10 border border-[#CFEA6B]/20 flex items-center justify-center flex-shrink-0 relative z-[1]">
                    <Award size={18} className="text-[#CFEA6B]" />
                  </div>
                  <div className="flex-1 min-w-0 relative z-[1]">
                    <h3 className="font-display font-bold text-sm text-white leading-tight">
                      {cert.title}
                    </h3>
                    <div className="font-mono text-[11px] text-white/50 mt-1">{cert.provider}</div>
                  </div>
                  <div className="relative z-[1] inline-flex items-center px-2.5 py-1.5 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[10px] text-white/55">
                    ID: {cert.id}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
