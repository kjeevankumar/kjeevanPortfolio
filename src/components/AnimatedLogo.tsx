import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedLogoProps {
  onClick?: () => void;
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="relative group flex items-center gap-0.5 focus:outline-none"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      aria-label="K. Jeevan Kumar — Home"
    >
      <div className="relative flex items-center font-bold tracking-tight">
        <span className="text-2xl font-extrabold text-foreground">JK</span>
        <span className="text-2xl font-extrabold text-primary">.</span>
      </div>

      <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </motion.button>
  );
};

export default AnimatedLogo;
