import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', href, className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-semibold tracking-wider text-xs uppercase px-6 py-3 rounded-md transition-all duration-300 cursor-pointer border-2';
  
  const variants = {
    primary: 'bg-violet text-white-custom border-violet hover:bg-transparent hover:text-violet hover:shadow-[0_0_20px_rgba(124,92,252,0.3)]',
    secondary: 'bg-teal text-bg border-teal hover:bg-transparent hover:text-teal hover:shadow-[0_0_20px_rgba(45,218,176,0.3)]',
    ghost: 'bg-transparent text-text-custom border-border-custom hover:border-white-custom/30 hover:text-white-custom',
    link: 'border-transparent bg-transparent text-teal hover:text-teal/80 px-0 py-0 normal-case tracking-normal border-0',
  };

  const combinedStyles = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedStyles}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={combinedStyles}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
export { Button };
