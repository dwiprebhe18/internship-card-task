import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import SectionTitle from './SectionTitle';
import Card from './Card';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  const { projects } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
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
    <section id="projects" className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="Projects" title="Things I've built." />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 text-left"
      >
        {projects.map((proj, idx) => {
          return (
            <Card
              key={proj.id}
              glowColor={idx === 1 ? 'teal' : 'violet'}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.025 }}
              className="flex flex-col h-full bg-surface/30 justify-between"
            >
              <div>
                {/* Project ID Tag */}
                <div className="font-mono text-[10px] md:text-xs text-violet font-semibold tracking-wider mb-2.5">
                  {proj.id}
                </div>

                {/* Project Header */}
                <h3 className="font-syne text-lg md:text-xl font-bold text-white-custom mb-3 group-hover:text-teal transition-colors duration-300">
                  {proj.title}
                </h3>

                {/* Description Text */}
                <p className="font-sans text-xs md:text-sm text-text-custom/75 leading-relaxed font-light mb-6">
                  {proj.description}
                </p>
              </div>

              <div>
                {/* Technologies Stack Badges */}
                <motion.div 
                  className="flex flex-wrap gap-1.5 mb-6"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.05,
                        delayChildren: 0.2
                      }
                    }
                  }}
                >
                  {proj.stack.map((tech) => (
                    <motion.span
                      key={tech}
                      variants={{
                        hidden: { opacity: 0, y: 8, scale: 0.9 },
                        visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 120 } }
                      }}
                      whileHover={{ y: -2, scale: 1.05, borderColor: 'rgba(45, 218, 176, 0.4)', color: '#FFFFFF' }}
                      className="font-mono text-[9px] md:text-[10px] px-2.5 py-0.5 rounded bg-white-custom/[0.04] border border-border-custom text-muted-custom transition-colors duration-200 cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                {/* Source Links Footer */}
                <div className="flex justify-between items-center border-t border-border-custom pt-4 mt-auto">
                  <motion.a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] md:text-xs text-teal font-semibold hover:text-white-custom transition-colors duration-300"
                    whileHover={{ x: 2 }}
                  >
                    <FaGithub />
                    GitHub Source
                  </motion.a>
                  {proj.liveUrl && proj.liveUrl !== '#' && (
                    <motion.a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] md:text-xs text-muted-custom hover:text-white-custom transition-colors duration-300"
                      whileHover={{ x: 2 }}
                    >
                      <FaExternalLinkAlt size={10} />
                      Live Demo
                    </motion.a>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Projects;
export { Projects };
