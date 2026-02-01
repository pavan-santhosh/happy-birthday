'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Memory } from './Timeline';
import { RotateCcw } from 'lucide-react';

interface HeartGameProps {
  memory: Memory;
  onWin: () => void;
  difficulty: number;
}

interface FallingHeart {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
}

const GAME_WIDTH = 320;
const GAME_HEIGHT = 350;
const BASKET_WIDTH = 60;
const BASKET_HEIGHT = 40;

export default function HeartGame({
  memory,
  onWin,
  difficulty,
}: HeartGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameActive, setGameActive] = useState(true);
  const heartsRef = useRef<FallingHeart[]>([]);
  const nextIdRef = useRef(0);
  const animationFrameRef = useRef<number>();
  const caughtRef = useRef<Set<string>>(new Set());
  const lastSpawnRef = useRef(Date.now());
  const basketXRef = useRef(GAME_WIDTH / 2 - BASKET_WIDTH / 2);
  const [basketX, setBasketX] = useState(GAME_WIDTH / 2 - BASKET_WIDTH / 2);

  const requiredScore = 6 + difficulty * 2;
  const spawnRate = 400 - difficulty * 60;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const animate = () => {
      // Clear canvas with subtle background
      ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      ctx.fillStyle = 'rgba(251, 207, 232, 0.15)';
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Spawn new hearts at regular intervals
      const now = Date.now();
      if (gameActive && now - lastSpawnRef.current > spawnRate && heartsRef.current.length < 15) {
        lastSpawnRef.current = now;
        const newHeart: FallingHeart = {
          id: `heart-${nextIdRef.current++}`,
          x: Math.random() * (GAME_WIDTH - 40) + 20,
          y: -40,
          vx: (Math.random() - 0.5) * 2.5,
          vy: 1.5 + Math.random() * 1,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.15,
        };
        heartsRef.current.push(newHeart);
      }

      // Update and draw hearts
      const nextHearts: FallingHeart[] = [];
      heartsRef.current.forEach((heart) => {
        // Physics
        heart.vy += 0.25; // Gravity
        heart.vy = Math.min(heart.vy, 6); // Terminal velocity
        heart.x += heart.vx;
        heart.y += heart.vy;
        heart.rotation += heart.rotationSpeed;

        // Horizontal damping and boundaries
        if (heart.x < 0) {
          heart.x = 0;
          heart.vx *= -0.6;
        }
        if (heart.x > GAME_WIDTH) {
          heart.x = GAME_WIDTH;
          heart.vx *= -0.6;
        }

        // Collision detection with basket
        const currentBasketX = basketXRef.current;
        const basketTop = GAME_HEIGHT - BASKET_HEIGHT;
        const basketBottom = GAME_HEIGHT;

        const isColliding =
          heart.x > currentBasketX - 15 &&
          heart.x < currentBasketX + BASKET_WIDTH + 15 &&
          heart.y > basketTop - 5 &&
          heart.y < basketBottom &&
          !caughtRef.current.has(heart.id);

        if (isColliding) {
          caughtRef.current.add(heart.id);
          setScore((prev) => prev + 1);
        }

        // Keep if visible
        if (heart.y < GAME_HEIGHT + 50 && !isColliding) {
          nextHearts.push(heart);
        }
      });

      heartsRef.current = nextHearts;

      // Draw basket with gradient
      const currentBasketX = basketXRef.current;
      const gradient = ctx.createLinearGradient(currentBasketX, GAME_HEIGHT - BASKET_HEIGHT, currentBasketX, GAME_HEIGHT);
      gradient.addColorStop(0, '#ec4899');
      gradient.addColorStop(1, '#be185d');

      // Basket body
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(currentBasketX + 10, GAME_HEIGHT - BASKET_HEIGHT);
      ctx.lineTo(currentBasketX + BASKET_WIDTH - 10, GAME_HEIGHT - BASKET_HEIGHT);
      ctx.quadraticCurveTo(currentBasketX + BASKET_WIDTH, GAME_HEIGHT - BASKET_HEIGHT, currentBasketX + BASKET_WIDTH, GAME_HEIGHT - 15);
      ctx.lineTo(currentBasketX, GAME_HEIGHT - 15);
      ctx.quadraticCurveTo(currentBasketX, GAME_HEIGHT - BASKET_HEIGHT, currentBasketX + 10, GAME_HEIGHT - BASKET_HEIGHT);
      ctx.fill();

      // Basket shine
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.ellipse(currentBasketX + BASKET_WIDTH / 2, GAME_HEIGHT - BASKET_HEIGHT + 5, BASKET_WIDTH / 2.5, 8, 0, 0, Math.PI);
      ctx.fill();

      // Draw hearts with glow effect
      heartsRef.current.forEach((heart) => {
        ctx.save();
        ctx.translate(heart.x, heart.y);
        ctx.rotate(heart.rotation);

        // Glow effect
        ctx.shadowColor = 'rgba(236, 72, 153, 0.4)';
        ctx.shadowBlur = 12;

        ctx.fillStyle = '#ec4899';
        ctx.font = 'bold 26px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♥', 0, 0);

        ctx.restore();
      });

      if (gameActive) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [gameActive, spawnRate]);

  // Handle mouse/touch
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent | TouchEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;

      const newX = ((clientX - rect.left) / rect.width) * GAME_WIDTH;
      basketXRef.current = Math.max(0, Math.min(newX - BASKET_WIDTH / 2, GAME_WIDTH - BASKET_WIDTH));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleMouseMove);
    };
  }, []);

  // Check win condition
  useEffect(() => {
    if (score >= requiredScore && gameActive) {
      setGameActive(false);
      setTimeout(onWin, 800);
    }
  }, [score, requiredScore, gameActive, onWin]);

  const handleReset = () => {
    setScore(0);
    setGameActive(true);
    heartsRef.current = [];
    caughtRef.current.clear();
    nextIdRef.current = 0;
    lastSpawnRef.current = Date.now();
    basketXRef.current = GAME_WIDTH / 2 - BASKET_WIDTH / 2;
  };

  return (
    <div className="w-full h-full flex flex-col p-4">
      <div className="mb-3">
        <h2 className="text-lg font-semibold text-transparent bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text">
          Catch Hearts
        </h2>
        <p className="text-xs text-gray-600 line-clamp-1">{memory.title}</p>
      </div>

      <div className="relative bg-gradient-to-b from-pink-100 via-purple-50 to-pink-100 rounded-2xl overflow-hidden mb-3 border-2 border-pink-200 shadow-md flex-shrink-0">
        <canvas
          ref={canvasRef}
          width={GAME_WIDTH}
          height={GAME_HEIGHT}
          className="w-full h-auto block"
          style={{ display: 'block' }}
        />
      </div>

      <div className="space-y-2 flex-1 overflow-auto">
        <div className="grid grid-cols-3 gap-2 p-2 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-100">
          <div className="text-center">
            <p className="text-xs text-gray-600 font-semibold">Caught</p>
            <p className="text-2xl font-bold text-pink-500">{score}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 font-semibold">Target</p>
            <p className="text-2xl font-bold text-purple-500">{requiredScore}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 font-semibold">Progress</p>
            <motion.div
              className="text-xl font-bold text-pink-500"
              animate={{
                scale: score > 0 ? [1, 1.1, 1] : 1,
              }}
              transition={{ duration: 0.3 }}
            >
              {Math.min(100, Math.round((score / requiredScore) * 100))}%
            </motion.div>
          </div>
        </div>

        <motion.div
          className="w-full h-1 bg-gradient-to-r from-pink-200 to-purple-200 rounded-full overflow-hidden border border-pink-300"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 via-red-400 to-pink-500"
            animate={{
              width: `${Math.min((score / requiredScore) * 100, 100)}%`,
            }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          />
        </motion.div>

        {score >= requiredScore && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="text-center py-2 px-3 bg-gradient-to-r from-emerald-400 to-green-400 rounded-lg text-white font-bold text-sm shadow-md"
          >
            You Won! Memory Unlocked!
          </motion.div>
        )}

        {gameActive && score < requiredScore && (
          <button
            onClick={handleReset}
            className="w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
