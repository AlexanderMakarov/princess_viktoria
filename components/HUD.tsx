
import React from 'react';

interface HUDProps {
  crystals: number;
  level: number;
  time: number;
}

const HUD: React.FC<HUDProps> = ({ crystals, level, time }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full flex flex-col items-center mb-3">
      <div className="flex gap-4 mb-2">
        <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-400 px-5 py-2 rounded-2xl flex items-center gap-2 text-cyan-100 shadow-xl">
          <i className="fas fa-gem text-cyan-400 animate-pulse"></i>
          <span className="font-bold text-2xl">{crystals}</span>
        </div>
        <div className="bg-slate-900/80 backdrop-blur-md border border-white/30 px-5 py-2 rounded-2xl flex items-center gap-2 text-white shadow-xl">
          <i className="fas fa-clock text-sky-300"></i>
          <span className="font-bold text-2xl font-mono tracking-tighter">{formatTime(time)}</span>
        </div>
        <div className="bg-slate-900/80 backdrop-blur-md border border-orange-400 px-5 py-2 rounded-2xl flex items-center gap-2 text-orange-100 shadow-xl">
          <i className="fas fa-snowflake text-white"></i>
          <span className="font-bold text-2xl">Lvl {level}</span>
        </div>
      </div>
    </div>
  );
};

export default HUD;
