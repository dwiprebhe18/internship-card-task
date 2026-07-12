import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import Card from './Card';
import { portfolioData } from '../data/portfolioData';

const Achievements = () => {
  const { achievements } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="Achievements" title="Milestones." />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 text-left"
      >
        {achievements.map((ach, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <Card
              key={idx}
              glowColor={isEven ? 'violet' : 'teal'}
              variants={cardVariants}
              className="flex items-start gap-4 p-5 bg-surface/30"
            >
              {/* Animated Icon Circle */}
              <motion.div
                whileHover={{ rotate: 15, scale: 1.15 }}
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0 bg-white-custom/[0.03] border border-border-custom ${
                  isEven ? 'text-violet' : 'text-teal'
                }`}
              >
                {ach.icon}
              </motion.div>
              
              {/* Text Detail */}
              <p className="font-sans text-xs md:text-sm text-text-custom/90 leading-relaxed font-light mt-1.5">
                {ach.text}
              </p>
            </Card>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Achievements;
export { Achievements };
