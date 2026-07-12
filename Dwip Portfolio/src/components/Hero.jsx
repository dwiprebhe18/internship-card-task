import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import Button from './Button';
import profileImg from '../assets/professional.jpeg';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
  const { personalInfo } = portfolioData;
  const [typedText, setTypedText] = useState('');
  
  const roles = [personalInfo.title, "B.Tech CSE Student", "VP @ Encyphrist", "Azure Cloud Intern"];

  useEffect(() => {
    let isMounted = true;
    let wordIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timeoutId = null;

    const tick = () => {
      if (!isMounted) return;
      const currentWord = roles[wordIdx];
      
      if (isDeleting) {
        setTypedText(currentWord.substring(0, charIdx - 1));
        charIdx--;
      } else {
        setTypedText(currentWord.substring(0, charIdx + 1));
        charIdx++;
      }

      let speed = isDeleting ? 40 : 80;

      if (!isDeleting && charIdx === currentWord.length) {
        speed = 2000; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % roles.length;
        speed = 500; // Pause before typing next word
      }

      timeoutId = setTimeout(tick, speed);
    };

    timeoutId = setTimeout(tick, 500);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <header className="relative min-h-screen flex items-center justify-between px-6 md:px-16 pt-28 pb-16 overflow-hidden grid-bg">
      {/* Interactive Glowing Blobs */}
      <motion.div 
        animate={{
          x: [0, 45, -25, 0],
          y: [0, -35, 45, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[-5%] w-[350px] h-[350px] rounded-full bg-violet/10 floating-blob" 
      />
      <motion.div 
        animate={{
          x: [0, -35, 45, 0],
          y: [0, 45, -35, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[15%] right-[-5%] w-[300px] h-[300px] rounded-full bg-teal/5 floating-blob" 
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center z-10">
        
        {/* Left Hand: Introduce Details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col text-left"
        >
          {/* Monospaced Tagline + Typewriter */}
          <motion.div 
            variants={itemVariants}
            className="font-mono text-xs md:text-sm text-teal tracking-[0.2em] uppercase mb-4 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-teal inline-block"></span>
            <span>{typedText}</span>
            <span className="w-1 h-3.5 bg-teal inline-block animate-pulse -ml-1"></span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-syne text-5xl md:text-6xl lg:text-7xl font-extrabold text-white-custom leading-none tracking-tight mb-4"
          >
            Dwip<br />
            <span className="text-gradient">Rebhe.</span>
          </motion.h1>

          {/* Subtext info */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-base md:text-lg font-light text-muted-custom mb-5"
          >
            {personalInfo.subrole}
          </motion.p>

          <motion.p 
            variants={itemVariants}
            className="font-sans text-sm md:text-base text-text-custom/75 leading-relaxed max-w-xl mb-8 font-light"
          >
            Computer Science undergrad at JIT Nagpur with a <strong className="text-teal font-semibold">9.4 CGPA</strong>. Passionate about crafting elegant interfaces, optimizing backend architectures, and solving challenging engineering problems.
          </motion.p>

          {/* Tech Badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-8">
            {["React.js", "Node.js", "JavaScript", "C++", "CGPA 9.4", "Azure Certified"].map((badge, idx) => (
              <motion.span 
                key={idx} 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className={`font-mono text-[10px] md:text-xs font-medium tracking-wider px-3.5 py-1 rounded-full border border-violet-soft/30 bg-violet-soft/20 text-violet cursor-default transition-colors duration-200 ${
                  badge.includes('CGPA') || badge.includes('Azure') 
                    ? 'border-teal/30 bg-teal/10 text-teal' 
                    : ''
                }`}
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Links */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
            <Button variant="primary" href="#projects">
              View Projects
            </Button>
            <Button variant="ghost" href="mailto:rebhedwip6@gmail.com">
              Email Me
            </Button>
            
            {/* Social Channels */}
            <div className="flex gap-4 ml-2 items-center">
              <motion.a 
                href="https://github.com/dwiprebhe18" 
                target="_blank" 
                rel="noreferrer" 
                className="text-muted-custom hover:text-white-custom text-xl transition-colors duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label="GitHub Profile"
              >
                <FaGithub />
              </motion.a>
              <motion.a 
                href="https://www.linkedin.com/in/dwip-rebhe-351b3b354/" 
                target="_blank" 
                rel="noreferrer" 
                className="text-muted-custom hover:text-white-custom text-xl transition-colors duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn />
              </motion.a>
              <motion.a 
                href="mailto:rebhedwip6@gmail.com" 
                className="text-muted-custom hover:text-white-custom text-xl transition-colors duration-300"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Email Address"
              >
                <HiMail size={22} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Hand: Portrait Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex justify-center w-full max-w-[280px] md:max-w-sm lg:max-w-md mx-auto"
        >
          {/* Premium double glow outline wrapper */}
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-violet to-teal shadow-[0_0_40px_-5px_rgba(124,92,252,0.2)] w-full aspect-[3/4] overflow-hidden group">
            {/* Visual gradient filter overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-transparent to-transparent z-10 opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
            
            <img 
              src={profileImg} 
              alt={personalInfo.name} 
              className="w-full h-full object-cover rounded-[12px] z-0 filter grayscale-[10%] group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 group-hover:scale-105" 
            />

            {/* Floating JIT details */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 bg-bg/95 border border-border-custom px-4 py-2 rounded-full backdrop-blur-md whitespace-nowrap shadow-xl">
              <span className="font-mono text-[9px] md:text-xs font-semibold text-teal tracking-wider uppercase">
                {personalInfo.education.degree.split(" ")[0]} · {personalInfo.education.timeline}
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </header>
  );
};

export default Hero;
export { Hero };
