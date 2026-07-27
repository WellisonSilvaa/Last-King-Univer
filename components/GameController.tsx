'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { GameHUD } from '@/components/GameHUD/GameHUD';
import { StreetScene } from '@/scenes/Street/StreetScene';
import { DoorScene } from '@/scenes/Door/DoorScene';
import { InteriorScene } from '@/scenes/Interior/InteriorScene';
import { GameCanvas } from '@/game/engine/GameCanvas';
import { GameWorld } from '@/game/GameWorld';

export const GameController: React.FC = () => {
  const { currentScene } = useGameStore();

  // O React/DOM será responsável APENAS pela UI (botões, menus). 
  // O ambiente de jogo (fachada, porta, clima, parallax) agora é responsabilidade do WebGL no GameCanvas.
  const renderDOMUI = () => {
    switch (currentScene) {
      case 'STREET':
        return <StreetScene key="street" />;
      case 'DOOR':
        return <DoorScene key="door" />;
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
      {/* Camada WebGL (Jogo Vivo 2D) */}
      <GameCanvas>
        <GameWorld />
      </GameCanvas>

      {/* Camada DOM (UI e Menus de Agendamento) sobreposta com z-index */}
      <div className="absolute inset-0 z-50 pointer-events-none">
        {/* Top Bar HUD */}
        <div className="pointer-events-auto">
          <GameHUD />
        </div>

        {/* Main Interactive Scene Viewport */}
        <main className="w-full h-full pt-16 pointer-events-auto">
          <AnimatePresence mode="wait">
            {renderDOMUI()}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
