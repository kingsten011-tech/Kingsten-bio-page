import React from 'react';
import CompanyLogo from './CompanyLogo';
import CardGlowBorder from './motion/CardGlowBorder';
import FocusCard from './motion/FocusCard';
import { brandGlowStyle } from '../lib/brandTokens';
import { SectionHeading } from './motion/Advanced';
import HoverTileGrid from './cards/HoverTileGrid';

const IN_PROGRESS = [
  {
    id: 'recruiter-canvas',
    tag: 'BUILDING',
    title: 'Recruiter Canvas',
    body:
      'A unified recruiting app joining ATS, scheduling and reporting, so recruiters spend less time on manual work and get clearer pipeline visibility.',
    chips: ['Pipeline visibility', 'Faster hiring', 'Recruiter productivity'],
  },
  {
    id: 'data-platform',
    tag: 'SUPER NICHE',
    title: 'Data Platform Principal Search',
    body:
      'Hiring Senior and Principal engineers to build and architect a unified, real-time analytics platform from scratch: petabyte-scale distributed ingestion (Flink) and real-time MPP/OLAP query engines (StarRocks / Trino), from ground zero.',
    chips: ['Senior / Principal', 'Flink', 'StarRocks · Trino', 'Petabyte scale'],
  },
  {
    id: 'fde',
    tag: 'NEW TEAM',
    title: 'Forward Deployed Engineer Hiring',
    body:
      'Hiring Principal Forward Deployed Engineers at Atlassian who will be at the forefront of applied AI, working directly with customers and cross-functional teams to deliver AI-powered solutions. A new team being hired and scaled.',
    chips: ['Principal FDE', 'Applied AI', 'Customer-facing'],
  },
];

const InProgressCard = ({ item }) => (
  <div
    data-testid={`in-progress-${item.id}`}
    className="premium-card-dark ambient-surface-dark spark-interactive h-full bg-gradient-to-br from-[#1a1c12] via-[#141412] to-[#121210] border border-[#CFEA6B]/20 text-white rounded-2xl p-5 lg:p-6 relative overflow-hidden flex flex-col"
    style={brandGlowStyle('atlassian')}
  >
    <CardGlowBorder dark brand />
    <div className="relative z-[1] flex flex-col flex-1">
      <div className="flex items-center justify-between gap-3 mb-4">
        <CompanyLogo id="atlassian" size="sm" />
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFD56B] text-black font-mono text-[9.5px] font-bold tracking-wider">
          <span className="in-progress-dot w-1.5 h-1.5 rounded-full bg-black" />
          {item.tag}
        </span>
      </div>
      <h3 className="font-display font-black text-xl lg:text-[24px] mb-2 tracking-tight leading-tight">{item.title}</h3>
      <p className="text-[13px] text-white/70 leading-relaxed mb-4">{item.body}</p>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {item.chips.map((c) => (
          <span
            key={c}
            className="inline-flex items-center px-2.5 py-1 rounded-md border border-[#CFEA6B]/30 bg-[#CFEA6B]/5 font-mono text-[10px] text-[#CFEA6B]"
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const SubLabel = ({ children, live = false }) => (
  <div className="flex items-center gap-2.5 mb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/50">
    <span className={`w-1.5 h-1.5 rounded-full ${live ? 'in-progress-dot bg-[#FFD56B]' : 'bg-[#CFEA6B]'}`} />
    {children}
  </div>
);

const projects = [
  {
    id: 'postbot',
    label: 'SHIPPED',
    companyId: 'postman',
    title: 'Founding hires for Postbot AI',
    description:
      'Shaped the roles, interview process and engineering bar with co-founder Abhijit Kane, and hired Postman\'s first AI Applied Engineer.',
    metric: '$2M+ projected ARR',
  },
  {
    id: 'performance',
    label: 'LAUNCHED',
    companyId: 'postman',
    title: 'Staffing the Performance Testing launch',
    description:
      'Studied competing products to find engineers who had already built testing and developer-infra tools, then hired the founding org for GA.',
    metric: '30+ hires · TAT < 40 days',
  },
  {
    id: 'knowledge-base',
    label: 'ADOPTED',
    companyId: 'postman',
    title: 'Talent intelligence hub for leaders',
    description:
      'Built repos on talent, market, compensation and product-company complexity so leadership could spot the best people faster.',
    metric: 'Used by the leadership team',
  },
  {
    id: 'blr-build',
    label: 'LED',
    companyId: 'thetradedesk',
    title: 'Hiring the India eng team from zero',
    description:
      'Built the first India tech team with the Director of Eng APAC, from interns to Principal engineers, and shaped the employer story to attract them.',
    metric: '~70% source → offer',
  },
  {
    id: 'apac',
    label: 'ADOPTED',
    companyId: 'thetradedesk',
    title: 'One hiring process across APAC',
    description:
      'Unified hiring process, candidate prep docs, interviewer calibration, onboarding flow and comp benchmarks for leadership.',
    metric: 'Used across SG · AU · IN',
  },
  {
    id: 'rpo-team',
    label: 'LED',
    companyId: 'thetradedesk',
    title: 'Leading an RPO sourcing pod',
    description: 'Led and upskilled a 4-person sourcing team for more submissions and offers, with diversity built into sourcing.',
    metric: '35–45% diverse pipeline',
  },
  {
    id: 'sourcing-jams',
    label: 'LED',
    companyId: 'google',
    title: 'Sourcing jams & sourcer enablement',
    description: 'Ran sourcing jams to build pipeline together and buddied new sourcers to ramp them faster as onboarding champ.',
    metric: '50+ SWE closes · promoted in 1 yr',
  },
  {
    id: 'social-sourcing',
    label: 'ADOPTED',
    companyId: 'thoughtworks',
    title: 'Social sourcing curriculum',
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
        aside="What I'm building now, plus teams, tools and playbooks already shipped. Hover or tap a tile to magnify it."
      />

      <SubLabel live>Live searches &amp; builds · Atlassian</SubLabel>
      <div className="grid md:grid-cols-3 gap-3 mb-8 lg:mb-10" data-testid="featured-project">
        {IN_PROGRESS.map((item, i) => (
          <FocusCard key={item.id} index={i} className="h-full">
            <InProgressCard item={item} />
          </FocusCard>
        ))}
      </div>

      <SubLabel>Delivered hiring programs</SubLabel>
      <HoverTileGrid items={projects} testIdPrefix="project" />
    </div>
  </section>
);

export default Projects;
