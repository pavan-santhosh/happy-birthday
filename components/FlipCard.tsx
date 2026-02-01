'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Memory } from './Timeline';

interface FlipCardProps {
  memory: Memory;
  onClose: () => void;
}

export default function FlipCard({ memory, onClose }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 pt-16">
      {/* 3D Flip Card Container */}
      <div className="flex-1 flex items-center justify-center w-full max-w-md" style={{ perspective: '1000px' }}>
        <motion.div
          className="w-full aspect-[3/4] relative cursor-pointer"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 100, damping: 15 }}
          style={{
            transformStyle: 'preserve-3d',
          }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front of card */}
          <motion.div
            className="absolute inset-0 rounded-3xl p-8 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 border-2 border-pink-200 flex flex-col justify-between shadow-xl"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
          >
            {/* Date */}
            <div>
              <p className="text-sm font-medium text-pink-600 mb-3 opacity-75">
                {memory.date}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                {memory.title}
              </h3>
            </div>

            {/* Center icon */}
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="flex justify-center text-7xl"
            >
              ❤️
            </motion.div>

            {/* Bottom text */}
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                Click to reveal the story
              </p>
              <div className="flex gap-1 justify-center">
                {[...Array(memory.difficulty)].map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Back of card */}
          <motion.div
            className="absolute inset-0 rounded-3xl p-8 bg-gradient-to-br from-pink-500 via-red-400 to-purple-500 flex flex-col justify-between shadow-xl overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            {/* Decorative blur circles */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/15 rounded-full blur-3xl" />
              <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 leading-tight">
                {memory.title}
              </h3>

              <p className="text-white/95 text-sm leading-relaxed flex-1 overflow-y-auto pr-3 mb-3 font-medium">
                {memory.description}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFlipped(false);
                }}
                className="w-full py-2 px-3 bg-white/25 hover:bg-white/35 text-white rounded-xl font-semibold text-sm transition-all duration-300 backdrop-blur-md border border-white/40"
              >
                Flip back
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Click hint at bottom */}
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-center text-xs text-gray-600 font-medium mt-4 pointer-events-none"
      >
        {isFlipped ? 'Flip back to front →' : '← Click card to flip'}
      </motion.div>
    </div>
  );
}
