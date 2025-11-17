import { motion } from 'framer-motion';
import { Gamepad2, Hexagon } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide1 = () => {
  return (
    <SlideContainer slideNumber={1}>
      <div className="text-center max-w-6xl mx-auto">
        {/* Gaming controller icon */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: -20 }}
          animate={{ opacity: 0.3, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute left-10 top-20"
        >
          <Gamepad2 size={120} className="text-purple-500" />
        </motion.div>

        {/* Blockchain cube icon */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 20 }}
          animate={{ opacity: 0.3, x: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute right-10 top-20"
        >
          <Hexagon size={120} className="text-cyan-500" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-orbitron text-6xl md:text-7xl font-bold mb-6
                     bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400
                     bg-clip-text text-transparent
                     leading-tight"
        >
          Blockchain Integration in Gaming Ecosystems
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-12"
        >
          <p className="font-rajdhani text-3xl text-blue-300 mb-2">
            Research Progress Report
          </p>
          <p className="font-rajdhani text-2xl text-cyan-400">
            Semester 1 → Semester 2
          </p>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mb-8"
        >
          <p className="font-inter text-xl text-gray-300 mb-3">
            <span className="text-purple-400 font-semibold">Team:</span>{' '}
            Bharath K, Suraj Shenoy, Avani Singh, Tanushka Jain, Swamy Samartha
          </p>
        </motion.div>

        {/* Institution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="space-y-2"
        >
          <p className="font-rajdhani text-lg text-gray-400">
            Jain University
          </p>
          <p className="font-rajdhani text-lg text-gray-400">
            Department of Computer Science & Engineering
          </p>
          <p className="font-rajdhani text-lg text-blue-400 mt-4">
            November 2025
          </p>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide1;
