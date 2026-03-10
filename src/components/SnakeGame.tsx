import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(BASE_SPEED);

  const directionRef = useRef(direction);
  const gameLoopRef = useRef<number | null>(null);
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const scoreRef = useRef(score);
  const speedRef = useRef(speed);

  // Sync refs with state
  useEffect(() => { snakeRef.current = snake; }, [snake]);
  useEffect(() => { foodRef.current = food; }, [food]);
  useEffect(() => { scoreRef.current = score; }, [score]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
    setSpeed(BASE_SPEED);
  };

  const checkCollision = (head: Point, currentSnake: Point[]) => {
    if (
      head.x < 0 ||
      head.x >= GRID_SIZE ||
      head.y < 0 ||
      head.y >= GRID_SIZE
    ) {
      return true;
    }
    for (let i = 1; i < currentSnake.length; i++) {
      if (head.x === currentSnake[i].x && head.y === currentSnake[i].y) {
        return true;
      }
    }
    return false;
  };

  const gameLoop = useCallback(() => {
    if (isPaused || gameOver) return;

    const currentSnake = snakeRef.current;
    const currentFood = foodRef.current;
    
    const newHead = {
      x: currentSnake[0].x + directionRef.current.x,
      y: currentSnake[0].y + directionRef.current.y,
    };

    if (checkCollision(newHead, currentSnake)) {
      setGameOver(true);
      if (scoreRef.current > highScore) {
        setHighScore(scoreRef.current);
      }
      return;
    }

    const newSnake = [newHead, ...currentSnake];

    if (newHead.x === currentFood.x && newHead.y === currentFood.y) {
      setScore((s) => s + 10);
      setFood(generateFood(newSnake));
      setSpeed((s) => Math.max(50, s - 2));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [isPaused, gameOver, highScore, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !gameOver) {
        setIsPaused((p) => !p);
        return;
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (!isPaused && !gameOver) {
      gameLoopRef.current = window.setInterval(gameLoop, speed);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameLoop, isPaused, gameOver, speed]);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto">
      {/* Score Board */}
      <div className="flex justify-between items-center w-full mb-6 px-6 py-4 bg-black border-2 border-fuchsia-900/50 rounded-none shadow-[4px_4px_0_rgba(217,70,239,0.3)]">
        <div className="flex flex-col">
          <span className="text-[10px] text-fuchsia-500 font-mono tracking-[0.3em] uppercase opacity-80">_DATA_HARVESTED</span>
          <span 
            className="glitch text-cyan-400 text-3xl drop-shadow-[2px_2px_0_rgba(217,70,239,1)]"
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-cyan-400 font-mono tracking-[0.3em] uppercase opacity-80 flex items-center gap-1">
            _PEAK_EFFICIENCY
          </span>
          <span 
            className="glitch text-fuchsia-500 text-3xl drop-shadow-[2px_2px_0_rgba(34,211,238,1)]"
            data-text={highScore.toString().padStart(4, '0')}
          >
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative bg-black border-4 border-cyan-900/50 rounded-none shadow-[8px_8px_0_rgba(34,211,238,0.2)] p-1 overflow-hidden">
        {/* Grid Background */}
        <div 
          className="grid gap-[1px] bg-zinc-900"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(80vw, 400px)',
            height: 'min(80vw, 400px)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const snakeIndex = snake.findIndex((segment) => segment.x === x && segment.y === y);
            const isSnake = snakeIndex !== -1;
            const isHead = snakeIndex === 0;
            const isFood = food.x === x && food.y === y;

            // Calculate trail effect for snake body
            let snakeStyle = {};
            let snakeClass = 'bg-black';
            
            if (isHead) {
              snakeClass = 'bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,1)] z-10 scale-110';
            } else if (isSnake) {
              const intensity = Math.max(0.2, 1 - (snakeIndex / snake.length));
              snakeClass = 'bg-fuchsia-600 z-0';
              snakeStyle = { 
                opacity: intensity,
                boxShadow: `0 0 ${15 * intensity}px rgba(217,70,239,${intensity})`
              };
            } else if (isFood) {
              snakeClass = 'bg-cyan-300 shadow-[0_0_20px_rgba(103,232,249,1)] animate-[ping_1s_infinite] rounded-none scale-50';
            }

            return (
              <div
                key={i}
                className={`w-full h-full transition-all duration-75 ${snakeClass}`}
                style={snakeStyle}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center z-20 border-4 border-fuchsia-600/50">
            {gameOver ? (
              <>
                <h2 className="text-5xl font-black text-fuchsia-600 mb-4 drop-shadow-[4px_4px_0_rgba(34,211,238,1)] tracking-[0.2em] italic uppercase screen-tear">
                  FATAL_ERROR
                </h2>
                <p className="text-cyan-400 font-mono mb-12 tracking-widest uppercase">_RECOVERY_FAILED: {score} UNITS_</p>
                <button
                  onClick={resetGame}
                  className="flex items-center gap-4 px-10 py-4 bg-transparent border-4 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all font-black tracking-[0.3em] uppercase group italic"
                >
                  <RotateCcw size={28} className="group-hover:-rotate-180 transition-transform duration-500" /> _REBOOT_
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black text-cyan-400 mb-12 drop-shadow-[4px_4px_0_rgba(217,70,239,1)] tracking-[0.4em] uppercase italic">
                  INITIALIZE?
                </h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-4 px-12 py-6 bg-fuchsia-600 text-black hover:bg-cyan-400 transition-all font-black tracking-[0.5em] uppercase italic group"
                >
                  <Play size={32} fill="currentColor" className="group-hover:scale-125 transition-transform" /> _EXECUTE_
                </button>
                <p className="text-fuchsia-900 font-mono text-[10px] mt-12 tracking-[0.2em] uppercase">_WAITING_FOR_SEQUENCE_INPUT_</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
