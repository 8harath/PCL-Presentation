import { motion } from 'framer-motion';
import { Zap, Lock, Server, ArrowUpDown } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide9 = () => {
  return (
    <SlideContainer slideNumber={9}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Key Finding #3
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-2xl text-center text-black mb-12 uppercase font-bold"
        >
          The CGDE Model: Best of Both Worlds
        </motion.p>

        {/* Architecture Diagram */}
        <div className="space-y-6">
          {/* Off-Chain (Top Tier) */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-white p-6"
          >
            <div className="flex items-center gap-6 mb-4">
              <div className="w-16 h-16 border-4 border-black bg-white
                             flex items-center justify-center shadow-brutal">
                <Server size={32} strokeWidth={2.5} className="text-black" />
              </div>
              <div>
                <h3 className="font-space text-xl font-bold text-black uppercase">
                  OFF-CHAIN (Centralized Server)
                </h3>
                <p className="text-black font-inter">Top Tier - Performance Layer</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 border-4 border-black bg-white px-4 py-3">
                <Zap className="text-black flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-black font-inter">Real-time gameplay</span>
              </div>
              <div className="flex items-center gap-3 border-4 border-black bg-white px-4 py-3">
                <Zap className="text-black flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-black font-inter">Physics simulation</span>
              </div>
              <div className="flex items-center gap-3 border-4 border-black bg-white px-4 py-3">
                <Zap className="text-black flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-black font-inter">Fast response (&lt;10ms)</span>
              </div>
            </div>
          </motion.div>

          {/* Bidirectional Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6, type: "spring", bounce: 0.5 }}
            className="flex justify-center"
          >
            <div className="bg-black border-4 border-black p-4 shadow-brutal">
              <ArrowUpDown size={32} strokeWidth={3} className="text-white" />
            </div>
          </motion.div>

          {/* On-Chain (Bottom Tier) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-black p-6"
          >
            <div className="flex items-center gap-6 mb-4">
              <div className="w-16 h-16 border-4 border-white bg-black
                             flex items-center justify-center shadow-brutal">
                <Lock size={32} strokeWidth={2.5} className="text-white" />
              </div>
              <div>
                <h3 className="font-space text-xl font-bold text-white uppercase">
                  ON-CHAIN (Blockchain)
                </h3>
                <p className="text-white font-inter">Bottom Tier - Security Layer</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 border-4 border-white bg-black px-4 py-3">
                <Lock className="text-white flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-white font-inter">Asset ownership</span>
              </div>
              <div className="flex items-center gap-3 border-4 border-white bg-black px-4 py-3">
                <Lock className="text-white flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-white font-inter">Transaction ledger</span>
              </div>
              <div className="flex items-center gap-3 border-4 border-white bg-black px-4 py-3">
                <Lock className="text-white flex-shrink-0" strokeWidth={2.5} size={24} />
                <span className="text-white font-inter">Economic settlement</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, type: "spring", bounce: 0.3 }}
          className="mt-8 text-center bg-white border-4 border-black px-6 py-4 shadow-brutal"
        >
          <p className="font-inter text-lg text-black font-bold">
            Performance where it matters, Security where it counts
          </p>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide9;
