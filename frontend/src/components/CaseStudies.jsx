import React from 'react';
import CaseStudyCard from './cards/CaseStudyCard';
import FocusCard from './motion/FocusCard';
import { caseStudies } from '../data/caseStudies';
import { SectionHeading } from './motion/Advanced';

const CaseStudies = () => {
  return (
    <section
      id="case-studies"
      data-testid="case-studies-section"
      className="site-section bg-[#F7F4EA]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-10">
        <SectionHeading
          index="04"
          label="Problems Solved"
          title={[{ text: 'Problems' }, { text: 'solved.', className: 'text-black/30' }]}
          aside="Hard hiring problems, how I approached them, and what changed."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 items-start">
          {caseStudies.map((study, index) => (
            <FocusCard key={study.id} index={index}>
              <CaseStudyCard study={study} />
            </FocusCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
