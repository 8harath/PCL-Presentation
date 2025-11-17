import { motion } from 'framer-motion';
import { Users, Clock, Lock, ArrowRight } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide8 = () => {
  return (
    <SlideContainer slideNumber={8}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-blue-400 to-purple-400
                     bg-clip-text text-transparent"
        >
          Key Finding #2
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-3xl text-center text-cyan-400 mb-12"
        >
          EIP-4907: Enabling True NFT Rentals
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Problem with DeFi Lending */}
          <GlowingCard delay={0.3} glowColor="purple">
            <h3 className="font-rajdhani text-2xl font-bold text-red-300 mb-6 flex items-center gap-3">
              <X className="text-red-400" size={28} />
              Problem with DeFi Lending
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 flex items-center justify-center flex-shrink-0 mt-1">
                  ⛓️
                </div>
                <span className="text-gray-300 text-lg">Assets locked in escrow</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 flex items-center justify-center flex-shrink-0 mt-1">
                  ❌
                </div>
                <span className="text-gray-300 text-lg">Cannot use during loan period</span>
              </li>
            </ul>
          </GlowingCard>

          {/* EIP-4907 Solution */}
          <GlowingCard delay={0.5} glowColor="green">
            <h3 className="font-rajdhani text-2xl font-bold text-green-300 mb-6 flex items-center gap-3">
              <Check className="text-green-400" size={28} />
              EIP-4907 Solution
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Users className="text-blue-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Dual roles: Owner + User 👥</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Temporary delegation ⏱️</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-green-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Automatic expiration ✅</span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="text-purple-400 flex-shrink-0 mt-1" size={20} />
                <span className="text-gray-300 text-lg">Asset never leaves owner's wallet 🔒</span>
              </li>
            </ul>
          </GlowingCard>
        </div>

        {/* Flow Diagram */}
        <GlowingCard delay={0.7} glowColor="cyan">
          <div className="flex items-center justify-around py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-full bg-blue-600/20 border-2 border-blue-500/50
                             flex items-center justify-center mb-3 mx-auto">
                <Users size={40} className="text-blue-400" />
              </div>
              <p className="font-rajdhani text-lg text-blue-300 font-bold">Owner</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
              className="flex flex-col items-center"
            >
              <ArrowRight size={40} className="text-cyan-400 mb-2" />
              <span className="font-mono text-sm text-cyan-300 bg-slate-800 px-3 py-1 rounded">
                setUser()
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="text-center"
            >
              <div className="w-24 h-24 rounded-full bg-purple-600/20 border-2 border-purple-500/50
                             flex items-center justify-center mb-3 mx-auto">
                <Users size={40} className="text-purple-400" />
              </div>
              <p className="font-rajdhani text-lg text-purple-300 font-bold">Renter</p>
            </motion.div>
          </div>
        </GlowingCard>
      </div>
    </SlideContainer>
  );
};

// Missing imports
import { Check, X } from 'lucide-react';

export default Slide8;
