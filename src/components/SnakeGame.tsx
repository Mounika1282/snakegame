import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';
import { Point, Direction } from '../types';
import { RotateCcw, Play, Pause, AlertTriangle } from 'lucide-react';

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('neon-snake-high-score');
    return saved ? parseInt(saved, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem('neon-snake-high-score', highScore.toString());
  }, [highScore]);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some((segment) => segment.x === newFood.x && segment.y === newFood.y);
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prev) => {
      const head = prev[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prev.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prev;
      }

      const newSnake = [newHead, ...prev];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background Grid
    ctx.strokeStyle = 'rgba(0, 242, 255, 0.15)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
       ctx.beginPath();
       ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height);
       ctx.stroke();
       ctx.beginPath();
       ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize);
       ctx.stroke();
    }

    // Snake rendering with "offset glitch"
    snake.forEach((segment) => {
      const x = segment.x * cellSize;
      const y = segment.y * cellSize;
      
      // Magenta Ghost
      ctx.fillStyle = '#ff00ff';
      ctx.fillRect(x + 3, y + 2, cellSize - 4, cellSize - 4);
      
      // Cyan Main
      ctx.fillStyle = '#00f2ff';
      ctx.fillRect(x + 1, y + 1, cellSize - 4, cellSize - 4);
    });

    // Food rendering (Digital Pulse)
    const time = Date.now() / 200;
    const pulse = Math.sin(time) * 2;
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 4 - pulse/2,
      food.y * cellSize + 4 - pulse/2,
      cellSize - 8 + pulse,
      cellSize - 8 + pulse
    );
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div id="game-container" className="flex flex-col items-center gap-8 p-10 bg-black border-2 border-[#00f2ff] shadow-[0_0_30px_rgba(0,242,255,0.15)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff00ff] to-transparent animate-pulse" />
      
      <div className="flex w-full justify-between items-end">
        <div className="flex flex-col">
          <span className="text-[10px] font-pixel text-[#ff00ff] mb-1">SCR.REGISTRY</span>
          <motion.div key={score} initial={{ x: -5 }} animate={{ x: 0 }} className="text-6xl font-black text-[#00f2ff] tracking-tighter leading-none glitch">
            {score.toString().padStart(4, '0')}
          </motion.div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-pixel text-zinc-500 mb-1 tracking-widest">HIGHEST_RECORD</span>
          <span className="text-2xl font-bold text-white/40">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative border-4 border-[#00f2ff]/20">
        <canvas ref={canvasRef} width={400} height={400} className="bg-[#050505] block" />
        
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center bg-black/90 backdrop-blur-md"
            >
              <div className="border-2 border-[#ff00ff] p-8 flex flex-col items-center gap-6 max-w-[80%]">
                {isGameOver ? (
                  <>
                    <div className="flex items-center gap-3 text-[#ff00ff]">
                      <AlertTriangle className="w-8 h-8 animate-bounce" />
                      <h2 className="text-3xl font-black uppercase glitch tracking-tighter">DATA_CORRUPTION</h2>
                    </div>
                    <p className="text-zinc-500 text-[10px] text-center font-mono uppercase tracking-widest">Head collision detected. Re-initializing biological core...</p>
                    <button id="restart-button" onClick={resetGame} className="ui-button ui-button-magenta w-full">
                      REBOOT_INST
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-3xl font-black text-[#00f2ff] uppercase glitch tracking-tighter">SUSPENDED</h2>
                    <p className="text-zinc-500 text-[10px] text-center font-mono">IDLE_STATE_TRIGGERED. <br/> PRESS SPACE TO RESUME EXECUTION.</p>
                    <button id="resume-button" onClick={() => setIsPaused(false)} className="w-20 h-20 border-2 border-[#00f2ff] text-[#00f2ff] flex items-center justify-center hover:bg-[#00f2ff] hover:text-black transition-all">
                      <Play className="w-10 h-10 fill-current ml-1" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full h-12">
        <div className="border border-zinc-800 flex items-center justify-center gap-3 text-[9px] font-pixel text-zinc-500">
           <div className="w-1.5 h-1.5 bg-[#00f2ff] animate-pulse" /> [MOV: ARROWS]
        </div>
        <div className="border border-zinc-800 flex items-center justify-center gap-3 text-[9px] font-pixel text-zinc-500">
           <div className="w-1.5 h-1.5 bg-[#ff00ff] animate-pulse" /> [ACT: SPACE]
        </div>
      </div>
    </div>
  );
};
