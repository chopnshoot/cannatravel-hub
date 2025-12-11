import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

const FatGuyBurgerGame = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const gameStateRef = useRef({
    player: { x: 1, y: 1, direction: 0 },
    ghosts: [
      { x: 13, y: 1, direction: 0, color: '#FF0000' },
      { x: 1, y: 13, direction: 1, color: '#00FFFF' },
      { x: 13, y: 13, direction: 2, color: '#FFB8FF' },
    ],
    burgers: [] as { x: number; y: number }[],
    score: 0,
    animationFrame: 0,
    lastMove: 0,
    keys: { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false },
  });

  const CELL_SIZE = 30;
  const COLS = 15;
  const ROWS = 15;
  const MOVE_SPEED = 200;

  // Maze: 0 = wall, 1 = path with burger, 2 = path (empty)
  const maze = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ];

  const initBurgers = () => {
    const burgers: { x: number; y: number }[] = [];
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (maze[y][x] === 1) {
          burgers.push({ x, y });
        }
      }
    }
    return burgers;
  };

  const drawFatGuy = (ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) => {
    const centerX = x * CELL_SIZE + CELL_SIZE / 2;
    const centerY = y * CELL_SIZE + CELL_SIZE / 2;
    const radius = CELL_SIZE / 2 - 3;

    // Body
    ctx.fillStyle = '#FFA500';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

    // Mouth animation
    const mouthSize = Math.abs(Math.sin(frame * 0.2)) * 0.3 + 0.1;
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, mouthSize * Math.PI, (2 - mouthSize) * Math.PI);
    ctx.lineTo(centerX, centerY);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(centerX - 5, centerY - 5, 2, 0, Math.PI * 2);
    ctx.arc(centerX + 5, centerY - 5, 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawBurger = (ctx: CanvasRenderingContext2D, x: number, y: number) => {
    const centerX = x * CELL_SIZE + CELL_SIZE / 2;
    const centerY = y * CELL_SIZE + CELL_SIZE / 2;

    // Bun top
    ctx.fillStyle = '#D2691E';
    ctx.fillRect(centerX - 4, centerY - 6, 8, 3);

    // Lettuce
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(centerX - 5, centerY - 3, 10, 2);

    // Patty
    ctx.fillStyle = '#8B4513';
    ctx.fillRect(centerX - 5, centerY - 1, 10, 3);

    // Bun bottom
    ctx.fillStyle = '#D2691E';
    ctx.fillRect(centerX - 4, centerY + 2, 8, 3);
  };

  const drawGhost = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
    const centerX = x * CELL_SIZE + CELL_SIZE / 2;
    const centerY = y * CELL_SIZE + CELL_SIZE / 2;
    const radius = CELL_SIZE / 2 - 3;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 0, false);
    ctx.lineTo(centerX + radius, centerY + radius);
    ctx.lineTo(centerX + radius / 2, centerY + radius - 3);
    ctx.lineTo(centerX, centerY + radius);
    ctx.lineTo(centerX - radius / 2, centerY + radius - 3);
    ctx.lineTo(centerX - radius, centerY + radius);
    ctx.closePath();
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(centerX - 4, centerY - 2, 3, 0, Math.PI * 2);
    ctx.arc(centerX + 4, centerY - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0000FF';
    ctx.beginPath();
    ctx.arc(centerX - 3, centerY - 2, 1.5, 0, Math.PI * 2);
    ctx.arc(centerX + 5, centerY - 2, 1.5, 0, Math.PI * 2);
    ctx.fill();
  };

  const canMove = (x: number, y: number): boolean => {
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
    return maze[y][x] !== 0;
  };

  const moveGhosts = () => {
    const state = gameStateRef.current;
    state.ghosts.forEach((ghost) => {
      const directions = [
        { dx: 0, dy: -1 }, // up
        { dx: 0, dy: 1 },  // down
        { dx: -1, dy: 0 }, // left
        { dx: 1, dy: 0 },  // right
      ];

      // Try to move towards player 30% of the time
      if (Math.random() < 0.3) {
        const dx = state.player.x - ghost.x;
        const dy = state.player.y - ghost.y;

        if (Math.abs(dx) > Math.abs(dy)) {
          ghost.direction = dx > 0 ? 3 : 2;
        } else {
          ghost.direction = dy > 0 ? 1 : 0;
        }
      }

      const dir = directions[ghost.direction];
      const newX = ghost.x + dir.dx;
      const newY = ghost.y + dir.dy;

      if (canMove(newX, newY)) {
        ghost.x = newX;
        ghost.y = newY;
      } else {
        ghost.direction = Math.floor(Math.random() * 4);
      }
    });
  };

  const checkCollisions = () => {
    const state = gameStateRef.current;

    // Check burger collection
    const burgerIndex = state.burgers.findIndex(
      (b) => b.x === state.player.x && b.y === state.player.y
    );
    if (burgerIndex !== -1) {
      state.burgers.splice(burgerIndex, 1);
      state.score += 10;
      setScore(state.score);

      if (state.burgers.length === 0) {
        setGameWon(true);
      }
    }

    // Check ghost collision
    const hitGhost = state.ghosts.some(
      (g) => g.x === state.player.x && g.y === state.player.y
    );
    if (hitGhost) {
      setGameOver(true);
    }
  };

  const gameLoop = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = gameStateRef.current;

    if (gameOver || gameWon) return;

    const now = Date.now();

    // Move player
    if (now - state.lastMove > MOVE_SPEED) {
      if (state.keys.ArrowUp) {
        const newY = state.player.y - 1;
        if (canMove(state.player.x, newY)) {
          state.player.y = newY;
          state.lastMove = now;
        }
      } else if (state.keys.ArrowDown) {
        const newY = state.player.y + 1;
        if (canMove(state.player.x, newY)) {
          state.player.y = newY;
          state.lastMove = now;
        }
      } else if (state.keys.ArrowLeft) {
        const newX = state.player.x - 1;
        if (canMove(newX, state.player.y)) {
          state.player.x = newX;
          state.lastMove = now;
        }
      } else if (state.keys.ArrowRight) {
        const newX = state.player.x + 1;
        if (canMove(newX, state.player.y)) {
          state.player.x = newX;
          state.lastMove = now;
        }
      }

      moveGhosts();
      checkCollisions();
    }

    // Draw
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw maze
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (maze[y][x] === 0) {
          ctx.fillStyle = '#0000FF';
          ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
          ctx.strokeStyle = '#1E90FF';
          ctx.strokeRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
      }
    }

    // Draw burgers
    state.burgers.forEach((burger) => {
      drawBurger(ctx, burger.x, burger.y);
    });

    // Draw ghosts
    state.ghosts.forEach((ghost) => {
      drawGhost(ctx, ghost.x, ghost.y, ghost.color);
    });

    // Draw player
    drawFatGuy(ctx, state.player.x, state.player.y, state.animationFrame);

    state.animationFrame++;
    requestAnimationFrame(gameLoop);
  };

  const resetGame = () => {
    const state = gameStateRef.current;
    state.player = { x: 1, y: 1, direction: 0 };
    state.ghosts = [
      { x: 13, y: 1, direction: 0, color: '#FF0000' },
      { x: 1, y: 13, direction: 1, color: '#00FFFF' },
      { x: 13, y: 13, direction: 2, color: '#FFB8FF' },
    ];
    state.burgers = initBurgers();
    state.score = 0;
    state.animationFrame = 0;
    state.lastMove = 0;
    setScore(0);
    setGameOver(false);
    setGameWon(false);
  };

  useEffect(() => {
    const state = gameStateRef.current;
    state.burgers = initBurgers();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        state.keys[e.key as keyof typeof state.keys] = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        state.keys[e.key as keyof typeof state.keys] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameOver, gameWon]);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-yellow-400 mb-2">
          🍔 FAT GUY BURGER GAME 🍔
        </h1>
        <p className="text-white text-lg mb-2">
          Collect all the burgers! Avoid the ghosts!
        </p>
        <div className="text-2xl font-bold text-yellow-300">
          Score: {score}
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={COLS * CELL_SIZE}
          height={ROWS * CELL_SIZE}
          className="border-4 border-yellow-400 rounded-lg shadow-2xl"
        />

        {gameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded-lg">
            <h2 className="text-5xl font-bold text-red-500 mb-4">GAME OVER!</h2>
            <p className="text-2xl text-white mb-6">Final Score: {score}</p>
            <Button
              onClick={resetGame}
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              Play Again
            </Button>
          </div>
        )}

        {gameWon && (
          <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center rounded-lg">
            <h2 className="text-5xl font-bold text-green-500 mb-4">YOU WIN! 🎉</h2>
            <p className="text-2xl text-white mb-2">All burgers collected!</p>
            <p className="text-2xl text-white mb-6">Final Score: {score}</p>
            <Button
              onClick={resetGame}
              size="lg"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold"
            >
              Play Again
            </Button>
          </div>
        )}
      </div>

      <div className="mt-6 text-white text-center">
        <p className="text-sm">Use arrow keys to move</p>
        <p className="text-xs text-gray-400 mt-2">🟠 = Fat Guy | 🍔 = Burger | 👻 = Ghost</p>
      </div>
    </div>
  );
};

export default FatGuyBurgerGame;
