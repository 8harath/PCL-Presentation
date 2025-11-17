import { motion } from 'framer-motion';
import { FileText, Award, CheckCircle2, Circle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide12 = () => {
  return (
    <SlideContainer slideNumber={12}>
      <div className="w-full max-w-5xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-12 uppercase
                     text-black brutal-heading"
        >
          What We've Accomplished
        </motion.h2>

        {/* Achievement Cards */}
        <div className="space-y-8">
          {/* Review Paper */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-white p-6"
          >
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 border-4 border-black bg-black
                             flex items-center justify-center flex-shrink-0 shadow-brutal">
                <Award size={40} strokeWidth={2.5} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="text-black" strokeWidth={2.5} size={28} />
                  <h3 className="font-space text-2xl font-bold text-black uppercase">
                    Review Paper - COMPLETED
                  </h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-black font-inter">
                    <CheckCircle2 className="text-black flex-shrink-0" strokeWidth={2.5} size={18} />
                    13 pages, IEEE format
                  </li>
                  <li className="flex items-center gap-2 text-black font-inter">
                    <CheckCircle2 className="text-black flex-shrink-0" strokeWidth={2.5} size={18} />
                    38 peer-reviewed references
                  </li>
                  <li className="flex items-center gap-2 text-black font-inter">
                    <CheckCircle2 className="text-black flex-shrink-0" strokeWidth={2.5} size={18} />
                    Systematic literature analysis
                  </li>
                  <li className="flex items-center gap-2 text-black font-inter">
                    <CheckCircle2 className="text-black flex-shrink-0" strokeWidth={2.5} size={18} />
                    Status: Under journal review
                  </li>
                </ul>
                {/* Progress Bar */}
                <div className="relative h-6 border-4 border-black bg-white overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 0.5, type: "spring", bounce: 0.3 }}
                    className="absolute h-full bg-black"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-white z-10">
                    100% COMPLETE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Research Paper */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-black p-6"
          >
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 border-4 border-white bg-white
                             flex items-center justify-center flex-shrink-0 shadow-brutal">
                <FileText size={40} strokeWidth={2.5} className="text-black" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="text-white" strokeWidth={2.5} size={28} />
                  <h3 className="font-space text-2xl font-bold text-white uppercase">
                    Research Paper - 80-90% COMPLETE
                  </h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-white font-inter">
                    <CheckCircle2 className="text-white flex-shrink-0" strokeWidth={2.5} size={18} />
                    Comprehensive framework
                  </li>
                  <li className="flex items-center gap-2 text-white font-inter">
                    <CheckCircle2 className="text-white flex-shrink-0" strokeWidth={2.5} size={18} />
                    Technical implementation details
                  </li>
                  <li className="flex items-center gap-2 text-white font-inter">
                    <Circle className="text-white flex-shrink-0" strokeWidth={2.5} size={18} />
                    Status: Final revisions in progress
                  </li>
                </ul>
                {/* Progress Bar */}
                <div className="relative h-6 border-4 border-white bg-black overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 0.7, type: "spring", bounce: 0.3 }}
                    className="absolute h-full bg-white"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-black z-10">
                    85% COMPLETE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trophy Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 1, type: "spring", bounce: 0.4 }}
          className="absolute bottom-10 right-10 bg-white border-4 border-black p-4 shadow-brutal"
        >
          <Award size={60} strokeWidth={2.5} className="text-black" />
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide12;
