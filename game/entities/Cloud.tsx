'use client';

import React, { useState, useEffect } from 'react';
import { useTick, useApplication } from '@pixi/react';
import * as PIXI from 'pixi.js';

interface CloudProps {
  initialX: number;
  y: number;
  speed: number;
  scale?: number;
  alpha?: number;
}

export const Cloud: React.FC<CloudProps> = ({
  initialX,
  y,
  speed,
  scale = 1,
  alpha = 0.8,
}) => {
  const [posX, setPosX] = useState(initialX);
  const { app } = useApplication();
  const screenWidth = app?.screen?.width || 800;

  useTick((ticker) => {
    const delta = ticker.deltaTime;
    setPosX((prev) => {
      const next = prev + speed * 0.5 * delta;
      // Wrap around screen
      if (next > screenWidth + 200) {
        return -200;
      }
      return next;
    });
  });

  // Simple procedural cloud shape using Graphics or placeholder sprite if texture is absent
  // For pixel art aesthetic, a simple pixel cloud texture or graphics rects can be used
  return (
    <pixiContainer x={posX} y={y} scale={scale} alpha={alpha}>
      {/* Cloud main body */}
      <pixiGraphics
        draw={(g) => {
          g.clear();
          g.beginFill(0xffffff, 0.85);
          // Pixelated cloud clusters
          g.drawRect(0, 10, 80, 20);
          g.drawRect(15, 0, 50, 30);
          g.drawRect(40, 5, 30, 20);
          g.endFill();
        }}
      />
    </pixiContainer>
  );
};
