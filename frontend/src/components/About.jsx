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
    className={`bento-tile premium-card ambient-surface spark-interactive relative overflow-hidden rounded-3xl p-5 lg:p-6 h-full flex flex-col justify-between min-h-[150px] ${
      metric.dark ? 'bg-[#0E0E0C] text-white border border-white/5' : 'bg-white border border-black/5'
    }`}
  >
    <CardGlowBorder dark={metric.dark} />
    <div className="relative z-[4] flex items-center justify-between">
      <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${metric.dark ? 'text-[#CFEA6B]' : 'text-black/40'}`}>
        {metric.where}
      </span>
      <span className={`w-1.5 h-1.5 rounded-full ${metric.dark ? 'bg-[#CFEA6B]' : 'bg-[#7DAF15]'}`} />
    </div>
    <div className="relative z-[4]">
      <div className={`font-display font-black text-[40px] lg:text-[52px] leading-none tracking-tight mb-2 ${metric.dark ? 'text-[#CFEA6B]' : 'text-black'}`}>
        <CountUp value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
      </div>
      <p className={`text-[13px] leading-snug ${metric.dark ? 'text-white/65' : 'text-black/60'}`}>{metric.label}</p>
    </div>
  </div>
);

const About = () => {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="site-section relative bg-[#F1EDE3] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="01"
          label="About"
          title={[
            { text: 'Designing talent strategy that helps teams build' },
            { text: 'faster and smarter.', className: 'text-black/30' },
          ]}
        />

        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3 lg:gap-4">
          {/* Profile photo */}
          <Stagger index={0} className="md:col-span-3 lg:col-span-4 lg:row-span-2">
            <div className="bento-tile premium-card ambient-surface spark-interactive relative bg-white rounded-3xl overflow-hidden h-full flex flex-col border border-black/5 group">
              <CardGlowBorder />
              <div className="relative overflow-hidden flex-1 min-h-[320px]">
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
                <div className="font-display font-black text-xl text-black leading-tight">Kingsten Jones</div>
                <div className="font-mono text-[11px] text-black/50 mt-0.5">Tech Hiring Specialist</div>
                <div className="font-mono text-[11px] text-black/40 mt-1.5 flex items-center gap-1">
                  <MapPin size={10} />
                  Bangalore, India
                </div>
              </div>
            </div>
          </Stagger>

          {/* Intro */}
          <Stagger index={1} className="md:col-span-3 lg:col-span-8">
            <div className="bento-tile premium-card ambient-surface relative overflow-hidden bg-white/70 backdrop-blur-sm rounded-3xl border border-black/5 p-6 lg:p-8 h-full">
              <CardGlowBorder />
              <div className="relative z-[4]">
                <Quote size={22} className="text-[#7DAF15] mb-4" />
                <p className="font-display font-bold text-lg sm:text-xl lg:text-[26px] text-black/85 leading-[1.3] tracking-tight max-w-3xl">
                  Technology Hiring Specialist with 8+ years across global markets. I partner with
                  engineering leadership to recruit high-performing software, ML, and platform teams —{' '}
                  <span className="text-black/40">end-to-end, data-driven, and candidate-first.</span>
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
            <div className="bento-tile relative overflow-hidden rounded-3xl border border-black/5 bg-white/50 backdrop-blur-sm p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/45 lg:w-40 flex-shrink-0">
                Strengths
              </div>
              <div className="flex flex-wrap gap-2">
                {STRENGTHS.map((s) => (
                  <span
                    key={s}
                    className="strength-pill inline-flex items-center px-3.5 py-1.5 rounded-full border border-black/10 bg-white/70 font-mono text-[11px] text-black/70"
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
