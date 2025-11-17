import { motion } from 'framer-motion';
import { Clock, Target, Rocket, CheckSquare } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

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
      color: 'red',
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
      color: 'yellow',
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
      color: 'green',
    },
  ];

  return (
    <SlideContainer slideNumber={14}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-cyan-400 to-green-400
                     bg-clip-text text-transparent"
        >
          Moving Forward
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Our Action Plan
        </motion.p>

        {/* 3-phase roadmap */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {phases.map((phase, index) => (
            <GlowingCard
              key={index}
              delay={0.2 + index * 0.15}
              glowColor={phase.color as any}
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex flex-col items-center mb-6">
                  <div className={`w-16 h-16 rounded-full bg-${phase.color}-600/20 border-2 border-${phase.color}-500/50
                                 flex items-center justify-center mb-3`}>
                    <phase.icon size={32} className={`text-${phase.color}-400`} />
                  </div>
                  <h3 className={`font-rajdhani text-2xl font-bold text-${phase.color}-300 mb-1`}>
                    {phase.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{phase.subtitle}</p>
                </div>

                {/* Items */}
                <ul className="space-y-3 flex-1">
                  {phase.items.map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 + index * 0.15 + i * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <CheckSquare className={`text-${phase.color}-400 flex-shrink-0 mt-0.5`} size={18} />
                      <span className="text-gray-300 text-sm">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Rocket animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 0.2, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-10 right-10"
        >
          <Rocket size={100} className="text-green-500 transform rotate-45" />
        </motion.div>

        {/* Timeline indicator */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="mt-8 h-2 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 rounded-full"
        />
      </div>
    </SlideContainer>
  );
};

export default Slide14;
