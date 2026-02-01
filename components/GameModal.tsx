'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Memory } from './Timeline';
import HeartGame from './HeartGame';
import MemoryReveal from './MemoryReveal';
import FlipCard from './FlipCard';

interface GameModalProps {
  memory: Memory;
  onWin: () => void;
  onClose: () => void;
  isUnlocked: boolean;
}

export default function GameModal({
  memory,
  onWin,
  onClose,
  isUnlocked,
}: GameModalProps) {
  const [showReveal, setShowReveal] = useState(false);

  const handleGameWin = () => {
    onWin();
    setShowReveal(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
      <motion.div
        className="relative w-full max-w-xl max-h-[98vh] overflow-hidden rounded-3xl glassmorphism flex flex-col"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>

          {/* Content - flex grow to fill available space */}
          <div className="flex-1 overflow-auto">
            {isUnlocked ? (
              <FlipCard memory={memory} onClose={onClose} />
            ) : showReveal ? (
              <MemoryReveal memory={memory} onClose={onClose} />
            ) : (
              <HeartGame memory={memory} onWin={handleGameWin} difficulty={memory.difficulty} />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
