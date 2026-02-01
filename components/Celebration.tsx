'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from './Confetti';

interface CelebrationProps {
  onBack: () => void;
}

export default function Celebration({ onBack }: CelebrationProps) {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-amber-50 via-pink-50 to-red-50 flex items-center justify-center">
      {showConfetti && <Confetti />}

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        {/* Main heading */}
        <motion.div variants={itemVariants} className="mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-8xl md:text-9xl mb-4"
          >
            🎉
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-light mb-4">
            <span className="bg-gradient-to-r from-amber-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Happy Birthday!
            </span>
          </h1>
        </motion.div>

        {/* Celebration message */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-xl md:text-2xl text-gray-700 mb-4 leading-relaxed font-light">
            Thank you for being the most wonderful part of my life.
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            Every moment with you is a treasure, and today we celebrate you. 💝
          </p>
        </motion.div>

        {/* Love letter */}
        <motion.div
          variants={itemVariants}
          className="mb-8 glassmorphism rounded-2xl p-8 max-w-2xl mx-auto"
        >
          <p className="text-lg text-gray-800 leading-relaxed mb-6 font-light">
            This is just a small birthday present — a tiny way of saying how special you are to me.
            Every special moment of our life is collected here.
            Other stories are coming soon… for all our future birthdays.
          </p>
          <p className="text-2xl text-pink-500 font-light">
            Forever yours,
          </p>
          <p className="text-3xl mt-2">💕</p>
        </motion.div>

        {/* Highlights */}
        <motion.div variants={itemVariants} className="mb-8 space-y-4">
          <div className="flex justify-center gap-6 flex-wrap">
            <div className="text-center">
              <p className="text-3xl mb-2">📸</p>
              <p className="text-sm text-gray-600">18 Memories</p>
            </div>
            <div className="text-center">
              <p className="text-3xl mb-2">💬</p>
              <p className="text-sm text-gray-600">Countless Conversations</p>
            </div>
            <div className="text-center">
              <p className="text-3xl mb-2">🎭</p>
              <p className="text-sm text-gray-600">Infinite Moments</p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={onBack}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Relive Our Story 🔄
          </button>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="px-8 py-4 glassmorphism text-gray-700 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Share the Love 📤
          </a>
        </motion.div>

        {/* Closing wish */}
        <motion.div
          variants={itemVariants}
          className="mt-12 text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl mb-4"
          >
            💕✨🌹
          </motion.div>
          <p className="text-gray-600 italic">
            "In every love story, you are my favorite chapter."
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
