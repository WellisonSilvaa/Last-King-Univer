'use client';

import React, { useState, useEffect } from 'react';
import { useTick, useApplication } from '@pixi/react';
import { useGameStore } from '@/hooks/useGameStore';
import { TimeSystem } from '../systems/TimeSystem';
import { WeatherSystem } from '../systems/WeatherSystem';
import { Cloud } from '../entities/Cloud';
import { DoorEntity } from '../entities/DoorEntity';
import { audioManager } from '@/lib/audio';
import * as PIXI from 'pixi.js';

export const PixiStreetScene: React.FC = () => {
  const { currentScene, setScene, isSoundOn, toggleSound } = useGameStore();
  const [texture, setTexture] = useState<PIXI.Texture | null>(null);
  const [scale, setScale] = useState(1);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const { app } = useApplication();

  const isDoorOpen = currentScene === 'DOOR';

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

  const handleDoorClick = () => {
    if (isDoorOpen) return;

    audioManager.initOnUserGesture();
    if (!isSoundOn) {
      audioManager.setMuted(false);
      toggleSound();
    }
    audioManager.playDoor();

    setScene('DOOR');
    setTimeout(() => {
      setScene('INTERIOR');
    }, 1500);
  };

  useTick((ticker) => {
    const delta = ticker.deltaTime;
    if (isDoorOpen) {
      setScale((prev) => Math.min(prev + 0.05 * delta, 2.5));
      setX((prev) => Math.max(prev - 2 * delta, -300));
      setY((prev) => Math.max(prev - 1.5 * delta, -200));
    }
  });

  if (!texture) return null;

  const screenWidth = app?.screen?.width || 800;
  const screenHeight = app?.screen?.height || 600;

  // Preservar aspect ratio (cover)
  const imgWidth = texture.width || 1;
  const imgHeight = texture.height || 1;
  const scaleRatio = Math.max(screenWidth / imgWidth, screenHeight / imgHeight);
  const drawWidth = imgWidth * scaleRatio;
  const drawHeight = imgHeight * scaleRatio;
  const drawX = (screenWidth - drawWidth) / 2;
  const drawY = (screenHeight - drawHeight) / 2;

  return (
    <TimeSystem>
      <pixiContainer scale={scale} x={x} y={y}>
        {/* Camada 1: Fachada Principal */}
        <pixiSprite
          texture={texture}
          x={drawX}
          y={drawY}
          width={drawWidth}
          height={drawHeight}
        />

        {/* Camada 2: Porta de Correr Interativa no WebGL */}
        <DoorEntity
          x={drawX + drawWidth * 0.45}
          y={drawY + drawHeight * 0.52}
          width={drawWidth * 0.1}
          height={drawHeight * 0.28}
          isOpen={isDoorOpen}
          onClick={handleDoorClick}
        />

        {/* Camada 3: Nuvens Dinâmicas no topo (Parallax) */}
        <Cloud initialX={50} y={40} speed={0.4} scale={1.2} />
        <Cloud initialX={300} y={80} speed={0.25} scale={0.9} />
        <Cloud initialX={600} y={30} speed={0.5} scale={1.5} />

        {/* Camada 4: Partículas Climáticas (Chuva) */}
        <WeatherSystem weather="RAIN" />
      </pixiContainer>
    </TimeSystem>
  );
};
