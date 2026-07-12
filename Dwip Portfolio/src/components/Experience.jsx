import React from 'react';
import SectionTitle from './SectionTitle';
import Timeline from './Timeline';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="Experience & Leadership" title="Where I've contributed." />
      
      <div className="mt-10">
        <Timeline items={experience} />
      </div>
    </section>
  );
};

export default Experience;
export { Experience };
