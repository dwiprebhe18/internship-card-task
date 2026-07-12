import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-custom px-6 py-8 md:px-16 flex flex-col md:flex-row justify-between items-center bg-bg/50 backdrop-blur-md">
      <div className="text-center md:text-left mb-4 md:mb-0">
        <p className="font-sans text-xs md:text-sm text-muted-custom">
          © {currentYear} <span className="text-violet font-semibold">Dwip Rebhe</span> — Full Stack Developer
        </p>
      </div>
      <div className="text-center md:text-right">
        <p className="font-sans text-xs md:text-sm text-muted-custom">
          Nagpur, Maharashtra, India
        </p>
      </div>

      {/* Floating Scroll Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-violet text-white-custom border border-violet-soft/40 shadow-lg flex items-center justify-center cursor-pointer hover:bg-transparent hover:text-violet hover:border-violet hover:shadow-[0_0_15px_rgba(124,92,252,0.5)] transition-all duration-300"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll to top"
          >
            <HiArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
export { Footer };
