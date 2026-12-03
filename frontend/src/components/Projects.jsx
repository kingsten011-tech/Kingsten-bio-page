import React from 'react';
import CompanyLogo from './CompanyLogo';
import CardGlowBorder from './motion/CardGlowBorder';
import FocusCard from './motion/FocusCard';
import { brandGlowStyle } from '../lib/brandTokens';
import { SectionHeading } from './motion/Advanced';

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

const STATUS_STYLES = {
  SHIPPED: 'bg-[#D4F1B5] text-[#3b6308]',
  LAUNCHED: 'bg-[#E0DAFB] text-[#4a3da7]',
  ADOPTED: 'bg-[#CFE9F5] text-[#1f5778]',
  OWNED: 'bg-[#F8D2E2] text-[#9b2c5e]',
  LED: 'bg-[#FFE7B3] text-[#7a5200]',
};

const ProjectCard = ({ project }) => (
  <div
    data-testid={`project-${project.id}`}
    className="premium-card ambient-surface spark-interactive group h-full bg-white/[0.03] rounded-xl p-4 lg:p-5 border border-white/10 hover:border-white/20 flex flex-col relative overflow-hidden touch-manipulation"
    style={brandGlowStyle(project.companyId)}
  >
    <CardGlowBorder brand />
    <div className="relative z-[1] flex flex-col h-full">
      <div className="flex items-center justify-between gap-3 mb-3">
        <CompanyLogo id={project.companyId} size="sm" />
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full font-mono text-[9px] font-bold tracking-wider ${STATUS_STYLES[project.status]}`}
        >
          {project.status}
        </span>
      </div>
      <h3 className="font-display font-black text-[15px] lg:text-base leading-tight tracking-tight text-white mb-1.5">
        {project.title}
      </h3>
      <p className="text-[12.5px] text-white/60 leading-snug mb-4">{project.description}</p>
      <div className="mt-auto pt-3 border-t border-white/[0.07] font-mono text-[10.5px] text-[#CFEA6B] flex items-center gap-1.5">
        <span aria-hidden="true">→</span>
        <span>{project.metric}</span>
      </div>
    </div>
  </div>
);

const projects = [
  // Postman
  {
    id: 'postbot',
    status: 'SHIPPED',
    companyId: 'postman',
    title: 'Postbot AI founding team',
    description: 'Built the founding engineering team with co-founder Abhijit Kane, including Postman\'s first AI Applied Engineer.',
    metric: '$2M+ projected ARR',
  },
  {
    id: 'performance',
    status: 'LAUNCHED',
    companyId: 'postman',
    title: 'Performance Testing founding team',
    description: 'Recruited the founding org for Postman\'s Performance Testing product, built for its GA launch.',
    metric: '30+ hires · TAT < 40 days',
  },
  {
    id: 'lean-loop',
    status: 'ADOPTED',
    companyId: 'postman',
    title: 'Leaner interview loop',
    description: 'Interview rubrics per engineering level plus interviewer calibration to raise talent density.',
    metric: 'PTR 15:1 → 8:1',
  },
  // The Trade Desk
  {
    id: 'blr-build',
    status: 'LED',
    companyId: 'thetradedesk',
    title: 'Bangalore team from zero',
    description: 'Built the first India tech team with the Director of Eng APAC, from SE1 to Principal and the first intern.',
    metric: '~70% source → offer',
  },
  {
    id: 'apac-design',
    status: 'SHIPPED',
    companyId: 'thetradedesk',
    title: 'APAC design leadership',
    description: 'Hired a Head of Product Design and Principal Designer across Singapore and Australia.',
    metric: 'One of APAC\'s largest UX roles',
  },
  {
    id: 'apac',
    status: 'ADOPTED',
    companyId: 'thetradedesk',
    title: 'APAC hiring playbook',
    description: 'Unified hiring process, candidate prep docs, interviewer calibration and onboarding flow.',
    metric: 'Used across SG · AU · IN',
  },
  {
    id: 'rpo-team',
    status: 'LED',
    companyId: 'thetradedesk',
    title: 'RPO pod & DEI pipeline',
    description: 'Led and upskilled a 4-person sourcing team, plus comp benchmarks for leadership.',
    metric: '35–45% diverse pipeline',
  },
  // Google
  {
    id: 'declines',
    status: 'OWNED',
    companyId: 'google',
    title: 'India declines desk',
    description: 'Single point of contact for every declined offer in India, handled 360° end to end.',
    metric: 'Delivery Superstar · Q1 2022',
  },
  {
    id: 'insights',
    status: 'SHIPPED',
    companyId: 'google',
    title: 'Talent insights: declines',
    description: 'Analysed why and where candidates drop off to improve funnel quality.',
    metric: 'Decline RCA for leadership',
  },
  {
    id: 'sourcing-jams',
    status: 'LED',
    companyId: 'google',
    title: 'Sourcing jams & onboarding',
    description: 'Ran sourcing jams and buddied new sourcers to ramp them faster.',
    metric: '50+ SWE closes · promoted in 1 yr',
  },
  // Thoughtworks
  {
    id: 'social-sourcing',
    status: 'ADOPTED',
    companyId: 'thoughtworks',
    title: 'Social sourcing training',
    description: 'Built training modules for sourcing on social platforms, plus data-driven closing for niche roles.',
    metric: 'Team-wide playbook',
  },
  // Oracle
  {
    id: 'oracle-research',
    status: 'SHIPPED',
    companyId: 'oracle',
    title: 'OCI & Linux talent mapping',
    description: 'Boolean and X-Ray mapping for OCI, Linux, MySQL and ODA, with pool and CTC research for HMs.',
    metric: 'Market insights for hiring managers',
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="site-section bg-[#0E0E0C]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="03"
          label="Notable Projects"
          title={[{ text: 'Built, not just' }, { text: 'billed.', className: 'text-white/30' }]}
          aside="Founding teams, tooling and process work across Atlassian, Postman, The Trade Desk, Google, Thoughtworks and Oracle."
        />

        <FocusCard index={0}>
          <FeatureProject />
        </FocusCard>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {projects.map((p, index) => (
            <FocusCard key={p.id} index={(index % 4) + 1} className="h-full">
              <ProjectCard project={p} />
            </FocusCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
