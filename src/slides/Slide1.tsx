import { motion } from 'framer-motion';
import { Gamepad2, Hexagon } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide1 = () => {
  return (
    <SlideContainer slideNumber={1}>
      <div className="text-center max-w-6xl mx-auto px-8">
        {/* Gaming controller icon */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: -10 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="absolute left-10 top-20 bg-white border-4 border-black p-4 shadow-brutal"
        >
          <Gamepad2 size={80} strokeWidth={2.5} className="text-black" />
        </motion.div>

        {/* Blockchain cube icon */}
        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 10 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="absolute right-10 top-20 bg-black border-4 border-black p-4 shadow-brutal"
        >
          <Hexagon size={80} strokeWidth={2.5} className="text-white" />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.3 }}
          className="font-space text-5xl md:text-6xl font-black mb-8 uppercase
                     text-black leading-tight tracking-tight brutal-heading"
        >
          Blockchain Integration in Gaming Ecosystems
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5, type: "spring", bounce: 0.4 }}
          className="mb-10 inline-block"
        >
          <div className="brutal-card bg-black px-8 py-4">
            <p className="font-mono text-xl text-white font-bold uppercase tracking-wider">
              Research Progress Report
            </p>
            <p className="font-mono text-lg text-white mt-2">
              Semester 1 → Semester 2
            </p>
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, type: "spring", bounce: 0.3 }}
          className="mb-8"
        >
          <div className="brutal-card bg-white px-6 py-4 inline-block">
            <p className="font-space text-base text-black font-bold uppercase mb-2">
              Team
            </p>
            <p className="font-inter text-sm text-black">
              Bharath K, Suraj Shenoy, Avani Singh, Tanushka Jain, Swamy Samartha
            </p>
          </div>
        </motion.div>

        {/* Institution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, type: "spring", bounce: 0.3 }}
          className="space-y-2"
        >
          <p className="font-space text-base text-black font-bold uppercase">
            Jain University
          </p>
          <p className="font-inter text-sm text-black">
            Department of Computer Science & Engineering
          </p>
          <div className="mt-4 inline-block border-4 border-black px-4 py-2 bg-black">
            <p className="font-mono text-sm text-white font-bold">
              November 2025
            </p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide1;
