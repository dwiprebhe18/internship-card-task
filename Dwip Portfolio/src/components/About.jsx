import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import Card from './Card';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  const { personalInfo } = portfolioData;

  return (
    <section id="about" className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="About Me" title="The person behind the code." />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 items-start mt-10"
      >
        
        {/* Column 1: Story Details */}
        <div className="space-y-6 text-left">
          {personalInfo.aboutParagraphs.map((para, index) => {
            // Highlighting key elements inside text
            return (
              <p key={index} className="font-sans text-sm md:text-base text-text-custom/85 leading-relaxed font-light">
                {index === 0 ? (
                  <>
                    I'm <strong className="text-white-custom font-medium">Dwip Rebhe</strong>, a B.Tech Computer Science student at Jhulelal Institute of Technology, Nagpur, building full-stack web applications with a focus on both <strong className="text-teal font-medium">clean frontend experiences and robust backend systems</strong>.
                  </>
                ) : index === 1 ? (
                  <>
                    My journey into development started with curiosity about how things work on the web, and has grown into hands-on industry experience with Elixir Pvt. Ltd., an Azure cloud internship, and multiple projects shipped from scratch. I care about writing code that is both <strong className="text-violet font-medium">readable and performant</strong>.
                  </>
                ) : (
                  <>
                    Beyond technical work, I serve as <strong className="text-white-custom font-medium">Vice President of Encyphrist</strong>, JIT's CSE Technical Forum — leading a team to organise technical and non-technical events for 200+ students. I believe great developers are also great communicators and collaborators.
                  </>
                )}
              </p>
            );
          })}
        </div>

        {/* Column 2: Academics Statistics Highlight */}
        <div className="w-full">
          <Card glowColor="teal" delay={0.15} className="text-left border-teal-soft/20 bg-teal-soft/5">
            <div className="relative">
              {/* Stat number */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-syne text-5xl md:text-6xl font-extrabold text-teal leading-none"
              >
                9.4
              </motion.div>
              <div className="font-mono text-[10px] md:text-xs text-muted-custom uppercase tracking-wider mt-2">
                CGPA — B.Tech CSE
              </div>

              <div className="mt-8 border-t border-border-custom pt-6 space-y-4">
                <div>
                  <h4 className="font-sans text-sm md:text-base font-semibold text-white-custom">
                    {personalInfo.education.institution}
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-muted-custom mt-1">
                    {personalInfo.education.degree}
                  </p>
                </div>

                <div className="flex justify-between items-center bg-bg/50 border border-border-custom rounded-lg p-3">
                  <span className="font-mono text-[10px] uppercase text-muted-custom tracking-wider">Duration</span>
                  <span className="font-sans text-xs font-semibold text-teal">{personalInfo.education.timeline}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

      </motion.div>
    </section>
  );
};

export default About;
export { About };
