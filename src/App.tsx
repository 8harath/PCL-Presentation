import { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import NavigationArrows from './components/NavigationArrows';
import ProgressIndicator from './components/ProgressIndicator';
import Slide1 from './slides/Slide1';
import Slide2 from './slides/Slide2';
import Slide3 from './slides/Slide3';
import Slide4 from './slides/Slide4';
import Slide5 from './slides/Slide5';
import Slide6 from './slides/Slide6';
import Slide7 from './slides/Slide7';
import Slide8 from './slides/Slide8';
import Slide9 from './slides/Slide9';
import Slide10 from './slides/Slide10';
import Slide11 from './slides/Slide11';
import Slide12 from './slides/Slide12';
import Slide13 from './slides/Slide13';
import Slide14 from './slides/Slide14';
import Slide15 from './slides/Slide15';

const TOTAL_SLIDES = 15;

function App() {
  const [currentSlide, setCurrentSlide] = useState(1);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        previousSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < TOTAL_SLIDES) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const previousSlide = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (slideNumber: number) => {
    if (slideNumber >= 1 && slideNumber <= TOTAL_SLIDES) {
      setCurrentSlide(slideNumber);
    }
  };

  // Render the current slide
  const renderSlide = () => {
    switch (currentSlide) {
      case 1:
        return <Slide1 />;
      case 2:
        return <Slide2 />;
      case 3:
        return <Slide3 />;
      case 4:
        return <Slide4 />;
      case 5:
        return <Slide5 />;
      case 6:
        return <Slide6 />;
      case 7:
        return <Slide7 />;
      case 8:
        return <Slide8 />;
      case 9:
        return <Slide9 />;
      case 10:
        return <Slide10 />;
      case 11:
        return <Slide11 />;
      case 12:
        return <Slide12 />;
      case 13:
        return <Slide13 />;
      case 14:
        return <Slide14 />;
      case 15:
        return <Slide15 />;
      default:
        return <Slide1 />;
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      {/* Background */}
      <ParticleBackground />

      {/* Slide Counter - Top Right */}
      <div className="fixed top-8 right-8 z-50">
        <div className="brutal-card px-6 py-3 bg-black">
          <span className="font-mono text-2xl font-bold text-white tracking-wider">
            {String(currentSlide).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full h-screen flex items-center justify-center">
        {renderSlide()}
      </main>

      {/* Navigation */}
      <NavigationArrows
        onPrevious={previousSlide}
        onNext={nextSlide}
        canGoPrevious={currentSlide > 1}
        canGoNext={currentSlide < TOTAL_SLIDES}
      />

      {/* Progress Indicator */}
      <ProgressIndicator
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onSlideClick={goToSlide}
      />
    </div>
  );
}

export default App;
