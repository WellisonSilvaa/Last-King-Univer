'use client';

import React from 'react';
import { useGameStore } from '@/hooks/useGameStore';

// O PixiJS é usado apenas para cenas com animações reais (partículas, clima, etc.)
// A imagem estática do interior foi migrada para o DOM para evitar bugs de WebGL no Chrome Android
export const GameWorld: React.FC = () => {
  return (
    <pixiContainer>
      {/* Cenas futuras com animações WebGL podem ser adicionadas aqui */}
    </pixiContainer>
  );
};
