import React from 'react';
import princessImage from '../assets/princess.png';

const Princess: React.FC = () => {
  return (
    <img 
      src={princessImage}
      alt="Princess Viktoria"
      className="princess-transition select-none pointer-events-none w-full h-full"
      style={{ 
        imageRendering: 'pixelated',
        objectFit: 'contain'
      }}
      onError={(e) => {
        console.error("Failed to load princess sprite");
        // Fallback for visual debugging
        e.currentTarget.style.backgroundColor = '#fb923c';
        e.currentTarget.style.borderRadius = '4px';
      }}
    />
  );
};

export default Princess;