import { motion } from 'framer-motion';
import { FileText, Award, CheckCircle2 } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide12 = () => {
  return (
    <SlideContainer slideNumber={12}>
      <div className="w-full max-w-5xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-12
                     bg-gradient-to-r from-green-400 to-blue-400
                     bg-clip-text text-transparent"
        >
          What We've Accomplished
        </motion.h2>

        {/* Achievement Cards */}
        <div className="space-y-8">
          {/* Review Paper */}
          <GlowingCard delay={0.3} glowColor="green">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-green-600/20 border-2 border-green-500/50
                             flex items-center justify-center flex-shrink-0">
                <Award size={40} className="text-green-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="text-green-400" size={28} />
                  <h3 className="font-rajdhani text-3xl font-bold text-green-300">
                    📄 Review Paper - COMPLETED ✅
                  </h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-green-400 flex-shrink-0" size={18} />
                    13 pages, IEEE format
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-green-400 flex-shrink-0" size={18} />
                    38 peer-reviewed references
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-green-400 flex-shrink-0" size={18} />
                    Systematic literature analysis
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-green-400 flex-shrink-0" size={18} />
                    Status: Under journal review
                  </li>
                </ul>
                {/* Progress Bar */}
                <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute h-full bg-gradient-to-r from-green-500 to-green-400"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                    100% Complete
                  </span>
                </div>
              </div>
            </div>
          </GlowingCard>

          {/* Research Paper */}
          <GlowingCard delay={0.5} glowColor="blue">
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-blue-600/20 border-2 border-blue-500/50
                             flex items-center justify-center flex-shrink-0">
                <FileText size={40} className="text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <FileText className="text-blue-400" size={28} />
                  <h3 className="font-rajdhani text-3xl font-bold text-blue-300">
                    📝 Research Paper - 80-90% COMPLETE
                  </h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0" size={18} />
                    Comprehensive framework
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="text-blue-400 flex-shrink-0" size={18} />
                    Technical implementation details
                  </li>
                  <li className="flex items-center gap-2 text-gray-300">
                    <div className="w-4 h-4 border-2 border-blue-400 rounded-full flex-shrink-0 animate-pulse" />
                    Status: Final revisions in progress
                  </li>
                </ul>
                {/* Progress Bar */}
                <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 0.7 }}
                    className="absolute h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                    85% Complete
                  </span>
                </div>
              </div>
            </div>
          </GlowingCard>
        </div>

        {/* Trophy Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -20 }}
          animate={{ opacity: 0.15, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 right-10 text-yellow-500"
        >
          <Award size={120} />
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide12;
