import { motion } from 'framer-motion';
import { Database, Filter, FileCheck, CheckCircle2 } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide6 = () => {
  const steps = [
    {
      icon: Database,
      title: 'Search Strategy',
      description: 'IEEE, ACM, Springer databases (2023-2025)',
      color: 'purple',
    },
    {
      icon: Filter,
      title: 'Initial Screening',
      description: '127 papers identified',
      color: 'blue',
    },
    {
      icon: FileCheck,
      title: 'Inclusion Criteria',
      description: 'Empirical data, technical frameworks required',
      color: 'cyan',
    },
    {
      icon: CheckCircle2,
      title: 'Final Corpus',
      description: '35 high-impact sources selected',
      color: 'green',
    },
  ];

  return (
    <SlideContainer slideNumber={6}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-purple-400 to-green-400
                     bg-clip-text text-transparent"
        >
          Research Methodology
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Systematic Literature Review
        </motion.p>

        {/* Funnel visualization */}
        <div className="relative">
          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
              >
                <GlowingCard delay={0.3 + index * 0.15} glowColor={step.color as any}>
                  <div className="flex flex-col items-center text-center min-h-[200px]">
                    <div className={`w-16 h-16 rounded-full bg-${step.color}-600/20 flex items-center justify-center mb-4
                                   border-2 border-${step.color}-500/50`}>
                      <step.icon size={32} className={`text-${step.color}-400`} />
                    </div>
                    <h3 className="font-rajdhani text-xl font-bold text-cyan-300 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-base">
                      {step.description}
                    </p>
                  </div>
                </GlowingCard>
              </motion.div>
            ))}
          </div>

          {/* Arrow indicators */}
          <div className="hidden lg:flex absolute top-1/3 left-0 w-full justify-around px-12 -z-10">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 0.5, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.2 }}
                className="text-4xl text-cyan-400"
              >
                →
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-900/40 to-green-900/40
                         border border-green-500/30 rounded-lg px-8 py-4">
            <span className="font-rajdhani text-3xl font-bold text-green-400">127</span>
            <span className="text-gray-400 text-xl">→</span>
            <span className="font-rajdhani text-3xl font-bold text-cyan-400">35</span>
            <span className="text-gray-300 text-lg">high-quality sources</span>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide6;
