'use client';

import React from 'react';
import { useGameStore } from '@/hooks/useGameStore';
import { audioManager } from '@/lib/audio';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { Volume2, VolumeX } from 'lucide-react';

export const AudioButton: React.FC = () => {
  const { isSoundOn, toggleSound } = useGameStore();

  const handleToggle = () => {
    audioManager.initOnUserGesture();
    const newSoundState = !isSoundOn;
    audioManager.setMuted(!newSoundState);
    toggleSound();
  };

  return (
    <PixelButton
      variant={isSoundOn ? 'primary' : 'secondary'}
      size="sm"
      onClick={handleToggle}
      aria-label="Alternar Som"
      className="min-w-[110px]"
    >
      {isSoundOn ? (
        <>
          <Volume2 size={12} />
          <span>SOM: ON</span>
        </>
      ) : (
        <>
          <VolumeX size={12} />
          <span>SOM: OFF</span>
        </>
      )}
    </PixelButton>
  );
};
