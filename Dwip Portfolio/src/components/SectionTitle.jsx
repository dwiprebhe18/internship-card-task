import React from 'react';
import { motion } from 'framer-motion';

const SectionTitle = ({ label, title, className = '' }) => {
  return (
    <div className={`mb-10 ${className}`}>
      {label && (
        <motion.p
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[10px] md:text-xs text-teal uppercase tracking-[0.2em] mb-2 flex items-center gap-2.5"
        >
          <span className="w-6 h-[1px] bg-teal inline-block"></span>
          {label}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-syne text-2xl md:text-3xl lg:text-4xl font-extrabold text-white-custom leading-tight"
      >
        {title}
      </motion.h2>
      
      {/* Animated Divider */}
      <div className="mt-5 h-[2px] w-12 rounded-full overflow-hidden bg-white-custom/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full bg-violet"
        />
      </div>
    </div>
  );
};

export default SectionTitle;
export { SectionTitle };
