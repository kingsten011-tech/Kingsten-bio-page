import React from 'react';
import { MapPin, Quote } from 'lucide-react';
import CardGlowBorder from './motion/CardGlowBorder';
import { CountUp, SectionHeading, Stagger } from './motion/Advanced';

const METRICS = [
  {
    value: 170,
    suffix: '%',
    label: 'of hiring targets in Q2 & Q3',
    where: 'Atlassian',
  },
  {
    value: 95,
    prefix: '>',
    suffix: '%',
    label: 'offer-to-acceptance ratio',
    where: 'Postman',
  },
  {
    value: 2,
    prefix: '$',
    suffix: 'M+',
    label: 'projected ARR — Postbot AI founding team',
    where: 'Postman',
    dark: true,
  },
  {
    value: 1,
    suffix: ' yr',
    label: 'Recruiter I → Recruiter II promotion',
    where: 'Google',
  },
];

const STRENGTHS = [
  'Executive Sourcing',
  'Engineering Leadership Hiring',
  'Stakeholder Partnership',
  'Talent Strategy',
  'Market Intelligence',
  'Interviewer Calibration',
  'Interviewer Analysis',
  'Training & Mentoring',
  'Data Driven Hiring',
];

const MetricTile = ({ metric }) => (
  <div
    className={`bento-tile premium-card ambient-surface spark-interactive relative overflow-hidden rounded-3xl p-5 lg:p-[clamp(14px,2.2vh,24px)] h-full flex flex-col justify-between min-h-[150px] lg:min-h-[clamp(118px,17vh,150px)] ${
      metric.dark ? 'bg-[#CFEA6B] text-black border border-[#CFEA6B]' : 'bg-white/[0.03] border border-white/10'
    }`}
  >
    <CardGlowBorder dark />
    <div className="relative z-[4] flex items-center justify-between">
      <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${metric.dark ? 'text-black/60' : 'text-white/45'}`}>
        {metric.where}
      </span>
      <span className={`w-1.5 h-1.5 rounded-full ${metric.dark ? 'bg-black' : 'bg-[#CFEA6B]'}`} />
    </div>
    <div className="relative z-[4]">
      <div className={`font-display font-black text-[40px] lg:text-[clamp(34px,5.6vh,52px)] leading-none tracking-tight mb-2 ${metric.dark ? 'text-black' : 'text-white'}`}>
        <CountUp value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
      </div>
      <p className={`text-[13px] leading-snug ${metric.dark ? 'text-black/70' : 'text-white/60'}`}>{metric.label}</p>
    </div>
  </div>
);

const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="site-section relative bg-[#0a0a09] overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="01"
          label="About"
          title={[
            { text: 'Designing talent strategy that helps teams build' },
            { text: 'faster and smarter.', className: 'text-white/30' },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3 lg:gap-4">
          {/* Profile photo */}
          <Stagger index={0} className="md:col-span-3 lg:col-span-4 lg:row-span-2">
            <div className="bento-tile premium-card ambient-surface spark-interactive relative bg-white/[0.03] rounded-3xl overflow-hidden h-full flex flex-col border border-white/10 group">
              <CardGlowBorder />
              <div className="relative overflow-hidden flex-1 min-h-[320px] lg:min-h-[200px]">
                <img
                  src="/images/profile.jpg"
                  alt="Kingsten Jones"
                  data-testid="profile-photo"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
                <div className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 bg-[#E8F5C0]/95 backdrop-blur px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7DAF15]"></span>
                  <span className="font-mono text-[10px] text-[#5a7e10] uppercase tracking-wider">Open</span>
                </div>
              </div>
              <div className="relative z-[4] p-5">
                <div className="font-display font-black text-xl text-white leading-tight">Kingsten Jones</div>
                <div className="font-mono text-[11px] text-white/50 mt-0.5">Tech Hiring Specialist</div>
                <div className="font-mono text-[11px] text-white/45 mt-1.5 flex items-center gap-1">
                  <MapPin size={10} />
                  Bangalore, India
                </div>
              </div>
            </div>
          </Stagger>

          {/* Intro */}
          <Stagger index={1} className="md:col-span-3 lg:col-span-8">
            <div className="bento-tile premium-card ambient-surface relative overflow-hidden bg-white/[0.04] backdrop-blur-sm rounded-3xl border border-white/10 p-6 lg:p-[clamp(20px,3vh,32px)] h-full">
              <CardGlowBorder />
              <div className="relative z-[4]">
                <Quote size={22} className="text-[#CFEA6B] mb-4 lg:mb-[clamp(8px,1.5vh,16px)]" />
                <p className="font-display font-bold text-lg sm:text-xl lg:text-[clamp(19px,2.9vh,26px)] text-white/85 leading-[1.3] tracking-tight max-w-3xl">
                  Technology Hiring Specialist with 8+ years across global markets. I partner with
                  engineering leadership to recruit high-performing software, ML, and platform teams —{' '}
                  <span className="text-white/45">end-to-end, data-driven, and candidate-first.</span>
                </p>
              </div>
            </div>
          </Stagger>

          {/* Metrics */}
          {METRICS.map((metric, i) => (
            <Stagger key={metric.label} index={i + 2} className="md:col-span-3 lg:col-span-2">
              <MetricTile metric={metric} />
            </Stagger>
          ))}

          {/* Strengths */}
          <Stagger index={6} className="md:col-span-6 lg:col-span-12">
            <div className="bento-tile relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5 lg:px-6 lg:py-[clamp(12px,2vh,24px)] flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45 lg:w-40 flex-shrink-0">
                Strengths
              </div>
              <div className="flex flex-wrap gap-2">
                {STRENGTHS.map((s) => (
                  <span
                    key={s}
                    className="strength-pill inline-flex items-center px-3.5 py-1.5 lg:px-3 lg:py-1 rounded-full border border-white/10 bg-white/[0.04] font-mono text-[11px] text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Stagger>
        </div>
      </div>
    </section>
  );
};

export default About;
