import { motion } from 'framer-motion';
import { Database, Filter, FileCheck, CheckCircle2 } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide6 = () => {
  const steps = [
    {
      icon: Database,
      title: 'Search Strategy',
      description: 'IEEE, ACM, Springer databases (2023-2025)',
    },
    {
      icon: Filter,
      title: 'Initial Screening',
      description: '127 papers identified',
    },
    {
      icon: FileCheck,
      title: 'Inclusion Criteria',
      description: 'Empirical data, technical frameworks required',
    },
    {
      icon: CheckCircle2,
      title: 'Final Corpus',
      description: '35 high-impact sources selected',
    },
  ];

  return (
    <SlideContainer slideNumber={6}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Research Methodology
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xl text-center text-black mb-12 uppercase font-bold"
        >
          Systematic Literature Review
        </motion.p>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.15, type: "spring", bounce: 0.4 }}
              className="brutal-card bg-white p-6 brutal-card-hover"
            >
              <div className="flex flex-col items-center text-center min-h-[200px]">
                <div className="w-16 h-16 border-4 border-black bg-black flex items-center justify-center mb-4">
                  <step.icon size={32} strokeWidth={2.5} className="text-white" />
                </div>
                <h3 className="font-space text-base font-bold text-black mb-3 uppercase">
                  {step.title}
                </h3>
                <p className="text-black text-sm font-inter">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Arrow indicators */}
        <div className="hidden lg:flex justify-center gap-8 mb-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.2, type: "spring", bounce: 0.5 }}
              className="bg-white border-4 border-black px-4 py-2 shadow-brutal"
            >
              <span className="text-4xl font-black">→</span>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2, type: "spring", bounce: 0.3 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-black border-4 border-black px-8 py-4 shadow-brutal">
            <span className="font-mono text-3xl font-bold text-white">127</span>
            <span className="text-white text-xl font-black">→</span>
            <span className="font-mono text-3xl font-bold text-white">35</span>
            <span className="text-white text-base font-inter font-bold">high-quality sources</span>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide6;
