'use client';

import { motion } from 'framer-motion';
import { Memory } from './Timeline';

interface MemoryRevealProps {
  memory: Memory;
  onClose: () => void;
}

export default function MemoryReveal({ memory, onClose }: MemoryRevealProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.div
      className="w-full p-8 md:p-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Date */}
      <motion.p variants={itemVariants} className="text-sm font-medium text-pink-600 mb-3">
        {memory.date}
      </motion.p>

      {/* Title */}
      <motion.h2
        variants={itemVariants}
        className="text-3xl md:text-4xl font-light text-gray-800 mb-6 leading-tight"
      >
        {memory.title}
      </motion.h2>

      {/* Divider with heart */}
      <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
        <div className="flex-1 h-px bg-gradient-to-r from-pink-300 to-transparent"></div>
        <span className="text-2xl">💕</span>
        <div className="flex-1 h-px bg-gradient-to-l from-pink-300 to-transparent"></div>
      </motion.div>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="text-lg text-gray-700 leading-relaxed mb-8 font-light"
      >
        {memory.description}
      </motion.p>

      {/* Difficulty indicator */}
      <motion.div variants={itemVariants} className="mb-8">
        <p className="text-sm text-gray-600 mb-2">Emotional Impact</p>
        <div className="flex gap-2">
          {[...Array(memory.difficulty)].map((_, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="text-2xl"
            >
              ⭐
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Close button */}
      <motion.button
        variants={itemVariants}
        onClick={onClose}
        className="w-full py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        Continue Our Story ✨
      </motion.button>
    </motion.div>
  );
}
