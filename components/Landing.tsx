'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts';
import { Volume2, VolumeX } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

export default function Landing({ onStart }: LandingProps) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Serve the mp3 via a lightweight server route so we don't need to import
    // it into the client bundle (avoids bundler/module-type issues).
    const audio = new Audio('/api/song');
    audio.loop = true;
    audio.volume = 0.3;
    setAudioElement(audio);

    return () => {
      audio.pause();
    };
  }, []);

  const toggleMusic = () => {
    if (audioElement) {
      if (isMusicPlaying) {
        audioElement.pause();
      } else {
        audioElement.play();
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center">
      <FloatingHearts count={15} />

      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-2xl"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <div className="text-6xl md:text-7xl font-light tracking-tight mb-2">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-red-500 bg-clip-text text-transparent">
              Our Story
            </span>
          </div>
          <div className="text-3xl md:text-4xl font-light text-purple-600 mb-4">
            Catch the Love
          </div>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed font-light"
        >
          A journey through the precious moments we've shared together.
          <br />
          Happy Birthday to the love of my life. 💕
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
        >
          <button
            onClick={onStart}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 glassmorphism"
          >
            Start Our Story ✨
          </button>

          <button
            onClick={toggleMusic}
            className="p-3 rounded-full glassmorphism hover:bg-white/50 transition-all duration-300"
            aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-6 h-6 text-pink-500" />
            ) : (
              <VolumeX className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-2"
        >
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              className="text-2xl"
            >
              💕
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
