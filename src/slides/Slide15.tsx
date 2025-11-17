import { motion } from 'framer-motion';
import { Gamepad2, Hexagon, MessageCircle } from 'lucide-react';
import SlideContainer from '../components/SlideContainer';

const Slide15 = () => {
  return (
    <SlideContainer slideNumber={15}>
      <div className="text-center max-w-5xl mx-auto">
        {/* Merged Gaming + Blockchain Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mb-12 flex justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -left-20 top-0"
            >
              <Hexagon size={80} className="text-cyan-500/50" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute -right-20 top-0"
            >
              <Gamepad2 size={80} className="text-purple-500/50" />
            </motion.div>
            <div className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600
                           flex items-center justify-center">
              <MessageCircle size={64} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Thank You Text */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-orbitron text-7xl md:text-8xl font-bold mb-6
                     bg-gradient-to-r from-purple-400 via-cyan-400 to-green-400
                     bg-clip-text text-transparent"
        >
          Thank You!
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-rajdhani text-4xl text-cyan-300 mb-12"
        >
          Questions & Discussion
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-48 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-10 rounded-full"
        />

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mb-8"
        >
          <p className="font-rajdhani text-xl text-gray-400 mb-3">Research Team</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Bharath K', 'Suraj Shenoy', 'Avani Singh', 'Tanushka Jain', 'Swamy Samartha'].map(
              (name, index) => (
                <motion.span
                  key={name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                  className="bg-gradient-to-r from-purple-900/40 to-blue-900/40
                           border border-purple-500/30 rounded-full
                           px-5 py-2 text-purple-300 font-inter"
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
          transition={{ duration: 0.8, delay: 1.5 }}
          className="space-y-2"
        >
          <p className="font-rajdhani text-2xl text-gray-300">Jain University</p>
          <p className="font-rajdhani text-lg text-gray-400">
            Department of Computer Science & Engineering
          </p>
        </motion.div>

        {/* Particle effects */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: Math.random() * 400 - 200,
              y: Math.random() * 400 - 200,
            }}
            transition={{
              duration: 2,
              delay: 1.8 + Math.random() * 2,
              repeat: Infinity,
              repeatDelay: Math.random() * 3,
            }}
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-purple-400 rounded-full"
          />
        ))}
      </div>
    </SlideContainer>
  );
};

export default Slide15;
