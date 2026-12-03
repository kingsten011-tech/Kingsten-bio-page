import React from 'react';
import CompanyLogo from './CompanyLogo';
import CardGlowBorder from './motion/CardGlowBorder';
import FocusCard from './motion/FocusCard';
import { brandGlowStyle } from '../lib/brandTokens';
import { SectionHeading } from './motion/Advanced';
import HoverTileGrid from './cards/HoverTileGrid';

const FeatureProject = () => (
  <div
    data-testid="featured-project"
    className="premium-card-dark ambient-surface-dark spark-interactive bg-gradient-to-br from-[#1a1c12] via-[#141412] to-[#121210] border border-[#CFEA6B]/20 text-white rounded-2xl p-5 lg:p-6 lg:px-8 mb-3 relative overflow-hidden"
    style={brandGlowStyle('atlassian')}
  >
    <CardGlowBorder dark brand />
    <div className="relative z-[1] max-w-3xl">
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FFD56B] text-black font-mono text-[10px] font-bold tracking-wider">
          IN PROGRESS
        </span>
        <CompanyLogo id="atlassian" size="sm" />
      </div>
      <h3 className="font-display font-black text-xl lg:text-[28px] mb-2 tracking-tight leading-tight">
        Recruiter Canvas
      </h3>
      <p className="text-sm text-white/70 leading-relaxed mb-4 max-w-2xl">
        A unified recruiting app joining ATS, scheduling and reporting, so recruiters spend less time on
        manual work and get clearer pipeline visibility.
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {['Pipeline visibility', 'Faster hiring', 'Recruiter productivity'].map((p, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-[#CFEA6B]/30 bg-[#CFEA6B]/5 font-mono text-[10px] text-[#CFEA6B]"
          >
            → {p}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {['#ats-integration', '#scheduling', '#analytics'].map((tag, i) => (
          <span key={i} className="font-mono text-[11px] text-white/40">{tag}</span>
        ))}
      </div>
    </div>
  </div>
);

const projects = [
  {
    id: 'postbot',
    label: 'SHIPPED',
    companyId: 'postman',
    title: 'Postbot AI founding team',
    description:
      'Shaped the roles, interview process and engineering bar with co-founder Abhijit Kane, and hired Postman\'s first AI Applied Engineer.',
    metric: '$2M+ projected ARR',
  },
  {
    id: 'performance',
    label: 'LAUNCHED',
    companyId: 'postman',
    title: 'Performance Testing founding team',
    description:
      'Studied competing products to find engineers who had already built testing and developer-infra tools, then hired the founding org for GA.',
    metric: '30+ hires · TAT < 40 days',
  },
  {
    id: 'knowledge-base',
    label: 'ADOPTED',
    companyId: 'postman',
    title: 'Talent knowledge base',
    description:
      'Built repos on talent, market, compensation and product-company complexity so leadership could spot the best people faster.',
    metric: 'Used by the leadership team',
  },
  {
    id: 'blr-build',
    label: 'LED',
    companyId: 'thetradedesk',
    title: 'Bangalore hub from zero',
    description:
      'Built the first India tech team with the Director of Eng APAC, from interns to Principal engineers, and shaped the employer story to attract them.',
    metric: '~70% source → offer',
  },
  {
    id: 'apac',
    label: 'ADOPTED',
    companyId: 'thetradedesk',
    title: 'APAC hiring playbook',
    description:
      'Unified hiring process, candidate prep docs, interviewer calibration, onboarding flow and comp benchmarks for leadership.',
    metric: 'Used across SG · AU · IN',
  },
  {
    id: 'rpo-team',
    label: 'LED',
    companyId: 'thetradedesk',
    title: 'RPO pod & DEI pipeline',
    description: 'Led and upskilled a 4-person sourcing team for more submissions and offers, with diversity built into sourcing.',
    metric: '35–45% diverse pipeline',
  },
  {
    id: 'sourcing-jams',
    label: 'LED',
    companyId: 'google',
    title: 'Sourcing jams & onboarding',
    description: 'Ran sourcing jams to build pipeline together and buddied new sourcers to ramp them faster as onboarding champ.',
    metric: '50+ SWE closes · promoted in 1 yr',
  },
  {
    id: 'social-sourcing',
    label: 'ADOPTED',
    companyId: 'thoughtworks',
    title: 'Social sourcing training',
    description: 'Built training modules for sourcing on social platforms, plus data-driven approaches to close niche roles.',
    metric: 'Team-wide playbook',
  },
];

const Projects = () => (
  <section id="projects" data-testid="projects-section" className="site-section bg-[#0E0E0C]">
    <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10">
      <SectionHeading
        index="03"
        label="Notable Projects"
        title={[{ text: 'Built, not just' }, { text: 'billed.', className: 'text-white/30' }]}
        aside="Teams, tools and playbooks I built. Hover or tap a tile to read more."
      />

      <FocusCard index={0}>
        <FeatureProject />
      </FocusCard>

      <HoverTileGrid items={projects} testIdPrefix="project" startIndex={1} />
    </div>
  </section>
);

export default Projects;
