import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling when playing
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Escape') {
        if (!isGameOver) {
          setIsPaused(prev => !prev);
        }
        return;
      }

      if (isPaused || isGameOver) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (currentDir.y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
          if (currentDir.y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
          if (currentDir.x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
          if (currentDir.x === 0) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = { x: head.x + currentDir.x, y: head.y + currentDir.y };

        // Check boundaries
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const speed = Math.max(50, 150 - Math.floor(score / 50) * 10); // speeds up slightly
    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [isPaused, isGameOver, food, generateFood, score]);

  useEffect(() => {
    if (isGameOver && score > highScore) {
      setHighScore(score);
    }
  }, [isGameOver, score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] px-2 text-cyan-400 font-mono text-xl drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
        <div>SCORE: {score.toString().padStart(4, '0')}</div>
        <div>HIGH: {highScore.toString().padStart(4, '0')}</div>
      </div>

      <div className="relative bg-zinc-900 border-2 border-cyan-500/50 p-2 rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.2)]">
        <div 
          className="bg-[#050505] border border-zinc-800 relative overflow-hidden rounded-lg mx-auto"
          style={{
            width: `${GRID_SIZE * 20}px`,
            height: `${GRID_SIZE * 20}px`,
          }}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 z-0" style={{
            backgroundImage: 'linear-gradient(to right, rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.05) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}></div>

          {/* Food */}
          <div
            className="absolute bg-fuchsia-500 rounded-sm shadow-[0_0_15px_rgba(217,70,239,1)] z-10"
            style={{
              width: '18px',
              height: '18px',
              left: `${food.x * 20 + 1}px`,
              top: `${food.y * 20 + 1}px`,
            }}
          />

          {/* Snake */}
          {snake.map((segment, idx) => {
            const isHead = idx === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${idx}`}
                className="absolute transition-all duration-[20ms] ease-linear"
                style={{
                  width: '18px',
                  height: '18px',
                  left: `${segment.x * 20 + 1}px`,
                  top: `${segment.y * 20 + 1}px`,
                  backgroundColor: isHead ? '#22d3ee' : '#06b6d4',
                  borderRadius: isHead ? '4px' : '2px',
                  boxShadow: isHead ? '0 0 15px rgba(34,211,238,0.9)' : '0 0 8px rgba(6,182,212,0.4)',
                  zIndex: 20 - idx,
                  opacity: 1 - (idx * 0.05 < 0.6 ? idx * 0.05 : 0.6) // fade out tail slightly
                }}
              />
            );
          })}

          {/* Overlays */}
          {(isGameOver || isPaused) && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center z-30">
              {isGameOver ? (
                <>
                  <h2 className="text-4xl font-black tracking-widest text-rose-500 mb-2 drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]">GAME OVER</h2>
                  <p className="text-zinc-300 font-mono mb-8text-lg bg-black/50 px-4 py-1 rounded">Final Score: {score}</p>
                  <button
                    onClick={resetGame}
                    className="mt-6 flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-[0_0_20px_rgba(34,211,238,0.6)] transition-all transform hover:scale-105 active:scale-95"
                  >
                    <RotateCcw size={20} />
                    PLAY AGAIN
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold tracking-wider rounded-lg shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all transform hover:scale-105 active:scale-95 group"
                >
                  <Play size={24} className="fill-current group-hover:scale-110 transition-transform" />
                  START GAME
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="text-zinc-500 text-sm font-mono text-center leading-relaxed">
        Use <kbd className="bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 text-xs rounded text-zinc-300 font-sans shadow">W</kbd> <kbd className="bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 text-xs rounded text-zinc-300 font-sans shadow">A</kbd> <kbd className="bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 text-xs rounded text-zinc-300 font-sans shadow">S</kbd> <kbd className="bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 text-xs rounded text-zinc-300 font-sans shadow">D</kbd> or <span className="font-sans">Arrows</span> to move
        <br/>
        Press <kbd className="bg-zinc-800 border border-zinc-700 px-2 py-0.5 text-xs rounded text-zinc-300 font-sans shadow mx-1">SPACE</kbd> to pause/resume
      </div>
    </div>
  );
}
