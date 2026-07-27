'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { buttonPulseVariants } from '@/lib/animations';
import { audioManager } from '@/lib/audio';
import { PixelButton } from '@/components/PixelButton/PixelButton';

export const StreetScene: React.FC = () => {
  const { setScene, toggleSound, isSoundOn } = useGameStore();
  const [isZooming, setIsZooming] = useState(false);

  const handleEnterClick = () => {
    if (isZooming) return;
    
    // Destravar contexto Web Audio API
    audioManager.initOnUserGesture();
    if (!isSoundOn) {
      audioManager.setMuted(false);
      toggleSound();
    }
    audioManager.playDoor();

    setIsZooming(true);

    // Após o zoom da câmera (1.2s), avançar para a cena da porta
    setTimeout(() => {
      setScene('DOOR');
    }, 1200);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Botão CTA sobreposto na parte inferior (DOM Layer) */}
      <div className="absolute bottom-[8vh] z-20 flex items-center justify-center w-full px-4 pointer-events-auto">
        <motion.div
          variants={buttonPulseVariants}
          initial="initial"
          animate="animate"
        >
          <PixelButton
            variant="primary"
            size="lg"
            onClick={handleEnterClick}
            disabled={isZooming}
            className="shadow-[0_0_20px_rgba(201,168,76,0.6)]"
          >
            TOQUE PARA ENTRAR
          </PixelButton>
        </motion.div>
      </div>
    </div>
  );
};
