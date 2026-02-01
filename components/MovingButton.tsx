
import React, { useState, useCallback } from 'react';

interface MovingButtonProps {
  label: string;
  onClick: () => void;
}

const MovingButton: React.FC<MovingButtonProps> = ({ label, onClick }) => {
  const [position, setPosition] = useState({ top: '0px', left: '0px' });
  const [isMoved, setIsMoved] = useState(false);

  const moveButton = useCallback(() => {
    // Generate a random position within a reasonable range around the center
    const randomX = (Math.random() - 0.5) * 400; // Move up to 200px in either direction
    const randomY = (Math.random() - 0.5) * 400;
    
    setPosition({
      top: `${randomY}px`,
      left: `${randomX}px`
    });
    setIsMoved(true);
  }, []);

  return (
    <div className="relative transition-all duration-300 ease-out" style={{ transform: `translate(${position.left}, ${position.top})` }}>
      <button
        onMouseEnter={moveButton}
        onClick={onClick}
        className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-lg hover:bg-gray-300 transition-colors"
      >
        {label}
      </button>
    </div>
  );
};

export default MovingButton;
