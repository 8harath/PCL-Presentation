import { motion } from 'framer-motion';
import { Gamepad2, Hexagon, MessageCircle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide15 = () => {
  return (
    <SlideContainer slideNumber={15}>
      <div className="text-center max-w-5xl mx-auto px-8">
        {/* Icon decorations */}
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: -10 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="absolute left-10 top-20 bg-white border-4 border-black p-4 shadow-brutal"
        >
          <Gamepad2 size={60} strokeWidth={2.5} className="text-black" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100, rotate: 10 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
          className="absolute right-10 top-20 bg-black border-4 border-black p-4 shadow-brutal"
        >
          <Hexagon size={60} strokeWidth={2.5} className="text-white" />
        </motion.div>

        {/* Central icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.4 }}
          className="mb-12 flex justify-center"
        >
          <div className="w-32 h-32 border-4 border-black bg-black flex items-center justify-center shadow-brutal">
            <MessageCircle size={64} strokeWidth={2.5} className="text-white" />
          </div>
        </motion.div>

        {/* Thank You Text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: "spring", bounce: 0.3 }}
          className="font-space text-7xl md:text-8xl font-black mb-8 uppercase
                     text-black brutal-heading"
        >
          Thank You!
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, type: "spring", bounce: 0.3 }}
          className="font-mono text-3xl text-black mb-12 uppercase font-bold"
        >
          Questions & Discussion
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9, type: "spring", bounce: 0.3 }}
          className="w-48 h-2 bg-black border-4 border-black mx-auto mb-10 shadow-brutal"
        />

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, type: "spring", bounce: 0.3 }}
          className="mb-8"
        >
          <p className="font-space text-lg text-black mb-4 uppercase font-bold">Research Team</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Bharath K', 'Suraj Shenoy', 'Avani Singh', 'Tanushka Jain', 'Swamy Samartha'].map(
              (name, index) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.3 + index * 0.1, type: "spring", bounce: 0.4 }}
                  className="bg-white border-4 border-black px-5 py-2 text-black font-inter font-bold shadow-brutal"
                >
                  {name}
                </motion.span>
              )
            )}
          </div>
        </motion.div>

        {/* Institution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8, type: "spring", bounce: 0.3 }}
          className="space-y-2"
        >
          <p className="font-space text-2xl text-black font-bold uppercase">Jain University</p>
          <p className="font-inter text-base text-black">
            Department of Computer Science & Engineering
          </p>
          <div className="mt-4 inline-block border-4 border-black px-4 py-2 bg-black shadow-brutal">
            <p className="font-mono text-sm text-white font-bold">
              November 2025
            </p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

export default Slide15;
