import { motion } from 'framer-motion';
import { Lightbulb, Wrench, BarChart, Scale as ScaleIcon, Sparkles } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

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
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Where More Research Is Needed
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-xl text-center text-black mb-12 uppercase font-bold"
        >
          Research Gaps
        </motion.p>

        {/* 4-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gaps.map((gap, index) => (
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
                  <gap.icon size={24} strokeWidth={2.5} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs bg-black text-white
                                   px-2 py-1 border-2 border-black font-bold">
                      GAP {gap.number}
                    </span>
                    <h3 className="font-space text-base font-bold text-black uppercase">
                      {gap.title}
                    </h3>
                  </div>
                  <p className="text-black text-xs mb-2 font-mono font-bold">NEED:</p>
                  <p className="text-black font-inter text-sm">{gap.need}</p>
                </div>
                <Lightbulb className="text-black flex-shrink-0" strokeWidth={2.5} size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Work Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, type: "spring", bounce: 0.3 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-black border-4 border-black px-6 py-4 shadow-brutal"
        >
          <Lightbulb className="text-white" strokeWidth={2.5} size={28} />
          <span className="font-inter text-base text-white font-bold">
            These gaps represent opportunities for future research and innovation
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide11;
