import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Target, Book, Circle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide13 = () => {
  return (
    <SlideContainer slideNumber={13}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-12 uppercase
                     text-black brutal-heading"
        >
          Publication Roadmap
        </motion.h2>

        {/* Timeline */}
        <div className="space-y-8">
          {/* Phase 1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-white p-6"
          >
            <div className="flex items-start gap-6">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-black bg-black
                               flex items-center justify-center shadow-brutal">
                  <Calendar size={32} strokeWidth={2.5} className="text-white" />
                </div>
                <div className="w-1 h-24 bg-black mt-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs bg-black text-white
                                 px-3 py-1 border-2 border-black font-bold">
                    PHASE 1
                  </span>
                  <h3 className="font-space text-2xl font-bold text-black uppercase">
                    CURRENT → Q1 2026
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-black flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                    <span className="text-black text-base font-inter">
                      Review paper submitted to UGC CARE journals
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Circle className="text-black flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                    <span className="text-black text-base font-inter">
                      Awaiting peer review feedback
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Phase 2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-black p-6"
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 border-4 border-white bg-white
                             flex items-center justify-center flex-shrink-0 shadow-brutal">
                <Target size={32} strokeWidth={2.5} className="text-black" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs bg-white text-black
                                 px-3 py-1 border-2 border-white font-bold">
                    PHASE 2
                  </span>
                  <h3 className="font-space text-2xl font-bold text-white uppercase">
                    Q1 → Q2 2026
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Target className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                    <span className="text-white text-base font-inter">
                      Complete research paper (final 10-20%)
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Target className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                    <span className="text-white text-base font-inter">
                      Target: IEEE/ACM conferences
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Target className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                    <span className="text-white text-base font-inter">
                      Explore Springer journal submissions
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Journal Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mt-8 flex items-center justify-center gap-6
                     bg-white border-4 border-black px-8 py-4 shadow-brutal"
        >
          <Book className="text-black" strokeWidth={2.5} size={32} />
          <span className="font-space text-lg text-black font-bold uppercase">IEEE</span>
          <span className="text-black font-black">•</span>
          <span className="font-space text-lg text-black font-bold uppercase">ACM</span>
          <span className="text-black font-black">•</span>
          <span className="font-space text-lg text-black font-bold uppercase">Springer</span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide13;
