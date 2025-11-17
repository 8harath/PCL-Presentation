import { motion } from 'framer-motion';
import { CheckCircle2, Target, Circle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide2 = () => {
  return (
    <SlideContainer slideNumber={2}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-12 uppercase
                     text-black brutal-heading"
        >
          Journey Overview
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
          {/* Semester 1 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-white p-8 brutal-card-hover"
          >
            <div className="flex items-center gap-3 mb-6 border-b-4 border-black pb-4">
              <div className="w-12 h-12 border-4 border-black bg-white flex items-center justify-center">
                <span className="font-mono text-xl font-bold text-black">S1</span>
              </div>
              <h3 className="font-space text-xl font-bold text-black uppercase">
                Semester 1
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Circle size={8} fill="black" className="text-black flex-shrink-0 mt-2" />
                <span className="text-black text-base font-inter">Initial exploration phase</span>
              </li>
              <li className="flex items-start gap-3">
                <Circle size={8} fill="black" className="text-black flex-shrink-0 mt-2" />
                <span className="text-black text-base font-inter">Literature collection</span>
              </li>
              <li className="flex items-start gap-3">
                <Circle size={8} fill="black" className="text-black flex-shrink-0 mt-2" />
                <span className="text-black text-base font-inter">Concept ideation</span>
              </li>
              <li className="flex items-start gap-3">
                <Circle size={8} fill="black" className="text-black flex-shrink-0 mt-2" />
                <span className="text-black text-base font-inter">Framework planning</span>
              </li>
            </ul>
          </motion.div>

          {/* Semester 2 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-black p-8 brutal-card-hover"
          >
            <div className="flex items-center gap-3 mb-6 border-b-4 border-white pb-4">
              <div className="w-12 h-12 border-4 border-white bg-black flex items-center justify-center">
                <span className="font-mono text-xl font-bold text-white">S2</span>
              </div>
              <h3 className="font-space text-xl font-bold text-white uppercase">
                Semester 2
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-white flex-shrink-0 mt-1" strokeWidth={3} size={20} />
                <span className="text-white text-base font-inter">Review paper completed</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-white flex-shrink-0 mt-1" strokeWidth={3} size={20} />
                <span className="text-white text-base font-inter">Under journal submission</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-white flex-shrink-0 mt-1" strokeWidth={3} size={20} />
                <span className="text-white text-base font-inter">Research paper 80-90% complete</span>
              </li>
              <li className="flex items-start gap-3">
                <Target className="text-white flex-shrink-0 mt-1" strokeWidth={3} size={20} />
                <span className="text-white text-base font-inter">Publication in progress</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Arrow connecting columns */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6, type: "spring", bounce: 0.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     text-7xl font-black hidden md:block bg-white border-4 border-black px-4 py-2 shadow-brutal"
        >
          →
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide2;
