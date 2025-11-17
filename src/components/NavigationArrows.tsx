import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationArrowsProps {
  onPrevious: () => void;
  onNext: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
}

const NavigationArrows = ({
  onPrevious,
  onNext,
  canGoPrevious,
  canGoNext,
}: NavigationArrowsProps) => {
  return (
    <>
      {/* Left Arrow */}
      {canGoPrevious && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          whileHover={{ x: -4, y: -4 }}
          whileTap={{ x: 0, y: 0 }}
          onClick={onPrevious}
          className="fixed left-8 top-1/2 -translate-y-1/2 z-50
                     bg-white border-4 border-black p-4
                     transition-all duration-200
                     hover:shadow-brutal"
          style={{ boxShadow: '6px 6px 0px 0px #000000' }}
          aria-label="Previous slide"
        >
          <ChevronLeft size={32} strokeWidth={3} className="text-black" />
        </motion.button>
      )}

      {/* Right Arrow */}
      {canGoNext && (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          whileHover={{ x: -4, y: -4 }}
          whileTap={{ x: 0, y: 0 }}
          onClick={onNext}
          className="fixed right-8 top-1/2 -translate-y-1/2 z-50
                     bg-black border-4 border-black p-4
                     transition-all duration-200
                     hover:shadow-brutal-white"
          style={{ boxShadow: '6px 6px 0px 0px #000000' }}
          aria-label="Next slide"
        >
          <ChevronRight size={32} strokeWidth={3} className="text-white" />
        </motion.button>
      )}
    </>
  );
};

export default NavigationArrows;
