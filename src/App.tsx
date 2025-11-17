import { useState, useEffect } from 'react';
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
      if (e.key === 'ArrowRight') {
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
    <div className="min-h-screen bg-white text-black">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b-4 border-black z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="font-bold text-lg uppercase tracking-tight">
            BLOCKCHAIN RESEARCH
          </div>
          <div className="font-mono font-bold text-lg">
            {String(currentSlide).padStart(2, '0')} / {String(TOTAL_SLIDES).padStart(2, '0')}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="w-full max-w-7xl mx-auto px-8 py-12">
          {renderSlide()}
        </div>
      </main>

      {/* Invisible Navigation Areas */}
      <div
        className="fixed left-0 top-0 bottom-0 w-1/4 cursor-pointer z-40"
        onClick={previousSlide}
        style={{ opacity: 0 }}
      />
      <div
        className="fixed right-0 top-0 bottom-0 w-1/4 cursor-pointer z-40"
        onClick={nextSlide}
        style={{ opacity: 0 }}
      />
    </div>
  );
}

export default App;
