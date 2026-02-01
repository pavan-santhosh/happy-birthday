'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FloatingHeartsProps {
  count?: number;
}

export default function FloatingHearts({ count = 10 }: FloatingHeartsProps) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    delay: Math.random() * 2,
    duration: 6 + Math.random() * 4,
    xOffset: Math.random() * 100 - 50,
    size: Math.random() * 20 + 10,
  }));

  return (
    <>
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="fixed pointer-events-none"
          style={{
            left: `${50 + heart.xOffset}%`,
            top: '-50px',
          }}
          animate={{
            y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 100,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Heart
            className="text-pink-400 fill-pink-400"
            size={heart.size}
            strokeWidth={1.5}
          />
        </motion.div>
      ))}
    </>
  );
}
