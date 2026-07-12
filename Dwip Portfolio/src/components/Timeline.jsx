import React from 'react';
import { motion } from 'framer-motion';
import Card from './Card';

const Timeline = ({ items }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="relative border-l border-white-custom/10 ml-3 md:ml-6 text-left"
    >
      {items.map((item, idx) => (
        <motion.div 
          key={idx} 
          variants={itemVariants}
          className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
        >
          {/* Timeline Node Dot */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className={`absolute left-[-7px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-bg z-10 ${
              item.badge === 'Leadership' ? 'bg-teal shadow-[0_0_10px_rgba(45,218,176,0.8)]' : 'bg-violet shadow-[0_0_10px_rgba(124,92,252,0.8)]'
            }`}
          />

          <Card
            glowColor={item.badge === 'Leadership' ? 'teal' : 'violet'}
            variants={{
              hidden: {},
              visible: {},
            }}
            className="bg-surface/20"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
              <div>
                <h3 className="font-syne text-base md:text-lg font-bold text-white-custom">
                  {item.title}
                </h3>
                <p className="font-sans text-xs md:text-sm text-muted-custom mt-0.5">
                  {item.role}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="font-sans text-[10px] md:text-xs text-text-custom/60 font-mono tracking-wider bg-white-custom/[0.04] px-2.5 py-1 rounded border border-border-custom">
                  {item.timeline}
                </span>
                <span className={`font-sans text-[10px] md:text-xs font-semibold px-2.5 py-1 rounded-full ${
                  item.badge === 'Leadership' 
                    ? 'bg-teal/10 text-teal border border-teal/20' 
                    : 'bg-violet/10 text-violet border border-violet/20'
                }`}>
                  {item.badge}
                </span>
              </div>
            </div>

            <ul className="space-y-2 list-none p-0 m-0 mt-4 border-t border-border-custom/50 pt-4">
              {item.points.map((pt, pidx) => (
                <motion.li
                  key={pidx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + pidx * 0.05 }}
                  className="font-sans text-xs md:text-sm text-text-custom/80 font-light flex gap-2.5 items-start"
                >
                  <span className={`mt-1.5 flex-shrink-0 text-[10px] ${
                    item.badge === 'Leadership' ? 'text-teal' : 'text-violet'
                  }`}>
                    ▸
                  </span>
                  <span>{pt}</span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Timeline;
export { Timeline };
