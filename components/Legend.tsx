
import React, { useState, useEffect } from 'react';
import PrincessFace from './PrincessFace';
import { Direction } from '../types';

interface LegendProps {
  isActive: boolean;
  onMove: (dir: Direction) => void;
  mobile?: boolean;
}

const Legend: React.FC<LegendProps> = ({ isActive, onMove, mobile = false }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % 8);
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  const getAnimationState = () => {
    if (!isActive) return { x: 0, y: 0, activeDir: null };
    switch (step) {
      case 0: return { x: 0, y: -40, activeDir: 'UP' };
      case 2: return { x: 40, y: 0, activeDir: 'RIGHT' };
      case 4: return { x: 0, y: 40, activeDir: 'DOWN' };
      case 6: return { x: -40, y: 0, activeDir: 'LEFT' };
      default: return { x: 0, y: 0, activeDir: null };
    }
  };

  const { x, y, activeDir } = getAnimationState();

  if (mobile) {
    return (
      <div className="relative w-48 h-48 flex items-center justify-center bg-sky-900/20 rounded-full border border-sky-400/10">
        <button 
          onClick={() => onMove('UP')}
          className={`absolute top-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'UP' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className={`fas fa-arrow-up ${mobile ? 'text-4xl' : 'text-5xl'}`}></i>
        </button>
        <button 
          onClick={() => onMove('RIGHT')}
          className={`absolute right-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'RIGHT' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className={`fas fa-arrow-right ${mobile ? 'text-4xl' : 'text-5xl'}`}></i>
        </button>
        <button 
          onClick={() => onMove('DOWN')}
          className={`absolute bottom-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'DOWN' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className={`fas fa-arrow-down ${mobile ? 'text-4xl' : 'text-5xl'}`}></i>
        </button>
        <button 
          onClick={() => onMove('LEFT')}
          className={`absolute left-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'LEFT' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className={`fas fa-arrow-left ${mobile ? 'text-4xl' : 'text-5xl'}`}></i>
        </button>

        {!mobile && (
          <div 
            className="transition-all duration-500 ease-in-out z-10"
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            <div className="w-20 h-20 bg-slate-800 rounded-full p-2 border-2 border-sky-400/50 shadow-inner">
              <PrincessFace />
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center p-6 bg-slate-900/80 backdrop-blur-2xl border-r-4 border-sky-400/30 h-full w-72 shadow-2xl z-40">
      <h3 className="font-cinzel text-2xl text-sky-200 mb-12 border-b-2 border-sky-400/30 pb-2 tracking-wider">Guide</h3>
      
      <div className="relative w-56 h-56 flex items-center justify-center bg-sky-900/20 rounded-full border border-sky-400/10">
        <button 
          onClick={() => onMove('UP')}
          className={`absolute top-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'UP' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className="fas fa-arrow-up text-5xl"></i>
        </button>
        <button 
          onClick={() => onMove('RIGHT')}
          className={`absolute right-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'RIGHT' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className="fas fa-arrow-right text-5xl"></i>
        </button>
        <button 
          onClick={() => onMove('DOWN')}
          className={`absolute bottom-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'DOWN' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className="fas fa-arrow-down text-5xl"></i>
        </button>
        <button 
          onClick={() => onMove('LEFT')}
          className={`absolute left-2 transition-all duration-300 cursor-pointer hover:scale-110 ${activeDir === 'LEFT' ? 'text-orange-400 scale-125 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]' : 'text-sky-800/40'}`}
        >
          <i className="fas fa-arrow-left text-5xl"></i>
        </button>

        <div 
          className="transition-all duration-500 ease-in-out z-10"
          style={{ transform: `translate(${x}px, ${y}px)` }}
        >
          <div className="w-20 h-20 bg-slate-800 rounded-full p-2 border-2 border-sky-400/50 shadow-inner">
            <PrincessFace />
          </div>
        </div>
      </div>

      <div className="mt-16 space-y-8 w-full px-2">
        {/* Wall Explanation */}
        <div className="flex items-center gap-4 group">
          <div className="w-10 h-10 ice-wall flex items-center justify-center rounded-lg shadow-lg border border-white/40"></div>
          <p className="text-sky-100 text-sm font-medium">Walls of ice:<br/><span className="text-xs text-sky-400/70 font-normal">Cold barriers of frost.</span></p>
        </div>

        {/* Crystal Explanation */}
        <div className="flex items-center gap-4 group">
          <div className="w-10 h-10 flex items-center justify-center">
            <i className="fas fa-gem text-cyan-400 text-3xl crystal-glow"></i>
          </div>
          <p className="text-sky-100 text-sm font-medium">Magic Gems:<br/><span className="text-xs text-sky-400/70 font-normal">Gives power to melt one wall block.</span></p>
        </div>

        {/* Exit Explanation */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-orange-900/30 flex items-center justify-center rounded-lg border border-orange-400/30">
            <i className="fas fa-door-open text-orange-500 text-2xl"></i>
          </div>
          <p className="text-sky-100 text-sm font-medium">The Exit:<br/><span className="text-xs text-sky-400/70 font-normal">Gate to the castle.</span></p>
        </div>
      </div>

      {!isActive && (
        <div className="mt-auto mb-4 py-2 px-4 bg-slate-800/50 rounded-xl border border-sky-400/20 text-sky-400 text-xs text-center">
          Adventure awaits...
        </div>
      )}
    </div>
  );
};

export default Legend;
