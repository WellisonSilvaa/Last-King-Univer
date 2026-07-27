'use client';

import React from 'react';
import { useGameStore } from '@/hooks/useGameStore';
import { PixiStreetScene } from './scenes/PixiStreetScene';
import { PixiInteriorScene } from './scenes/PixiInteriorScene';

export const GameWorld: React.FC = () => {
  const { currentScene } = useGameStore();

  return (
    <pixiContainer>
      {(currentScene === 'STREET' || currentScene === 'DOOR') && <PixiStreetScene />}
      {(currentScene === 'INTERIOR' ||
        currentScene === 'SERVICE' ||
        currentScene === 'BARBER' ||
        currentScene === 'CALENDAR' ||
        currentScene === 'CONFIRMATION') && <PixiInteriorScene />}
    </pixiContainer>
  );
};
