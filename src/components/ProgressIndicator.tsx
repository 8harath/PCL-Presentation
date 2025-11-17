import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  currentSlide: number;
  totalSlides: number;
  onSlideClick: (slideNumber: number) => void;
}

const ProgressIndicator = ({
  currentSlide,
  totalSlides,
  onSlideClick,
}: ProgressIndicatorProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
      {/* Slide counter */}
      <div className="bg-gradient-to-r from-purple-600/80 to-blue-600/80
                      backdrop-blur-sm px-6 py-3 rounded-full
                      font-rajdhani font-bold text-white text-lg
                      shadow-lg">
        Slide {currentSlide} / {totalSlides}
      </div>

      {/* Progress dots */}
      <div className="flex gap-2 bg-slate-900/80 backdrop-blur-sm px-4 py-3 rounded-full">
        {Array.from({ length: totalSlides }, (_, i) => i + 1).map((slideNum) => (
          <motion.button
            key={slideNum}
            onClick={() => onSlideClick(slideNum)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.9 }}
            className={`
              w-3 h-3 rounded-full transition-all duration-300
              ${
                slideNum === currentSlide
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 w-8'
                  : 'bg-gray-600 hover:bg-gray-400'
              }
            `}
            aria-label={`Go to slide ${slideNum}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
