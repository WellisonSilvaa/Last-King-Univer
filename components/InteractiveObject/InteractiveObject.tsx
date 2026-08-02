'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { audioManager } from '@/lib/audio';

interface InteractiveObjectProps {
  top: number | string;
  left: number | string;
  width: number | string;
  height: number | string;
  label: string;
  onClick: () => void;
  actionText?: string; // Texto secundário, ex: "Examinar" ou "Agendar"
}

export const InteractiveObject: React.FC<InteractiveObjectProps> = ({
  top,
  left,
  width,
  height,
  label,
  onClick,
  actionText = 'Interagir',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.playClick();
    onClick();
  };

  return (
    <div
      className="absolute interactive-object pixel-interactive-hover pointer-events-auto"
      style={{
        top: typeof top === 'number' ? `${top}%` : top,
        left: typeof left === 'number' ? `${left}%` : left,
        width: typeof width === 'number' ? `${width}%` : width,
        height: typeof height === 'number' ? `${height}%` : height,
        zIndex: 30,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Tooltip Pixel Art */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, x: '-50%' }}
            animate={{ opacity: 1, y: -4, x: '-50%' }}
            exit={{ opacity: 0, y: 2, x: '-50%' }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute left-1/2 bottom-full pointer-events-none z-50 flex flex-col items-center"
            style={{ transform: 'translateX(-50%)' }}
          >
            {/* Caixa de dica pixelada */}
            <div 
              className="px-2 py-1 bg-black border-2 border-[#C9A84C] text-[6px] tracking-wider uppercase text-white whitespace-nowrap text-center"
              style={{
                fontFamily: "'Press Start 2P', monospace",
                boxShadow: '3px 3px 0 #000',
              }}
            >
              <span className="text-[#C9A84C]">{label}</span>
              <br />
              <span className="text-[5px] text-gray-400 font-bold mt-0.5 inline-block">{actionText}</span>
            </div>
            
            {/* Triângulo / Seta do balão pixelado */}
            <div className="w-1.5 h-1.5 bg-black border-r-2 border-b-2 border-[#C9A84C] rotate-45 -mt-0.5" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
