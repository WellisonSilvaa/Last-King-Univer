'use client';

import React, { useState, useEffect } from 'react';
import { useTick, useApplication } from '@pixi/react';
import * as PIXI from 'pixi.js';

export const PixiInteriorScene: React.FC = () => {
  const [texture, setTexture] = useState<PIXI.Texture | null>(null);
  const [alpha, setAlpha] = useState(0);
  const { app } = useApplication();

  useEffect(() => {
    let isMounted = true;
    PIXI.Assets.load('/assets/interior/interior.jpg').then((loadedTexture) => {
      if (isMounted && loadedTexture) {
        if (loadedTexture.source) {
          loadedTexture.source.style.scaleMode = 'nearest';
        }
        setTexture(loadedTexture);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  useTick((ticker) => {
    const delta = ticker.deltaTime;
    setAlpha((prev) => Math.min(prev + 0.05 * delta, 1));
  });

  if (!texture) return null;

  const screenWidth = app?.screen?.width || 800;
  const screenHeight = app?.screen?.height || 600;

  return (
    <pixiContainer alpha={alpha}>
      <pixiSprite
        texture={texture}
        x={0}
        y={0}
        width={screenWidth}
        height={screenHeight}
      />
    </pixiContainer>
  );
};
