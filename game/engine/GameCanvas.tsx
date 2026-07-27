'use client';

import React, { useEffect, useRef, useState, ReactNode } from 'react';
import { Application, extend } from '@pixi/react';
import * as PIXI from 'pixi.js';

// Register PixiJS v8 components into PixiReact
extend({
  Container: PIXI.Container,
  Sprite: PIXI.Sprite,
});

interface GameCanvasProps {
  children: ReactNode;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden bg-black pointer-events-auto z-0">
      <Application
        width={dimensions.width}
        height={dimensions.height}
        backgroundAlpha={0}
      >
        {children}
      </Application>
    </div>
  );
};
