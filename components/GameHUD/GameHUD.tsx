'use client';

import React from 'react';
import { useGameStore, calculateLevelInfo } from '@/hooks/useGameStore';
import { GameLogo } from './GameLogo';
import { AudioButton } from './AudioButton';

export const GameHUD: React.FC = () => {
  const { xp, selectedAvatar, setProfileOpen } = useGameStore();

  const levelInfo = calculateLevelInfo(xp);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-md border-b-2 border-[#C9A84C] px-3 py-2 flex items-center justify-between shadow-[0_4px_10px_rgba(0,0,0,0.8)] select-none">
      {/* Esquerda: Logo */}
      <GameLogo />

      {/* Direita: Perfil Minimalista (Apenas Ícone + LVL) & Botão de Som */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setProfileOpen(true)}
          className="flex items-center gap-1.5 bg-[#151515] hover:bg-[#1E1E24] border border-[#C9A84C] px-2 py-1 transition-all cursor-pointer shadow-[2px_2px_0px_#000]"
          title="Ver Perfil e Conquistas"
        >
          <span className="text-sm">{selectedAvatar.icon}</span>
          <span className="font-pixel text-[8px] text-[#F0D882] font-bold">
            LVL {levelInfo.level}
          </span>
        </button>

        <AudioButton />
      </div>
    </header>
  );
};




