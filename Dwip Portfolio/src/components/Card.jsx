import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', glowColor = 'violet', delay = 0, variants, ...props }) => {
  const glowClasses = {
    violet: 'hover:border-violet/40 hover:shadow-[0_10px_30px_-10px_rgba(124,92,252,0.18)]',
    teal: 'hover:border-teal/40 hover:shadow-[0_10px_30px_-10px_rgba(45,218,176,0.18)]',
    none: '',
  };

  const topBorderGradients = {
    violet: 'via-violet/50',
    teal: 'via-teal/50',
    none: 'via-border-custom',
  };

  return (
    <motion.div
      variants={variants}
      initial={variants ? undefined : { opacity: 0, y: 25 }}
      whileInView={variants ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={variants ? undefined : { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-card p-6 rounded-xl relative overflow-hidden group border border-border-custom ${glowClasses[glowColor]} ${className}`}
      {...props}
    >
      {/* Animated top-glow border line on hover */}
      {glowColor !== 'none' && (
        <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent ${topBorderGradients[glowColor]} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      )}
      {children}
    </motion.div>
  );
};

export default Card;
export { Card };
