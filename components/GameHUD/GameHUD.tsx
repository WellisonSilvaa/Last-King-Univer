'use client';

import React from 'react';
import { useGameStore } from '@/hooks/useGameStore';
import { GameLogo } from './GameLogo';
import { AudioButton } from './AudioButton';
import { Scene } from '@/types';

const SCENE_INDICATORS: Record<Scene, string> = {
  STREET: '1 TELA INICIAL',
  DOOR: '2 ABRINDO A PORTA',
  INTERIOR: '3 ENTRANDO',
  SERVICE: '4 ESCOLHA O SERVIÇO',
  BARBER: '5 ESCOLHA O BARBEIRO',
  CALENDAR: '6 ESCOLHA A DATA',
  CONFIRMATION: '7 CONFIRMAÇÃO',
};

export const GameHUD: React.FC = () => {
  const { currentScene, xp } = useGameStore();

  return (
    <header className="absolute top-0 left-0 right-0 z-40 bg-secondary/90 backdrop-blur-xs border-b-4 border-accent p-3 px-4 flex items-center justify-between shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
      {/* Left: Logo */}
      <GameLogo />

      {/* Center: Screen Indicator */}
      <div className="hidden sm:flex items-center gap-2 bg-dominant px-3 py-1.5 border-2 border-secondary-surface shadow-[inset_2px_2px_0px_#000000]">
        <span className="w-2 h-2 bg-accent animate-pulse rounded-full" />
        <span className="font-pixel text-[10px] text-accent tracking-wide uppercase">
          {SCENE_INDICATORS[currentScene]}
        </span>
      </div>

      {/* Right: XP & Audio Button */}
      <div className="flex items-center gap-3">
        {xp > 0 && (
          <div className="hidden md:flex items-center gap-1.5 bg-dominant/80 px-2.5 py-1 border-2 border-yellow-500 text-yellow-400 font-pixel text-[9px]">
            <span>⭐</span>
            <span>{xp} XP</span>
          </div>
        )}
        <AudioButton />
      </div>
    </header>
  );
};
