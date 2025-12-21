import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TileType, GameState, Direction } from './types';
import { TILE_DISPLAY_SIZE, DEFAULT_LORE } from './constants';
import { generateMaze } from './utils/mazeGenerator';
import Princess from './components/Princess';
import HUD from './components/HUD';
import Legend from './components/Legend';
import { VICTORY_PROPHECIES } from './assets/messages';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    level: 1,
    crystals: 0,
    playerPos: { x: 1, y: 1 },
    maze: [],
    isGameOver: false,
    isLevelComplete: false
  });

  const [isLoading, setIsLoading] = useState(true);
  const [timer, setTimer] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [isTutorialActive, setIsTutorialActive] = useState(true);
  const [lore, setLore] = useState(DEFAULT_LORE);
  const [viewportSize, setViewportSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  
  const timerRef = useRef<number | null>(null);
  const idleTimeoutRef = useRef<number | null>(null);
  const pressedKeysRef = useRef<Set<string>>(new Set());
  const justCollectedCrystalRef = useRef<boolean>(false);

  useEffect(() => {
    initLevel(1, 0);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setViewportSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isLoading && !gameState.isLevelComplete && gameStarted) {
      timerRef.current = window.setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isLoading, gameState.isLevelComplete, gameStarted]);

  const resetIdleTimer = useCallback(() => {
    if (idleTimeoutRef.current) window.clearTimeout(idleTimeoutRef.current);
    setIsTutorialActive(false);
    
    idleTimeoutRef.current = window.setTimeout(() => {
      setIsTutorialActive(true);
    }, 5000);
  }, []);

  const getGridSize = (level: number) => {
    return 11 + 2 * Math.floor((level - 1) / 2);
  };

  const initLevel = (level: number, initialCrystals: number) => {
    setIsLoading(true);
    setTimer(0);
    setGameStarted(false);
    const gridSize = getGridSize(level);
    const newMaze = generateMaze(gridSize);
    
    // Pick a random prophecy for the level
    const randomProphecy = VICTORY_PROPHECIES[Math.floor(Math.random() * VICTORY_PROPHECIES.length)];
    setLore(randomProphecy);

    setGameState(prev => ({
      ...prev,
      level,
      crystals: initialCrystals,
      playerPos: { x: 1, y: 1 },
      maze: newMaze,
      isLevelComplete: false
    }));
    
    setTimeout(() => {
      setIsLoading(false);
      resetIdleTimer();
    }, 500);
  };

  const handleMove = useCallback((dir: Direction) => {
    if (justCollectedCrystalRef.current && pressedKeysRef.current.size > 0) {
      return;
    }
    
    resetIdleTimer();
    if (!gameStarted) {
      setGameStarted(true);
    }
    
    setGameState(prev => {
      if (prev.isLevelComplete) return prev;

      const gridSize = getGridSize(prev.level);
      let nx = prev.playerPos.x;
      let ny = prev.playerPos.y;

      switch (dir) {
        case 'UP': ny--; break;
        case 'DOWN': ny++; break;
        case 'LEFT': nx--; break;
        case 'RIGHT': nx++; break;
      }

      if (nx < 0 || nx >= gridSize || ny < 0 || ny >= gridSize) return prev;

      const targetTile = prev.maze[ny][nx];

      if (targetTile === TileType.WALL) {
        if (prev.crystals > 0) {
          const newMaze = prev.maze.map(row => [...row]);
          newMaze[ny][nx] = TileType.FLOOR;
          return {
            ...prev,
            maze: newMaze,
            crystals: prev.crystals - 1,
            playerPos: { x: nx, y: ny }
          };
        }
        return prev;
      }

      let newCrystals = prev.crystals;
      let newMaze = prev.maze;
      let complete = false;

      if (targetTile === TileType.CRYSTAL) {
        newCrystals++;
        newMaze = prev.maze.map((row, y) => 
          row.map((cell, x) => (x === nx && y === ny) ? TileType.FLOOR : cell)
        );
        if (pressedKeysRef.current.size > 0) {
          justCollectedCrystalRef.current = true;
        }
      } else if (targetTile === TileType.EXIT) {
        complete = true;
      }

      return {
        ...prev,
        playerPos: { x: nx, y: ny },
        crystals: newCrystals,
        maze: newMaze,
        isLevelComplete: complete
      };
    });
  }, [resetIdleTimer, gameStarted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isLoading) return;
      if (gameState.isLevelComplete && e.key === 'Enter') {
        initLevel(gameState.level + 1, gameState.crystals);
        return;
      }
      const keyMap: { [key: string]: Direction } = {
        'ArrowUp': 'UP',
        'w': 'UP',
        'ArrowDown': 'DOWN',
        's': 'DOWN',
        'ArrowLeft': 'LEFT',
        'a': 'LEFT',
        'ArrowRight': 'RIGHT',
        'd': 'RIGHT'
      };
      const dir = keyMap[e.key];
      if (dir) {
        pressedKeysRef.current.add(e.key);
        handleMove(dir);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      pressedKeysRef.current.delete(e.key);
      if (pressedKeysRef.current.size === 0) {
        justCollectedCrystalRef.current = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleMove, isLoading, gameState.isLevelComplete, gameState.level, gameState.crystals]);

  if (isLoading) {
    const isPortraitLoading = viewportSize.height > viewportSize.width;
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-950 text-cyan-400 z-[1000] relative px-4">
        <i className={`fas fa-snowflake fa-spin mb-4 md:mb-6 drop-shadow-[0_0_20px_rgba(34,211,238,0.6)] ${isPortraitLoading ? 'text-5xl' : 'text-7xl'}`}></i>
        <h2 className={`font-cinzel tracking-[0.2em] animate-pulse text-center ${isPortraitLoading ? 'text-2xl' : 'text-4xl'}`}>PRINCESS VIKTORIA</h2>
        <p className={`mt-2 md:mt-4 text-sky-600/60 font-mono uppercase text-center ${isPortraitLoading ? 'text-[10px]' : 'text-xs'}`}>Preparing the Labyrinth...</p>
      </div>
    );
  }

  const currentGridSize = getGridSize(gameState.level);
  const isPortrait = viewportSize.height > viewportSize.width;
  const baseFieldSize = currentGridSize * TILE_DISPLAY_SIZE + 16;
  
  // Calculate available space for field
  const legendWidth = isPortrait ? 0 : 288; // w-72 = 288px
  const availableWidth = viewportSize.width - legendWidth - 64; // 64px for padding
  const availableHeight = viewportSize.height - 200; // Space for title, HUD, lore, etc.
  
  const scaleX = availableWidth / baseFieldSize;
  const scaleY = availableHeight / baseFieldSize;
  const scale = Math.min(scaleX, scaleY, 1); // Don't scale up, only down
  
  const scaledTileSize = TILE_DISPLAY_SIZE * scale;
  const scaledFieldSize = currentGridSize * scaledTileSize;
  const scaledBorderSize = 16 * scale;

  return (
    <div className="h-screen w-screen flex flex-col md:flex-row overflow-hidden relative bg-slate-950">
      {!isPortrait && <Legend isActive={isTutorialActive} onMove={handleMove} />}

      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <h1 className="text-3xl md:text-5xl font-cinzel text-transparent bg-clip-text bg-gradient-to-b from-orange-300 via-orange-500 to-amber-700 mb-3 md:mb-6 drop-shadow-[0_0_15px_rgba(251,146,60,0.3)] tracking-tighter font-bold">
          PRINCESS VIKTORIA
        </h1>

        <HUD 
          level={gameState.level} 
          crystals={gameState.crystals} 
          time={timer}
        />

        <div 
          className="relative bg-slate-800/60 rounded-3xl border-8 border-sky-300/40 shadow-[0_0_120px_rgba(56,189,248,0.15)] z-10 flex items-center justify-center"
          style={{ 
            width: `${scaledFieldSize + scaledBorderSize}px`, 
            height: `${scaledFieldSize + scaledBorderSize}px`,
            padding: 0,
            margin: 0,
            boxSizing: 'border-box'
          }}
        >
          <div 
            className="grid rounded-xl shadow-inner bg-slate-900/50 overflow-hidden"
            style={{ 
              display: 'grid',
              gridTemplateColumns: `repeat(${currentGridSize}, ${scaledTileSize}px)`,
              gridTemplateRows: `repeat(${currentGridSize}, ${scaledTileSize}px)`,
              width: `${scaledFieldSize}px`,
              height: `${scaledFieldSize}px`,
              padding: 0,
              margin: 0
            }}
          >
            {gameState.maze.map((row, y) => (
              row.map((cell, x) => (
                <div 
                  key={`${x}-${y}`} 
                  className={`relative flex items-center justify-center ${
                    cell === TileType.WALL ? 'ice-wall' : 'ice-floor'
                  }`}
                  style={{ 
                    width: scaledTileSize, 
                    height: scaledTileSize, 
                    boxSizing: 'border-box',
                    padding: 0,
                    margin: 0
                  }}
                >
                  {cell === TileType.CRYSTAL && (
                    <div className="crystal-glow flex items-center justify-center">
                      <i className="fas fa-gem text-cyan-400 text-2xl"></i>
                    </div>
                  )}
                  {cell === TileType.EXIT && (
                    <div className="w-full h-full flex items-center justify-center bg-orange-500/10">
                      <i className="fas fa-door-open text-orange-500 text-3xl animate-pulse"></i>
                    </div>
                  )}
                </div>
              ))
            ))}
          </div>

          <div 
            className="absolute z-20 princess-transition pointer-events-none flex items-center justify-center"
            style={{ 
              left: `${gameState.playerPos.x * scaledTileSize}px`,
              top: `${gameState.playerPos.y * scaledTileSize}px`,
              width: scaledTileSize,
              height: scaledTileSize,
              padding: 0,
              margin: 0
            }}
          >
            <Princess />
          </div>
        </div>

        <p className="mt-4 md:mt-8 text-sky-400/70 font-cinzel text-sm md:text-lg italic text-center max-w-xl px-4">
          "{lore}"
        </p>

        {isPortrait && (
          <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
            <Legend isActive={isTutorialActive} onMove={handleMove} mobile={true} />
          </div>
        )}

        {/* Mobile Controls - only show on mobile landscape, not desktop or portrait */}
        {!isPortrait && viewportSize.width < 768 && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 grid grid-cols-3 gap-3 z-50">
            <div />
            <button onClick={() => handleMove('UP')} className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-sky-300 shadow-lg active:bg-sky-400/40">
              <i className="fas fa-chevron-up text-white text-2xl"></i>
            </button>
            <div />
            <button onClick={() => handleMove('LEFT')} className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-sky-300 shadow-lg active:bg-sky-400/40">
              <i className="fas fa-chevron-left text-white text-2xl"></i>
            </button>
            <button onClick={() => handleMove('DOWN')} className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-sky-300 shadow-lg active:bg-sky-400/40">
              <i className="fas fa-chevron-down text-white text-2xl"></i>
            </button>
            <button onClick={() => handleMove('RIGHT')} className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-sky-300 shadow-lg active:bg-sky-400/40">
              <i className="fas fa-chevron-right text-white text-2xl"></i>
            </button>
          </div>
        )}
      </div>

      {gameState.isLevelComplete && (
        <div className="fixed inset-0 bg-slate-950/95 flex flex-col items-center justify-center z-[200] p-6 text-center backdrop-blur-2xl">
          <div className="bg-slate-900/80 p-12 rounded-[3rem] border-4 border-orange-500 shadow-[0_0_100px_rgba(249,115,22,0.4)] max-w-lg">
            <h1 className="text-6xl font-cinzel text-orange-400 mb-4 drop-shadow-xl font-bold">VICTORY!</h1>
            <div className="text-4xl font-mono text-white mb-10 tracking-widest bg-slate-800/50 py-3 rounded-2xl">
              {Math.floor(timer/60)}:{(timer%60).toString().padStart(2,'0')}
            </div>
            <p className="text-sky-100 mb-10 text-xl leading-relaxed font-light">
              Viktoria's heart shines brighter! The path through the Frost Kingdom grows clearer with every step.
            </p>
            <button 
              onClick={() => initLevel(gameState.level + 1, gameState.crystals)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  initLevel(gameState.level + 1, gameState.crystals);
                }
              }}
              className="px-16 py-5 bg-gradient-to-r from-orange-500 to-amber-700 text-white rounded-[2rem] font-bold text-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all uppercase tracking-widest"
            >
              Next Realm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;