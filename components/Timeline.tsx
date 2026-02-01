'use client';

import React from "react"

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import MemoryCard from './MemoryCard';
import GameModal from './GameModal';
import FloatingHearts from './FloatingHearts';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TimelineProps {
  onCelebrate: () => void;
}

export interface Memory {
  id: number;
  date: string;
  title: string;
  description: string;
  locked: boolean;
  difficulty: number;
}

const memories: Memory[] = [
  {
    id: 1,
    date: '02 Feb 2003',
    title: 'The Day You Came Into This World',
    description: 'The day you came into this world — so cute, so adorable, and unknowingly important to my life.',
    locked: true,
    difficulty: 1,
  },
  {
    id: 2,
    date: '15 Feb 2021',
    title: 'Our First Offline Date',
    description: 'Our first offline college day. We finally met and saw each other properly for the first time.',
    locked: true,
    difficulty: 2,
  },
  {
    id: 3,
    date: '23 Feb 2021',
    title: 'The Magical Day',
    description: 'The magical day. You standing outside the hostel. I was wearing a blue and black shirt with retro shorts, my ID wrapped in my hands — my iconic look.',
    locked: true,
    difficulty: 2,
  },
  {
    id: 4,
    date: '04 Mar 2021',
    title: 'Badminton & Laughter',
    description: 'The day we played badminton together. The cork got stuck in the tree, and we laughed more than we played.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 5,
    date: '08 Mar 2021',
    title: 'Our First Bus Ride',
    description: 'The first time we got on the hostel bus together. We didn\'t really know each other then.',
    locked: true,
    difficulty: 2,
  },
  {
    id: 6,
    date: '13 Mar 2021',
    title: 'Your Phone Number',
    description: 'The day I asked for your phone for the first time. My amazing iPhone didn\'t even have a scanner.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 7,
    date: '14 Mar 2021',
    title: 'Our First Call',
    description: 'The day I called you for the very first time.',
    locked: true,
    difficulty: 2,
  },
  {
    id: 8,
    date: '18 Mar 2021',
    title: 'The Day You Trusted Me',
    description: 'The day you trusted me.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 9,
    date: 'Mar - Sept 2021',
    title: 'Waiting for Your Call',
    description: 'The days we waited for each other\'s calls.',
    locked: true,
    difficulty: 4,
  },
  {
    id: 10,
    date: '13 Sept 2021',
    title: 'We Met Again',
    description: 'The day we met again at 4 PM. I was wearing an Amrutanjan shirt.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 11,
    date: '29 Sept 2021',
    title: 'Our First Photo',
    description: 'The day we took our first photo together — with Sneha.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 12,
    date: '30 Sept 2021',
    title: 'Our First Outing',
    description: 'Our first outing as friends. We watched a James Bond movie. You offered me your drink but I took Sneha\'s instead. I pressed you in the auto with my legs. Me in black, you in white.',
    locked: true,
    difficulty: 4,
  },
  {
    id: 13,
    date: '28 Oct 2021',
    title: 'An Evening Together',
    description: 'The evening we spent together. I was wearing a grey Adidas shirt.',
    locked: true,
    difficulty: 3,
  },
  {
    id: 14,
    date: '29 Oct 2021',
    title: 'Our First Hug',
    description: 'The day we hugged for the first time.',
    locked: true,
    difficulty: 4,
  },
  {
    id: 15,
    date: '15 Nov 2021',
    title: 'You Returned to College',
    description: 'The day you returned to college. I realised you had fallen for me when you saw me in a blue shirt near the old ECE block. That same day, Madhuri started seeing me.',
    locked: true,
    difficulty: 4,
  },
  {
    id: 16,
    date: '16 Nov 2021',
    title: 'Your Indirect Proposal',
    description: 'The night you indirectly proposed to me.',
    locked: true,
    difficulty: 4,
  },
  {
    id: 17,
    date: '22 Nov 2021',
    title: 'A Fun Proposal',
    description: 'The day you proposed — for fun.',
    locked: true,
    difficulty: 5,
  },
  {
    id: 18,
    date: '23 Nov 2021',
    title: 'Our D-Day',
    description: 'Our D-Day. We both wore red. I struggled to tell you that you were my crush. Later, on the canteen bench, our relationship became official.',
    locked: true,
    difficulty: 5,
  },
];

export default function Timeline({ onCelebrate }: TimelineProps) {
  const [unlockedMemories, setUnlockedMemories] = useState<Set<number>>(new Set());
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [showGame, setShowGame] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const handleGameWin = (memoryId: number) => {
    setUnlockedMemories((prev) => new Set(prev).add(memoryId));
    setShowGame(false);
  };

  const handleMemoryClick = (memory: Memory) => {
    // Always open the modal for a memory click. If the memory is locked,
    // the GameModal will show the game; if it's unlocked, it will show the
    // FlipCard (full story).
    setSelectedMemory(memory);
    setShowGame(true);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const scrollPercentage = (element.scrollLeft / (element.scrollWidth - element.clientWidth)) * 100;
    setScrollProgress(scrollPercentage);
    
    setCanScrollLeft(element.scrollLeft > 0);
    setCanScrollRight(element.scrollLeft < element.scrollWidth - element.clientWidth - 10);
  };

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    
    const scrollAmount = 320;
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const allUnlocked = unlockedMemories.size === memories.length;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50 overflow-hidden">
      <FloatingHearts count={20} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 pt-8 px-6 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-light mb-2">
          <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
            Our Journey
          </span>
        </h1>
        <p className="text-gray-600 mb-4">
          Unlock {unlockedMemories.size} of {memories.length} memories
        </p>

        {/* Progress bar */}
        <div className="max-w-md mx-auto h-2 bg-white/40 rounded-full overflow-hidden backdrop-blur-sm mb-8">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 to-red-500"
            animate={{
              width: `${(unlockedMemories.size / memories.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {allUnlocked && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onCelebrate}
            className="px-6 py-3 bg-gradient-to-r from-amber-400 to-yellow-400 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 mb-4"
          >
            Celebrate with Me!
          </motion.button>
        )}
      </motion.div>

      {/* Timeline Container with Navigation */}
      <div className="relative z-10 px-4 pb-8">
        <div className="relative group">
          {/* Left scroll button */}
          <motion.button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg hover:scale-110"
            animate={{ opacity: canScrollLeft ? 1 : 0.3 }}
            disabled={!canScrollLeft}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* Scrollable container */}
          <div
            ref={scrollContainerRef}
            className="overflow-x-auto scroll-smooth pb-4 mb-6 px-12"
            onScroll={handleScroll}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <style>{`
              div::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <div className="flex gap-4 min-w-max pb-2">
              {memories.map((memory, index) => (
                <motion.div
                  key={memory.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleMemoryClick(memory)}
                >
                  <MemoryCard
                    memory={memory}
                    isUnlocked={unlockedMemories.has(memory.id)}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right scroll button */}
          <motion.button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg hover:scale-110"
            animate={{ opacity: canScrollRight ? 1 : 0.3 }}
            disabled={!canScrollRight}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Visual Timeline Bar */}
        <div className="mx-12 pt-4">
          <div className="relative h-2 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-full overflow-hidden border border-pink-200 shadow-sm">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 via-red-400 to-pink-500 shadow-md"
              animate={{
                width: `${scrollProgress}%`,
              }}
              transition={{ type: 'spring', stiffness: 60, damping: 20 }}
            />
          </div>
          <div className="flex justify-between mt-2 px-1 text-xs text-gray-500 font-medium">
            <span>Start</span>
            <span>{Math.round(scrollProgress)}%</span>
            <span>End</span>
          </div>
        </div>
      </div>

      {/* Game Modal */}
      {showGame && selectedMemory && (
        <GameModal
          memory={selectedMemory}
          onWin={() => handleGameWin(selectedMemory.id)}
          onClose={() => setShowGame(false)}
          isUnlocked={unlockedMemories.has(selectedMemory.id)}
        />
      )}
    </div>
  );
}
