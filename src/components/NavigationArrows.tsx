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
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onPrevious}
          className="fixed left-8 top-1/2 -translate-y-1/2 z-50
                     bg-gradient-to-r from-purple-600 to-blue-600
                     text-white p-4 rounded-full
                     shadow-lg hover:shadow-purple-500/50
                     transition-all duration-300"
          aria-label="Previous slide"
        >
          <ChevronLeft size={32} />
        </motion.button>
      )}

      {/* Right Arrow */}
      {canGoNext && (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNext}
          className="fixed right-8 top-1/2 -translate-y-1/2 z-50
                     bg-gradient-to-r from-blue-600 to-cyan-600
                     text-white p-4 rounded-full
                     shadow-lg hover:shadow-cyan-500/50
                     transition-all duration-300"
          aria-label="Next slide"
        >
          <ChevronRight size={32} />
        </motion.button>
      )}
    </>
  );
};

export default NavigationArrows;
