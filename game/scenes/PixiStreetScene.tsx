'use client';

import React, { useState, useEffect } from 'react';
import { useTick, useApplication } from '@pixi/react';
import { useGameStore } from '@/hooks/useGameStore';
import * as PIXI from 'pixi.js';

export const PixiStreetScene: React.FC = () => {
  const { currentScene } = useGameStore();
  const [texture, setTexture] = useState<PIXI.Texture | null>(null);
  const [scale, setScale] = useState(1);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const { app } = useApplication();

  useEffect(() => {
    let isMounted = true;
    PIXI.Assets.load('/assets/facade/fachada.jpg').then((loadedTexture) => {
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
    if (currentScene === 'DOOR') {
      setScale((prev) => Math.min(prev + 0.05 * delta, 2.5));
      setX((prev) => Math.max(prev - 2 * delta, -300));
      setY((prev) => Math.max(prev - 1.5 * delta, -200));
    }
  });

  if (!texture) return null;

  const screenWidth = app?.screen?.width || 800;
  const screenHeight = app?.screen?.height || 600;

  return (
    <pixiContainer scale={scale} x={x} y={y}>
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
