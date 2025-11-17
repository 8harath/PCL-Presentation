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
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      {/* Progress dots with Neo-brutalism style */}
      <div className="flex gap-3 bg-white border-4 border-black px-6 py-4 shadow-brutal">
        {Array.from({ length: totalSlides }, (_, i) => i + 1).map((slideNum) => (
          <motion.button
            key={slideNum}
            onClick={() => onSlideClick(slideNum)}
            whileHover={{ scale: 1.2, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className={`
              w-4 h-4 border-3 border-black transition-all duration-200
              ${
                slideNum === currentSlide
                  ? 'bg-black w-10'
                  : 'bg-white hover:bg-brutal-light-gray'
              }
            `}
            style={{
              borderWidth: '3px',
              borderColor: '#000000'
            }}
            aria-label={`Go to slide ${slideNum}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressIndicator;
