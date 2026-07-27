'use client';

import React, { useState } from 'react';
import { useTick, useApplication } from '@pixi/react';
import * as PIXI from 'pixi.js';

export type WeatherType = 'CLEAR' | 'RAIN' | 'SNOW';

interface WeatherSystemProps {
  weather?: WeatherType;
}

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
}

export const WeatherSystem: React.FC<WeatherSystemProps> = ({ weather = 'RAIN' }) => {
  const { app } = useApplication();
  const screenWidth = app?.screen?.width || 800;
  const screenHeight = app?.screen?.height || 600;

  // Initialize particle positions
  const [drops, setDrops] = useState<Drop[]>(() =>
    Array.from({ length: 60 }, () => ({
      x: Math.random() * (screenWidth + 200),
      y: Math.random() * screenHeight,
      speed: 8 + Math.random() * 6,
      length: 12 + Math.random() * 8,
    }))
  );

  useTick((ticker) => {
    if (weather === 'CLEAR') return;
    const delta = ticker.deltaTime;

    setDrops((prevDrops) =>
      prevDrops.map((drop) => {
        let newY = drop.y + drop.speed * delta;
        let newX = drop.x - 2 * delta;

        if (newY > screenHeight) {
          newY = -20;
          newX = Math.random() * (screenWidth + 200);
        }

        return { ...drop, x: newX, y: newY };
      })
    );
  });

  if (weather === 'CLEAR') return null;

  return (
    <pixiContainer>
      <pixiGraphics
        draw={(g) => {
          g.clear();
          g.lineStyle(1.5, 0xaaddee, 0.6);
          drops.forEach((drop) => {
            g.moveTo(drop.x, drop.y);
            g.lineTo(drop.x - 3, drop.y + drop.length);
          });
        }}
      />
    </pixiContainer>
  );
};
