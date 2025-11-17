import { motion } from 'framer-motion';
import { Settings, User, DollarSign, Scale, AlertTriangle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide10 = () => {
  const challenges = [
    {
      icon: Settings,
      title: 'TECHNICAL',
      issues: ['Blockchain scalability (15 TPS limit)', 'High gas fees'],
    },
    {
      icon: User,
      title: 'USER EXPERIENCE',
      issues: ['Complex wallet setup', 'Confusing terminology'],
    },
    {
      icon: DollarSign,
      title: 'ECONOMIC',
      issues: ['P2E sustainability issues', 'Market manipulation risks'],
    },
    {
      icon: Scale,
      title: 'LEGAL',
      issues: ['IP ownership ambiguity', 'Gambling regulation risks'],
    },
  ];

  return (
    <SlideContainer slideNumber={10}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Barriers to Mainstream Adoption
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xl text-center text-black mb-12 uppercase font-bold"
        >
          Challenges We Must Overcome
        </motion.p>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {challenges.map((challenge, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1, type: "spring", bounce: 0.4 }}
              className="brutal-card bg-white p-6 brutal-card-hover"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 border-4 border-black bg-black
                               flex items-center justify-center flex-shrink-0">
                  <challenge.icon size={24} strokeWidth={2.5} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-space text-lg font-bold text-black mb-3 uppercase">
                    {challenge.title}
                  </h3>
                  <ul className="space-y-2">
                    {challenge.issues.map((issue, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-black flex-shrink-0 font-bold">•</span>
                        <span className="text-black font-inter text-sm">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Warning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mt-8 bg-black border-4 border-black px-6 py-4 text-center shadow-brutal
                     flex items-center justify-center gap-3"
        >
          <AlertTriangle strokeWidth={2.5} className="text-white flex-shrink-0" size={28} />
          <p className="font-inter text-base text-white font-bold">
            Addressing these challenges is critical for widespread blockchain gaming adoption
          </p>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide10;
