'use client';

import { motion } from 'framer-motion';
import { Lock, Unlock } from 'lucide-react';
import { Memory } from './Timeline';

interface MemoryCardProps {
  memory: Memory;
  isUnlocked: boolean;
}

export default function MemoryCard({ memory, isUnlocked }: MemoryCardProps) {
  return (
    <motion.div
      whileHover={isUnlocked ? { scale: 1.05, y: -5 } : { scale: 1.02 }}
      className="flex-shrink-0"
    >
      <div
        className={`
          w-64 h-80 rounded-2xl p-6 cursor-pointer relative overflow-hidden
          transition-all duration-300 group
          ${
            isUnlocked
              ? 'glassmorphism'
              : 'bg-gradient-to-br from-gray-200/40 to-gray-300/30 backdrop-blur-xl border border-gray-300/30'
          }
        `}
      >
        {/* Animated background gradient for unlocked cards */}
        {isUnlocked && (
          <div className="absolute inset-0 bg-gradient-to-br from-pink-200/20 via-purple-200/20 to-blue-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        )}

        <div className="relative z-10 h-full flex flex-col justify-between">
          {/* Date */}
          <div>
            <p className="text-sm font-medium text-purple-600 mb-2 opacity-75">
              {memory.date}
            </p>
            <h3 className="text-xl font-medium text-gray-800 mb-2 leading-tight">
              {memory.title}
            </h3>
          </div>

          {/* Center content */}
          <div className="flex justify-center items-center">
            {isUnlocked ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-5xl"
              >
                💕
              </motion.div>
            ) : (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Lock className="w-10 h-10 text-gray-400" />
              </motion.div>
            )}
          </div>

          {/* Bottom content */}
          <div className="text-right">
            <p className="text-xs text-gray-600 mb-2">
              {isUnlocked ? 'Click to see full story →' : 'Play the game to unlock'}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex gap-1">
                {[...Array(memory.difficulty)].map((_, i) => (
                  <span key={i} className="text-sm">⭐</span>
                ))}
              </div>
              {isUnlocked && (
                <Unlock className="w-4 h-4 text-green-500" />
              )}
            </div>
          </div>
        </div>

        {/* Shine effect */}
        {isUnlocked && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-500 pointer-events-none" />
        )}
      </div>
    </motion.div>
  );
}
