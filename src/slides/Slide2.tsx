import { motion } from 'framer-motion';
import { CheckCircle2, Target } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide2 = () => {
  return (
    <SlideContainer slideNumber={2}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-12
                     bg-gradient-to-r from-purple-400 to-cyan-400
                     bg-clip-text text-transparent"
        >
          Journey Overview
        </motion.h2>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Semester 1 */}
          <GlowingCard delay={0.2} glowColor="purple">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-purple-600/30 flex items-center justify-center">
                <span className="font-orbitron text-xl font-bold text-purple-400">S1</span>
              </div>
              <h3 className="font-rajdhani text-2xl font-bold text-purple-300">
                SEMESTER 1 (Previous)
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <span className="text-gray-300 text-lg">Initial exploration phase</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <span className="text-gray-300 text-lg">Literature collection</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <span className="text-gray-300 text-lg">Concept ideation</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <span className="text-gray-300 text-lg">Framework planning</span>
              </li>
            </ul>
          </GlowingCard>

          {/* Semester 2 */}
          <GlowingCard delay={0.4} glowColor="cyan">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-cyan-600/30 flex items-center justify-center">
                <span className="font-orbitron text-xl font-bold text-cyan-400">S2</span>
              </div>
              <h3 className="font-rajdhani text-2xl font-bold text-cyan-300">
                SEMESTER 2 (Current)
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Review paper completed</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Under journal submission</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Research paper 80-90% complete</span>
              </li>
              <li className="flex items-start gap-3">
                <Target className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Publication in progress</span>
              </li>
            </ul>
          </GlowingCard>
        </div>

        {/* Arrow connecting columns */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     text-6xl text-cyan-400 font-bold hidden md:block"
        >
          →
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide2;
