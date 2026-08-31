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

  // Preservar aspect ratio (estilo background-size: cover)
  const imgWidth = texture.width || 1;
  const imgHeight = texture.height || 1;
  const scaleRatio = Math.max(screenWidth / imgWidth, screenHeight / imgHeight);
  const drawWidth = imgWidth * scaleRatio;
  const drawHeight = imgHeight * scaleRatio;
  const drawX = (screenWidth - drawWidth) / 2;
  const drawY = (screenHeight - drawHeight) / 2;

  return (
    <pixiContainer alpha={alpha}>
      {/* Fundo preto sólido para evitar borrão de transparência no Chrome */}
      <pixiGraphics
        draw={(g) => {
          g.clear();
          g.rect(0, 0, screenWidth, screenHeight);
          g.fill(0x0d0d0d);
        }}
      />
      <pixiSprite
        texture={texture}
        x={drawX}
        y={drawY}
        width={drawWidth}
        height={drawHeight}
      />
    </pixiContainer>
  );
};




