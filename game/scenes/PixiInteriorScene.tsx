'use client';

import React, { useState } from 'react';
import { useTick } from '@pixi/react';
import * as PIXI from 'pixi.js';

export const PixiInteriorScene: React.FC = () => {
  const [alpha, setAlpha] = useState(0);

  // Fade in effect using ticker in PixiJS v8
  useTick((ticker) => {
    const delta = ticker.deltaTime;
    setAlpha((prev) => Math.min(prev + 0.05 * delta, 1));
  });

  return (
    <pixiContainer alpha={alpha}>
      <pixiSprite
        texture={PIXI.Texture.from('/assets/interior/interior.jpg')}
        x={0}
        y={0}
        width={800}
        height={600}
      />
    </pixiContainer>
  );
};
