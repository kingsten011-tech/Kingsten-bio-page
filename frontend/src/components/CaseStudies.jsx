import React from 'react';
import HoverTileGrid from './cards/HoverTileGrid';
import { SectionHeading } from './motion/Advanced';

const problems = [
  {
    id: 'search-role',
    label: 'NICHE',
    companyId: 'atlassian',
    title: 'Reviving an aging Search req',
    problem: 'A critical Search role had been open too long, with very few search and relevance engineers in the market.',
    approach: 'Mapped the market for search and distributed-systems engineers and headhunted the strongest fits directly.',
    metric: 'Closed in 2 weeks',
  },
  {
    id: 'ml-security',
    label: 'NEW ROLE',
    companyId: 'atlassian',
    title: 'Closing a net-new ML Security req',
    problem: 'A brand-new role sitting between ML and product security, with no past hires to benchmark against.',
    approach: 'Defined the profile with the team, mapped where that overlap exists, and ran targeted outreach.',
    metric: 'First hire for the role',
  },
  {
    id: 'niche-volume',
    label: 'SCALE',
    companyId: 'atlassian',
    title: 'Beating niche hiring targets',
    problem: 'Many senior ML, Search and Security roles needed filling at once, across P50 to M70 levels.',
    approach: 'Prioritised critical roles with leadership and used PTR and time-to-fill data to steer the work.',
    metric: '170% of Q2 & Q3 targets',
  },
  {
    id: 'lean-loop',
    label: 'PROCESS',
    companyId: 'postman',
    title: 'Fixing a leaky interview funnel',
    problem: 'It took 15 interviews to make one hire, which slowed hiring and wore out interviewers.',
    approach: 'Wrote rubrics and interview guidelines for each engineering level and ran interviewer calibration and training.',
    metric: 'PTR 15:1 → 8:1',
  },
  {
    id: 'acceptance',
    label: 'CLOSING',
    companyId: 'postman',
    title: 'Raising offer acceptance',
    problem: 'Senior engineers were weighing competing offers in a fast-moving market.',
    approach: 'Gave leadership comp and market insights early, and RCAs on acceptance and decline ratios.',
    metric: '>95% accept · >90% join',
  },
  {
    id: 'apac-design',
    label: 'LEADERSHIP',
    companyId: 'thetradedesk',
    title: 'Executive design search in APAC',
    problem: 'Needed a Head of Product Design and a Principal Designer in Singapore and Australia, far from the core team.',
    approach: 'Gave regional hiring managers market insights and the talent picture, and ran each search end to end.',
    metric: "One of APAC's largest UX roles",
  },
  {
    id: 'declines',
    label: 'CLOSING',
    companyId: 'google',
    title: 'Recovering offer declines in India',
    problem: 'Offer declines across India were handled ad hoc, and nobody tracked why they happened.',
    approach: 'Became the single point of contact for every India decline, and joined the talent insights project on decline causes.',
    metric: 'Every India decline handled 360°',
  },
  {
    id: 'oracle-sourcing',
    label: 'SOURCING',
    companyId: 'oracle',
    title: 'Passive sourcing for scarce cloud talent',
    problem: 'OCI, Linux, MySQL and ODA teams needed specialists who rarely answer job posts.',
    approach: 'Advanced Boolean and X-Ray searches (slicing with NOT), team mapping, plus pool and CTC research for HMs.',
    metric: 'Passive pipelines across 6+ orgs',
  },
];

const CaseStudies = () => (
  <section id="case-studies" data-testid="case-studies-section" className="site-section panel-fill bg-[#0E0E0C]">
    <div className="max-w-[1680px] mx-auto px-5 sm:px-6 lg:px-10">
      <SectionHeading
        index="04"
        compact
        label="Problems Solved"
        title={[{ text: 'Problems' }, { text: 'solved.', className: 'text-white/30' }]}
        aside="Hard hiring problems, what I did, and the result. Hover or tap a tile to read more."
      />
      <HoverTileGrid items={problems} testIdPrefix="case-study" rowBase={{ 2: 275, 3: 300, 4: 298 }}
        fill />
    </div>
  </section>
);

export default CaseStudies;
