'use client';

import React, { useEffect, useRef, useState, ReactNode } from 'react';
import { Application, extend } from '@pixi/react';
import * as PIXI from 'pixi.js';

// Register PixiJS v8 components into PixiReact
extend({
  Container: PIXI.Container,
  Sprite: PIXI.Sprite,
  Graphics: PIXI.Graphics,
});

interface GameCanvasProps {
  children: ReactNode;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth || window.innerWidth,
          height: containerRef.current.clientHeight || window.innerHeight,
        });
      } else {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (dimensions.width === 0 || dimensions.height === 0) {
    return <div ref={containerRef} className="absolute inset-0 w-full h-full bg-black z-0" />;
  }

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full overflow-hidden bg-black pointer-events-auto z-0">
      <Application
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor={0x0d0d0d}
        clearBeforeRender={true}
        autoDensity={true}
        resolution={typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1}
      >
        {children}
      </Application>
    </div>
  );
};

