import { motion } from 'framer-motion';
import { HelpCircle, Search } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide5 = () => {
  const questions = [
    {
      number: 1,
      title: 'Verifiable Scarcity',
      question: 'How can we cryptographically prove and maintain digital asset rarity?',
    },
    {
      number: 2,
      title: 'Asset Lending',
      question: 'What smart contract models enable P2P rental without collateral?',
    },
    {
      number: 3,
      title: 'Integration',
      question: 'How do we integrate blockchain with AAA game performance?',
    },
  ];

  return (
    <SlideContainer slideNumber={5}>
      <div className="w-full max-w-5xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-12
                     bg-gradient-to-r from-purple-400 to-cyan-400
                     bg-clip-text text-transparent"
        >
          What We Set Out to Discover
        </motion.h2>

        {/* Research Questions */}
        <div className="space-y-6">
          {questions.map((q, index) => (
            <GlowingCard key={index} delay={0.2 + index * 0.15} glowColor="blue">
              <div className="flex items-start gap-6">
                {/* Number Badge */}
                <div className="flex-shrink-0 w-16 h-16 rounded-full
                               bg-gradient-to-br from-blue-600 to-purple-600
                               flex items-center justify-center
                               font-orbitron text-3xl font-bold text-white
                               shadow-lg">
                  {q.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Search className="text-cyan-400" size={24} />
                    <h3 className="font-rajdhani text-2xl font-bold text-cyan-300">
                      {q.title}
                    </h3>
                  </div>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {/* Icon */}
                <HelpCircle className="text-purple-400 flex-shrink-0" size={32} />
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Magnifying glass icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1, rotate: 15 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-10 right-10"
        >
          <Search size={150} className="text-blue-500" />
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide5;
