import { motion } from 'framer-motion';
import { Lightbulb, Wrench, BarChart, Scale as ScaleIcon, Sparkles } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide11 = () => {
  const gaps = [
    {
      icon: Wrench,
      number: 1,
      title: 'Technical Integration',
      need: 'Standardized APIs for blockchain-game server communication',
    },
    {
      icon: BarChart,
      number: 2,
      title: 'Economic Models',
      need: 'Prescriptive rarity frameworks that prevent manipulation',
    },
    {
      icon: ScaleIcon,
      number: 3,
      title: 'Legal Frameworks',
      need: 'Clear distinction between utility assets vs. securities',
    },
    {
      icon: Sparkles,
      number: 4,
      title: 'UX Infrastructure',
      need: 'Hybrid custodial wallets (Web2 UX + Web3 ownership)',
    },
  ];

  return (
    <SlideContainer slideNumber={11}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-yellow-400 to-cyan-400
                     bg-clip-text text-transparent"
        >
          Where More Research Is Needed
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-2xl text-center text-gray-400 mb-12"
        >
          Research Gaps
        </motion.p>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gaps.map((gap, index) => (
            <GlowingCard key={index} delay={0.2 + index * 0.1} glowColor="cyan">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-yellow-600/20 border-2 border-yellow-500/50
                               flex items-center justify-center flex-shrink-0">
                  <gap.icon size={24} className="text-yellow-400" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-orbitron text-sm bg-yellow-600/20 text-yellow-400
                                   px-2 py-1 rounded">
                      GAP {gap.number}
                    </span>
                    <h3 className="font-rajdhani text-xl font-bold text-yellow-300">
                      🔧 {gap.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-2">Need:</p>
                  <p className="text-gray-300">{gap.need}</p>
                </div>
                <Lightbulb className="text-cyan-400 flex-shrink-0" size={24} />
              </div>
            </GlowingCard>
          ))}
        </div>

        {/* Future Work Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-gradient-to-r from-yellow-900/20 to-cyan-900/20
                     border border-cyan-500/30 rounded-lg px-6 py-4"
        >
          <Lightbulb className="text-yellow-400" size={28} />
          <span className="font-rajdhani text-xl text-cyan-300">
            These gaps represent opportunities for future research and innovation
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide11;
