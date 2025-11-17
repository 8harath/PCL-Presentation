import { motion } from 'framer-motion';
import { Lock, Link, DollarSign, CheckCircle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide4 = () => {
  const solutions = [
    {
      icon: Lock,
      title: 'True Ownership',
      description: 'NFTs provide cryptographic proof',
      color: 'green',
    },
    {
      icon: Link,
      title: 'Decentralization',
      description: 'Distributed ledger eliminates single points of failure',
      color: 'blue',
    },
    {
      icon: DollarSign,
      title: 'Open Markets',
      description: 'Peer-to-peer trading and asset lending',
      color: 'cyan',
    },
    {
      icon: CheckCircle,
      title: 'Transparency',
      description: 'Verifiable scarcity and provenance',
      color: 'green',
    },
  ];

  return (
    <SlideContainer slideNumber={4}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-green-400 to-cyan-400
                     bg-clip-text text-transparent"
        >
          Blockchain: The Game Changer
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Our Solution
        </motion.p>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <GlowingCard key={index} delay={0.2 + index * 0.1} glowColor="green">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-green-600/20 flex items-center justify-center mb-4
                               border-2 border-green-500/50">
                  <solution.icon size={32} className="text-green-400" />
                </div>
                <h3 className="font-rajdhani text-2xl font-bold text-green-300 mb-3">
                  🔒 {solution.title}
                </h3>
                <p className="text-gray-300 text-lg">
                  {solution.description}
                </p>
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Rotating blockchain cube effect */}
        <motion.div
          initial={{ opacity: 0, rotate: 0 }}
          animate={{ opacity: 0.1, rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-96 h-96 border-4 border-green-500/20 -z-10"
          style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        />
      </div>
    </SlideContainer>
  );
};

export default Slide4;
