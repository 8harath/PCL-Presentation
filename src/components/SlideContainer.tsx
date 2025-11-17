import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

interface SlideContainerProps {
  children: ReactNode;
  slideNumber: number;
}

const SlideContainer = ({ children, slideNumber }: SlideContainerProps) => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={slideNumber}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="w-full h-full flex flex-col items-center justify-center px-8 py-12 relative z-10"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default SlideContainer;
