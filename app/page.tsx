'use client';

import { useState } from 'react';
import Landing from '@/components/Landing';
import Timeline from '@/components/Timeline';
import Celebration from '@/components/Celebration';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'timeline' | 'celebration'>('landing');

  const handleStart = () => {
    setCurrentPage('timeline');
  };

  const handleCelebration = () => {
    setCurrentPage('celebration');
  };

  const handleBackToTimeline = () => {
    setCurrentPage('timeline');
  };

  return (
    <main className="min-h-screen overflow-hidden">
      {currentPage === 'landing' && <Landing onStart={handleStart} />}
      {currentPage === 'timeline' && (
        <Timeline onCelebrate={handleCelebration} />
      )}
      {currentPage === 'celebration' && (
        <Celebration onBack={handleBackToTimeline} />
      )}
    </main>
  );
}
