import { motion } from 'framer-motion';
import { Lock, Link, DollarSign, CheckCircle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide4 = () => {
  const solutions = [
    {
      icon: Lock,
      title: 'True Ownership',
      description: 'NFTs provide cryptographic proof',
    },
    {
      icon: Link,
      title: 'Decentralization',
      description: 'Distributed ledger eliminates single points of failure',
    },
    {
      icon: DollarSign,
      title: 'Open Markets',
      description: 'Peer-to-peer trading and asset lending',
    },
    {
      icon: CheckCircle,
      title: 'Transparency',
      description: 'Verifiable scarcity and provenance',
    },
  ];

  return (
    <SlideContainer slideNumber={4}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Blockchain: The Game Changer
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xl text-center text-black mb-12 uppercase font-bold"
        >
          Our Solution
        </motion.p>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1, type: "spring", bounce: 0.4 }}
              className="brutal-card bg-white p-6 brutal-card-hover"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 border-4 border-black bg-black flex items-center justify-center mb-4">
                  <solution.icon size={32} strokeWidth={2.5} className="text-white" />
                </div>
                <h3 className="font-space text-lg font-bold text-black mb-3 uppercase">
                  {solution.title}
                </h3>
                <p className="text-black text-sm font-inter">
                  {solution.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-black border-4 border-black px-6 py-4 shadow-brutal"
        >
          <CheckCircle strokeWidth={2.5} className="text-white flex-shrink-0" size={28} />
          <span className="font-inter text-base text-white font-bold">
            Blockchain technology solves fundamental gaming economy problems
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide4;
