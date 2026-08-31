'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { GameHUD } from '@/components/GameHUD/GameHUD';
import { AchievementBanner } from '@/components/AchievementBanner/AchievementBanner';
import { ProfileModal } from '@/components/ProfileModal/ProfileModal';
import { CharacterCreationScene } from '@/scenes/CharacterCreation/CharacterCreationScene';
import { StreetScene } from '@/scenes/Street/StreetScene';
import { InteriorScene } from '@/scenes/Interior/InteriorScene';
import { ServiceScene } from '@/scenes/Service/ServiceScene';
import { BarberScene } from '@/scenes/Barber/BarberScene';
import { CalendarScene } from '@/scenes/Calendar/CalendarScene';
import { ConfirmationScene } from '@/scenes/Confirmation/ConfirmationScene';
import { GameCanvas } from '@/game/engine/GameCanvas';
import { GameWorld } from '@/game/GameWorld';

export const GameController: React.FC = () => {
  const { currentScene, isProfileCreated, loadProfileFromStorage } = useGameStore();
  const [isCheckingProfile, setIsCheckingProfile] = useState(true);

  // Verificar se há perfil salvo no localStorage ao montar o app
  useEffect(() => {
    loadProfileFromStorage().finally(() => setIsCheckingProfile(false));
  }, [loadProfileFromStorage]);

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

  // Tela de carregamento enquanto verifica localStorage
  if (isCheckingProfile) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="text-3xl animate-pulse">👑</div>
          <p className="font-pixel text-[8px] text-[#C9A84C] tracking-widest animate-pulse">
            CARREGANDO REINO...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-black">
      {/* Tela de Criação de Personagem — exibida se ainda não identificado */}
      {!isProfileCreated && <CharacterCreationScene />}

      {/* Pop-up de Conquistas e Modal de Perfil */}
      <AchievementBanner />
      <ProfileModal />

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

