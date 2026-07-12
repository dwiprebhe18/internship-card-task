import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import Card from './Card';
import { portfolioData } from '../data/portfolioData';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGitAlt, FaGithub, FaLaptopCode
} from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiJira, SiJsonwebtokens, SiCplusplus } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';

const iconMap = {
  'HTML': <FaHtml5 className="text-[#E34F26]" />,
  'CSS': <FaCss3Alt className="text-[#1572B6]" />,
  'JavaScript': <FaJs className="text-[#F7DF1E]" />,
  'React.js': <FaReact className="text-[#61DAFB] animate-[spin_30s_linear_infinite]" />,
  'Tailwind CSS': <SiTailwindcss className="text-[#06B6D4]" />,
  'Node.js': <FaNodeJs className="text-[#339933]" />,
  'Python': <FaPython className="text-[#3776AB]" />,
  'MongoDB': <SiMongodb className="text-[#47A248]" />,
  'JWT': <SiJsonwebtokens className="text-[#E10098]" />,
  'Git': <FaGitAlt className="text-[#F05032]" />,
  'GitHub': <FaGithub className="text-white-custom" />,
  'VS Code': <FaLaptopCode className="text-[#007ACC]" />,
  'Jira': <SiJira className="text-[#0052CC]" />,
  'Azure': <VscAzure className="text-[#0089D6]" />,
  'C': <span className="font-mono font-bold text-blue-400 text-[10px] leading-none">C</span>,
  'C++': <SiCplusplus className="text-[#00599C]" />,
};

const categoryProgress = {
  'Languages': 90,
  'Frontend': 88,
  'Backend & DB': 80,
  'Tools & Cloud': 85,
  'Interests': 95,
  'Soft Skills': 92
};

const Skills = () => {
  const { skills } = portfolioData;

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
    <section id="skills" className="py-20 px-6 md:px-16 max-w-5xl mx-auto">
      <SectionTitle label="Skills & Technologies" title="What I work with." />
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 text-left"
      >
        {skills.map((cat, catIdx) => {
          const progress = categoryProgress[cat.category] || 85;
          return (
            <Card 
              key={cat.category} 
              glowColor={catIdx % 2 === 0 ? 'violet' : 'teal'}
              variants={cardVariants}
              className="flex flex-col h-full bg-surface/40"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-syne text-base font-bold text-white-custom tracking-wide">
                  {cat.category}
                </h3>
                <span className="font-mono text-xs text-teal font-semibold">{progress}%</span>
              </div>
              
              {/* Skill category progress bar */}
              <div className="h-1.5 bg-white-custom/10 rounded-full w-full mb-6 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: catIdx * 0.1, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    catIdx % 2 === 0 ? 'bg-violet' : 'bg-teal'
                  }`}
                />
              </div>

              {/* Tags Grid of Skills */}
              <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mt-auto">
                {cat.items.map((skill) => (
                  <motion.li
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="flex items-center gap-1.5 font-mono text-[10px] md:text-xs font-medium px-3 py-1.5 rounded bg-white-custom/[0.03] border border-border-custom text-text-custom/90 hover:bg-white-custom/[0.08] hover:text-white-custom transition-all duration-200 cursor-default"
                  >
                    <span className="text-sm flex-shrink-0">
                      {iconMap[skill] || <FaLaptopCode className="text-violet" />}
                    </span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </Card>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skills;
export { Skills };
