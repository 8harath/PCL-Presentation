import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Target, Book } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide13 = () => {
  return (
    <SlideContainer slideNumber={13}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-12
                     bg-gradient-to-r from-purple-400 to-pink-400
                     bg-clip-text text-transparent"
        >
          Publication Roadmap
        </motion.h2>

        {/* Timeline */}
        <div className="space-y-8">
          {/* Phase 1 */}
          <GlowingCard delay={0.3} glowColor="green">
            <div className="flex items-start gap-6">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-green-600/20 border-2 border-green-500/50
                               flex items-center justify-center">
                  <Calendar size={32} className="text-green-400" />
                </div>
                <div className="w-1 h-24 bg-gradient-to-b from-green-500 to-blue-500 mt-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-orbitron text-sm bg-green-600/20 text-green-400
                                 px-3 py-1 rounded-full">
                    PHASE 1
                  </span>
                  <h3 className="font-rajdhani text-3xl font-bold text-green-300">
                    CURRENT → Q1 2026
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-green-400 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-lg">
                      Review paper submitted to UGC CARE journals
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-5 h-5 border-2 border-yellow-400 rounded-full flex-shrink-0 mt-1 animate-pulse" />
                    <span className="text-gray-300 text-lg">
                      Awaiting peer review feedback
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </GlowingCard>

          {/* Phase 2 */}
          <GlowingCard delay={0.5} glowColor="blue">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-blue-600/20 border-2 border-blue-500/50
                             flex items-center justify-center flex-shrink-0">
                <Target size={32} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-orbitron text-sm bg-blue-600/20 text-blue-400
                                 px-3 py-1 rounded-full">
                    PHASE 2
                  </span>
                  <h3 className="font-rajdhani text-3xl font-bold text-blue-300">
                    Q1 → Q2 2026
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Target className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-lg">
                      Complete research paper (final 10-20%)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Target className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-lg">
                      Target: IEEE/ACM conferences
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Target className="text-purple-400 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-300 text-lg">
                      Explore Springer journal submissions
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </GlowingCard>
        </div>

        {/* Journal Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-6
                     bg-slate-800/50 border border-purple-500/30 rounded-lg px-8 py-4"
        >
          <Book className="text-purple-400" size={32} />
          <span className="font-rajdhani text-xl text-purple-300 font-bold">IEEE</span>
          <span className="text-gray-500">•</span>
          <span className="font-rajdhani text-xl text-blue-300 font-bold">ACM</span>
          <span className="text-gray-500">•</span>
          <span className="font-rajdhani text-xl text-cyan-300 font-bold">Springer</span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide13;
