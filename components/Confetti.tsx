'use client';

import { motion } from 'framer-motion';

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
  color: string;
  emoji: string;
}

export default function Confetti() {
  const confetti: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 3 + Math.random() * 2,
    rotation: Math.random() * 720,
    color: ['pink', 'red', 'purple', 'yellow', 'blue'][Math.floor(Math.random() * 5)],
    emoji: ['💕', '🎉', '✨', '🌹', '💝', '🎊', '💖', '🎈'][Math.floor(Math.random() * 8)],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none">
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute text-2xl md:text-3xl"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
          }}
          animate={{
            y: window.innerHeight + 50,
            x: (Math.random() - 0.5) * 200,
            rotate: piece.rotation,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeIn',
          }}
        >
          {piece.emoji}
        </motion.div>
      ))}
    </div>
  );
}
