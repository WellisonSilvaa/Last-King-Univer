'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { GameHUD } from '@/components/GameHUD/GameHUD';
import { StreetScene } from '@/scenes/Street/StreetScene';
import { InteriorScene } from '@/scenes/Interior/InteriorScene';
import { GameCanvas } from '@/game/engine/GameCanvas';
import { GameWorld } from '@/game/GameWorld';

export const GameController: React.FC = () => {
  const { currentScene } = useGameStore();

  // A animação de abertura de porta agora é orquestrada dentro da StreetScene,
  // portanto não precisamos mais de uma cena DOOR separada.
  const renderDOMUI = () => {
    switch (currentScene) {
      case 'STREET':
        return <StreetScene key="street" />;
      case 'INTERIOR':
      case 'SERVICE':
      case 'BARBER':
      case 'CALENDAR':
      case 'CONFIRMATION':
      default:
        return <InteriorScene key="interior" />;
    }
  };

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-black">
      {/* Camada WebGL — apenas para cenas internas */}
      <GameCanvas>
        <GameWorld />
      </GameCanvas>

      {/* Camada DOM — UI, menus e a tela inicial da fachada */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        {/* HUD superior */}
        <div className="pointer-events-auto">
          <GameHUD />
        </div>

        {/* Viewport principal das cenas */}
        <main className="w-full h-full pt-16 pointer-events-auto">
          <AnimatePresence mode="wait">
            {renderDOMUI()}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
