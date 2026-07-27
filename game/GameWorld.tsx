'use client';

import React from 'react';
import { useGameStore } from '@/hooks/useGameStore';
import { PixiInteriorScene } from './scenes/PixiInteriorScene';

// A cena da rua (STREET) agora é renderizada 100% via DOM/Framer Motion
// na StreetScene.tsx — sem necessidade de WebGL para a fachada estática.
// O PixiJS é usado apenas para o interior e futuras cenas com partículas.
export const GameWorld: React.FC = () => {
  const { currentScene } = useGameStore();

  const isInterior =
    currentScene === 'INTERIOR' ||
    currentScene === 'SERVICE' ||
    currentScene === 'BARBER' ||
    currentScene === 'CALENDAR' ||
    currentScene === 'CONFIRMATION';

  return (
    <pixiContainer>
      {isInterior && <PixiInteriorScene />}
    </pixiContainer>
  );
};
