'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'CARREGANDO...',
}) => {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-dominant text-white p-4">
      <div className="pixel-box p-6 flex flex-col items-center gap-4 max-w-xs w-full text-center">
        {/* Animated Pixel Box Spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-accent border-t-transparent shadow-[2px_2px_0px_#000000]"
        />

        <p className="font-pixel text-[11px] text-accent tracking-widest animate-pulse">
          {message}
        </p>
      </div>
    </div>
  );
};
