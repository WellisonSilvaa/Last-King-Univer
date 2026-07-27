'use client';

import React, { useState } from 'react';
import { useTick } from '@pixi/react';
import { useGameStore } from '@/hooks/useGameStore';
import * as PIXI from 'pixi.js';

export const PixiStreetScene: React.FC = () => {
  const { currentScene } = useGameStore();
  const [scale, setScale] = useState(1);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  // Dynamic ticker for smooth zoom animation in PixiJS v8
  useTick((ticker) => {
    const delta = ticker.deltaTime;
    if (currentScene === 'DOOR') {
      setScale((prev) => Math.min(prev + 0.05 * delta, 2.5));
      setX((prev) => Math.max(prev - 2 * delta, -300));
      setY((prev) => Math.max(prev - 1.5 * delta, -200));
    }
  });

  return (
    <pixiContainer scale={scale} x={x} y={y}>
      <pixiSprite
        texture={PIXI.Texture.from('/assets/facade/fachada.jpg')}
        x={0}
        y={0}
        width={800}
        height={600}
      />
    </pixiContainer>
  );
};
