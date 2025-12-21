import React from 'react';
import { TILE_DISPLAY_SIZE } from '../constants';
import princessImage from '../assets/princess.png';

const Princess: React.FC = () => {
  return (
    <img 
      src={princessImage}
      alt="Princess Viktoria"
      className="princess-transition select-none pointer-events-none"
      style={{ 
        width: TILE_DISPLAY_SIZE, 
        height: TILE_DISPLAY_SIZE,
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