import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlowingCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glowColor?: 'purple' | 'blue' | 'cyan' | 'green';
}

const glowClasses = {
  purple: 'hover:shadow-[0_0_30px_rgba(124,58,237,0.6),0_0_60px_rgba(124,58,237,0.4)]',
  blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.6),0_0_60px_rgba(59,130,246,0.4)]',
  cyan: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.6),0_0_60px_rgba(6,182,212,0.4)]',
  green: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.6),0_0_60px_rgba(16,185,129,0.4)]',
};

const GlowingCard = ({
  children,
  className = '',
  delay = 0,
  glowColor = 'purple'
}: GlowingCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`
        bg-gradient-to-br from-slate-800/80 to-slate-900/80
        backdrop-blur-sm
        border border-purple-500/30
        rounded-xl
        p-6
        transition-all duration-300
        hover:scale-105
        ${glowClasses[glowColor]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default GlowingCard;
