import { motion } from 'framer-motion';
import { Clock, Target, Rocket, CheckSquare } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide14 = () => {
  const phases = [
    {
      icon: Clock,
      title: 'IMMEDIATE',
      subtitle: 'Next 2-4 Weeks',
      items: [
        'Finalize research paper content',
        'Implement proof-of-concept prototype',
        'Prepare conference presentation',
      ],
    },
    {
      icon: Target,
      title: 'SHORT-TERM',
      subtitle: '2-3 Months',
      items: [
        'Address journal review feedback',
        'Submit to target conferences',
        'Expand experimental validation',
      ],
    },
    {
      icon: Rocket,
      title: 'LONG-TERM',
      subtitle: '3-6 Months',
      items: [
        'Publish findings',
        'Contribute to open-source implementations',
        'Explore industry collaborations',
      ],
    },
  ];

  return (
    <SlideContainer slideNumber={14}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Moving Forward
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xl text-center text-black mb-12 uppercase font-bold"
        >
          Our Action Plan
        </motion.p>

        {/* 3-phase roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15, type: "spring", bounce: 0.4 }}
              className="brutal-card bg-white p-6 brutal-card-hover"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex flex-col items-center mb-6">
                  <div className="w-16 h-16 border-4 border-black bg-black
                                 flex items-center justify-center mb-3 shadow-brutal">
                    <phase.icon size={32} strokeWidth={2.5} className="text-white" />
                  </div>
                  <h3 className="font-space text-xl font-bold text-black mb-1 uppercase">
                    {phase.title}
                  </h3>
                  <p className="text-black text-xs font-mono font-bold">{phase.subtitle}</p>
                </div>

                {/* Items */}
                <ul className="space-y-3 flex-1">
                  {phase.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.15 + i * 0.1, type: "spring", bounce: 0.3 }}
                      className="flex items-start gap-2"
                    >
                      <CheckSquare className="text-black flex-shrink-0 mt-0.5" strokeWidth={2.5} size={18} />
                      <span className="text-black text-sm font-inter">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rocket icon */}
        <motion.div
          initial={{ opacity: 0, y: 50, rotate: -20 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 1, type: "spring", bounce: 0.4 }}
          className="absolute bottom-10 right-10 bg-white border-4 border-black p-4 shadow-brutal"
        >
          <Rocket size={60} strokeWidth={2.5} className="text-black" />
        </motion.div>

        {/* Timeline indicator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mt-8 h-4 bg-black border-4 border-black"
        />
      </div>
    </SlideContainer>
  );
};

export default Slide14;
