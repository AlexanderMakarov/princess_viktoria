import React from 'react';

const PrincessFace: React.FC = () => {
  return (
    <div className="w-full h-full relative overflow-hidden rounded-full bg-slate-800 flex items-center justify-center">
      <img 
        src="assets/princess_face.png"
        alt="Princess Face"
        className="w-full h-full object-cover select-none pointer-events-none"
        style={{ imageRendering: 'pixelated' }}
        onError={(e) => {
          console.error("Failed to load princess face asset");
          e.currentTarget.style.display = 'none';
        }}
      />
      <div className="absolute inset-0 border-2 border-orange-400/50 rounded-full pointer-events-none shadow-inner"></div>
    </div>
  );
};

export default PrincessFace;