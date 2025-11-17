import { motion } from 'framer-motion';
import { Check, X, Zap } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide7 = () => {
  return (
    <SlideContainer slideNumber={7}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Key Finding #1
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-2xl text-center text-black mb-12 uppercase font-bold"
        >
          ERC-1155: The Superior Gaming Standard
        </motion.p>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3, type: "spring", bounce: 0.3 }}
          className="brutal-card bg-white p-8"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-4 border-black">
                  <th className="font-space text-lg text-left py-4 px-6 text-black uppercase">
                    Feature
                  </th>
                  <th className="font-space text-lg text-center py-4 px-6 text-black uppercase">
                    ERC-721
                  </th>
                  <th className="font-space text-lg text-center py-4 px-6 text-black uppercase">
                    ERC-1155
                  </th>
                </tr>
              </thead>
              <tbody className="text-black">
                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5, type: "spring", bounce: 0.3 }}
                  className="border-b-2 border-black"
                >
                  <td className="py-4 px-6 font-inter font-bold">Token Types</td>
                  <td className="py-4 px-6 text-center font-inter">NFT only</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      Fungible + NFT + Semi-fungible
                      <Check className="text-black" strokeWidth={3} size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6, type: "spring", bounce: 0.3 }}
                  className="border-b-2 border-black"
                >
                  <td className="py-4 px-6 font-inter font-bold">Efficiency</td>
                  <td className="py-4 px-6 text-center font-inter">Single transfers</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      Batch transfers
                      <Check className="text-black" strokeWidth={3} size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7, type: "spring", bounce: 0.3 }}
                  className="border-b-2 border-black"
                >
                  <td className="py-4 px-6 font-inter font-bold">Gas Costs</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      High
                      <X className="text-black" strokeWidth={3} size={20} />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      Low
                      <Zap className="text-black" strokeWidth={3} size={20} />
                    </div>
                  </td>
                </motion.tr>

                <motion.tr
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8, type: "spring", bounce: 0.3 }}
                >
                  <td className="py-4 px-6 font-inter font-bold">Gaming Use</td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      <X className="text-black" strokeWidth={3} size={20} />
                      Poor
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2 font-inter">
                      <Check className="text-black" strokeWidth={3} size={20} />
                      Optimal
                    </div>
                  </td>
                </motion.tr>
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1, type: "spring", bounce: 0.3 }}
          className="mt-8 flex items-center justify-center gap-3
                     bg-black border-4 border-black px-6 py-4 shadow-brutal"
        >
          <Check className="text-white" strokeWidth={3} size={24} />
          <span className="font-inter text-base text-white font-bold">
            ERC-1155 reduces gas costs by up to 90% for batch operations
          </span>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide7;
