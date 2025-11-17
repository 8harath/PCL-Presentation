import { motion } from 'framer-motion';
import { Check, X, Zap, DollarSign } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';
import GlowingCard from '../components/GlowingCard';

const Slide7 = () => {
  return (
    <SlideContainer slideNumber={7}>
      <div className="w-full max-w-6xl mx-auto">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-orbitron text-5xl font-bold text-center mb-4
                     bg-gradient-to-r from-yellow-400 to-green-400
                     bg-clip-text text-transparent"
        >
          Key Finding #1
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-rajdhani text-3xl text-center text-cyan-400 mb-12"
        >
          ERC-1155: The Superior Gaming Standard
        </motion.p>

        {/* Comparison Table */}
        <GlowingCard delay={0.3} glowColor="green">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-purple-500/50">
                  <th className="font-rajdhani text-xl text-left py-4 px-6 text-cyan-300">
                    Feature
                  </th>
                  <th className="font-rajdhani text-xl text-center py-4 px-6 text-red-300">
                    ERC-721
                  </th>
                  <th className="font-rajdhani text-xl text-center py-4 px-6 text-green-300">
                    ERC-1155
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="border-b border-slate-700"
                >
                  <td className="py-4 px-6 font-medium">Token Types</td>
                  <td className="py-4 px-6 text-center">NFT only</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      Fungible + NFT + Semi-fungible
                      <Check className="text-green-400" size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="border-b border-slate-700"
                >
                  <td className="py-4 px-6 font-medium">Efficiency</td>
                  <td className="py-4 px-6 text-center">Single transfers</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      Batch transfers
                      <Check className="text-green-400" size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="border-b border-slate-700"
                >
                  <td className="py-4 px-6 font-medium">Gas Costs</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      High
                      <DollarSign className="text-red-400" size={20} />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      Low
                      <Zap className="text-green-400" size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <td className="py-4 px-6 font-medium">Gaming Use</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <X className="text-red-400" size={20} />
                      Poor
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Check className="text-green-400" size={20} />
                      Optimal
                    </div>
                  </td>
                </motion.tr>
              </tbody>
            </table>
          </div>
        </GlowingCard>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-green-900/20 border border-green-500/30 rounded-lg px-6 py-3"
        >
          <Check className="text-green-400" size={24} />
          <span className="font-rajdhani text-lg text-green-300">
            ERC-1155 reduces gas costs by up to 90% for batch operations
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide7;
