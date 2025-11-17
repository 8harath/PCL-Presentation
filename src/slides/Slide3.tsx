import { motion } from 'framer-motion';
import { Lock, AlertTriangle, User, Ban } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide3 = () => {
  const problems = [
    {
      icon: Lock,
      title: 'No True Ownership',
      description: 'Players hold revocable licenses, not assets',
      color: 'red',
    },
    {
      icon: AlertTriangle,
      title: 'Single Point of Failure',
      description: 'Vulnerable to hacks and shutdowns',
      color: 'orange',
    },
    {
      icon: User,
      title: 'Developer Control',
      description: 'Unilateral asset manipulation',
      color: 'yellow',
    },
    {
      icon: Ban,
      title: 'No Secondary Markets',
      description: 'Assets trapped in walled gardens',
      color: 'red',
    },
  ];

  return (
    <SlideContainer slideNumber={3}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-red-400 to-orange-400
                     bg-clip-text text-transparent"
        >
          The Challenge
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Centralized Gaming Economies
        </motion.p>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((problem, index) => (
            <GlowingCard key={index} delay={0.2 + index * 0.1} glowColor="purple">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-red-600/20 flex items-center justify-center mb-4
                               border-2 border-red-500/50">
                  <problem.icon size={32} className="text-red-400" />
                </div>
                <h3 className="font-rajdhani text-2xl font-bold text-red-300 mb-3">
                  🔒 {problem.title}
                </h3>
                <p className="text-gray-300 text-lg">
                  {problem.description}
                </p>
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Warning indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-red-900/20 border border-red-500/30 rounded-lg px-6 py-3"
        >
          <AlertTriangle className="text-red-400" size={24} />
          <span className="font-rajdhani text-lg text-red-300">
            Traditional gaming models limit player autonomy and asset control
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide3;
