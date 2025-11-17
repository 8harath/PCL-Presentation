import { motion } from 'framer-motion';
import { HelpCircle, Search } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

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
      <div className="w-full max-w-5xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-12 uppercase
                     text-black brutal-heading"
        >
          What We Set Out to Discover
        </motion.h2>

        {/* Research Questions */}
        <div className="space-y-6">
          {questions.map((q, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.15, type: "spring", bounce: 0.4 }}
              className="brutal-card bg-white p-6 brutal-card-hover"
            >
              <div className="flex items-start gap-6">
                {/* Number Badge */}
                <div className="flex-shrink-0 w-16 h-16 border-4 border-black bg-black
                               flex items-center justify-center
                               font-mono text-3xl font-bold text-white">
                  {q.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Search className="text-black" strokeWidth={2.5} size={24} />
                    <h3 className="font-space text-xl font-bold text-black uppercase">
                      {q.title}
                    </h3>
                  </div>
                  <p className="text-black text-base font-inter leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {/* Icon */}
                <HelpCircle className="text-black flex-shrink-0" strokeWidth={2.5} size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.8, type: "spring", bounce: 0.4 }}
          className="absolute bottom-10 right-10 bg-white border-4 border-black p-4 shadow-brutal"
        >
          <Search size={60} strokeWidth={2.5} className="text-black" />
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide5;
