import { motion } from 'framer-motion';
import { Users, Clock, Lock, ArrowRight, X, Check } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide8 = () => {
  return (
    <SlideContainer slideNumber={8}>
      <div className="w-full max-w-6xl mx-auto px-8">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl font-black text-center mb-4 uppercase
                     text-black brutal-heading"
        >
          Key Finding #2
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-mono text-2xl text-center text-black mb-12 uppercase font-bold"
        >
          EIP-4907: Enabling True NFT Rentals
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Problem with DeFi Lending */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-white p-6"
          >
            <h3 className="font-space text-xl font-bold text-black mb-6 flex items-center gap-3 uppercase">
              <X className="text-black" strokeWidth={3} size={28} />
              Problem with DeFi Lending
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 border-2 border-black bg-black flex items-center justify-center flex-shrink-0 mt-1">
                  <X size={14} strokeWidth={3} className="text-white" />
                </div>
                <span className="text-black text-base font-inter">Assets locked in escrow</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 border-2 border-black bg-black flex items-center justify-center flex-shrink-0 mt-1">
                  <X size={14} strokeWidth={3} className="text-white" />
                </div>
                <span className="text-black text-base font-inter">Cannot use during loan period</span>
              </li>
            </ul>
          </motion.div>

          {/* EIP-4907 Solution */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring", bounce: 0.4 }}
            className="brutal-card bg-black p-6"
          >
            <h3 className="font-space text-xl font-bold text-white mb-6 flex items-center gap-3 uppercase">
              <Check className="text-white" strokeWidth={3} size={28} />
              EIP-4907 Solution
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Users className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                <span className="text-white text-base font-inter">Dual roles: Owner + User</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                <span className="text-white text-base font-inter">Temporary delegation</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                <span className="text-white text-base font-inter">Automatic expiration</span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="text-white flex-shrink-0 mt-1" strokeWidth={2.5} size={20} />
                <span className="text-white text-base font-inter">Asset never leaves owner wallet</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, type: "spring", bounce: 0.3 }}
          className="brutal-card bg-white p-8"
        >
          <div className="flex items-center justify-around py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.9, type: "spring", bounce: 0.4 }}
              className="text-center"
            >
              <div className="w-24 h-24 border-4 border-black bg-white
                             flex items-center justify-center mb-3 mx-auto shadow-brutal">
                <Users size={40} strokeWidth={2.5} className="text-black" />
              </div>
              <p className="font-space text-base text-black font-bold uppercase">Owner</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.1, type: "spring", bounce: 0.4 }}
              className="flex flex-col items-center"
            >
              <ArrowRight size={40} strokeWidth={3} className="text-black mb-2" />
              <span className="font-mono text-sm text-white bg-black border-4 border-black px-3 py-1">
                setUser()
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.3, type: "spring", bounce: 0.4 }}
              className="text-center"
            >
              <div className="w-24 h-24 border-4 border-black bg-black
                             flex items-center justify-center mb-3 mx-auto shadow-brutal">
                <Users size={40} strokeWidth={2.5} className="text-white" />
              </div>
              <p className="font-space text-base text-black font-bold uppercase">Renter</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide8;
