'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { GameHUD } from '@/components/GameHUD/GameHUD';
import { StreetScene } from '@/scenes/Street/StreetScene';
import { InteriorScene } from '@/scenes/Interior/InteriorScene';
import { ServiceScene } from '@/scenes/Service/ServiceScene';
import { BarberScene } from '@/scenes/Barber/BarberScene';
import { CalendarScene } from '@/scenes/Calendar/CalendarScene';
import { ConfirmationScene } from '@/scenes/Confirmation/ConfirmationScene';
import { GameCanvas } from '@/game/engine/GameCanvas';
import { GameWorld } from '@/game/GameWorld';

export const GameController: React.FC = () => {
  const { currentScene } = useGameStore();

  const renderDOMUI = () => {
    switch (currentScene) {
      case 'STREET':
        return <StreetScene key="street" />;
      case 'INTERIOR':
        return <InteriorScene key="interior" />;
      case 'SERVICE':
        return <ServiceScene key="service" />;
      case 'BARBER':
        return <BarberScene key="barber" />;
      case 'CALENDAR':
        return <CalendarScene key="calendar" />;
      case 'CONFIRMATION':
        return <ConfirmationScene key="confirmation" />;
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
