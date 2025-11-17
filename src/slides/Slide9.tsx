import { motion } from 'framer-motion';
import { Zap, Lock, Server, ArrowUpDown } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide9 = () => {
  return (
    <SlideContainer slideNumber={9}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-cyan-400 to-blue-400
                     bg-clip-text text-transparent"
        >
          Key Finding #3
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-3xl text-center text-cyan-400 mb-12"
        >
          The CGDE Model: Best of Both Worlds
        </motion.p>

        {/* Architecture Diagram */}
        <div className="space-y-6">
          {/* Off-Chain (Top Tier) */}
          <GlowingCard delay={0.3} glowColor="cyan">
            <div className="flex items-center gap-6 mb-4">
              <div className="w-16 h-16 rounded-full bg-cyan-600/20 border-2 border-cyan-500/50
                             flex items-center justify-center">
                <Server size={32} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="font-rajdhani text-2xl font-bold text-cyan-300">
                  OFF-CHAIN (Centralized Server)
                </h3>
                <p className="text-gray-400">Top Tier - Performance Layer</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Zap className="text-yellow-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Real-time gameplay</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Zap className="text-yellow-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Physics simulation</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Zap className="text-yellow-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Fast response (&lt;10ms)</span>
              </div>
            </div>
          </GlowingCard>

          {/* Bidirectional Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex justify-center"
          >
            <div className="bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full p-4">
              <ArrowUpDown size={32} className="text-white" />
            </div>
          </motion.div>

          {/* On-Chain (Bottom Tier) */}
          <GlowingCard delay={0.5} glowColor="purple">
            <div className="flex items-center gap-6 mb-4">
              <div className="w-16 h-16 rounded-full bg-purple-600/20 border-2 border-purple-500/50
                             flex items-center justify-center">
                <Lock size={32} className="text-purple-400" />
              </div>
              <div>
                <h3 className="font-rajdhani text-2xl font-bold text-purple-300">
                  ON-CHAIN (Blockchain)
                </h3>
                <p className="text-gray-400">Bottom Tier - Security Layer</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Lock className="text-purple-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Asset ownership</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Lock className="text-purple-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Transaction ledger</span>
              </div>
              <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg px-4 py-3">
                <Lock className="text-purple-400 flex-shrink-0" size={24} />
                <span className="text-gray-300">Economic settlement</span>
              </div>
            </div>
          </GlowingCard>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-8 text-center bg-gradient-to-r from-cyan-900/20 to-purple-900/20
                     border border-cyan-500/30 rounded-lg px-6 py-4"
        >
          <p className="font-rajdhani text-xl text-gray-300">
            <span className="text-cyan-400 font-bold">Performance</span> where it matters,{' '}
            <span className="text-purple-400 font-bold">Security</span> where it counts
          </p>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide9;
