import { motion } from 'framer-motion';
import { Settings, User, DollarSign, Scale } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide10 = () => {
  const challenges = [
    {
      icon: Settings,
      title: 'TECHNICAL',
      issues: ['Blockchain scalability (15 TPS limit)', 'High gas fees'],
      color: 'red',
    },
    {
      icon: User,
      title: 'USER EXPERIENCE',
      issues: ['Complex wallet setup', 'Confusing terminology'],
      color: 'orange',
    },
    {
      icon: DollarSign,
      title: 'ECONOMIC',
      issues: ['P2E sustainability issues', 'Market manipulation risks'],
      color: 'yellow',
    },
    {
      icon: Scale,
      title: 'LEGAL',
      issues: ['IP ownership ambiguity', 'Gambling regulation risks'],
      color: 'red',
    },
  ];

  return (
    <SlideContainer slideNumber={10}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-red-400 to-yellow-400
                     bg-clip-text text-transparent"
        >
          Barriers to Mainstream Adoption
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Challenges We Must Overcome
        </motion.p>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => (
            <GlowingCard key={index} delay={0.2 + index * 0.1} glowColor="purple">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-600/20 border-2 border-orange-500/50
                               flex items-center justify-center flex-shrink-0">
                  <challenge.icon size={24} className="text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-rajdhani text-xl font-bold text-orange-300 mb-3">
                    ⚙️ {challenge.title}
                  </h3>
                  <ul className="space-y-2">
                    {challenge.issues.map((issue, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-orange-400 flex-shrink-0">•</span>
                        <span className="text-gray-300">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 bg-orange-900/20 border border-orange-500/30 rounded-lg px-6 py-4 text-center"
        >
          <p className="font-rajdhani text-lg text-orange-300">
            Addressing these challenges is critical for widespread blockchain gaming adoption
          </p>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide10;
