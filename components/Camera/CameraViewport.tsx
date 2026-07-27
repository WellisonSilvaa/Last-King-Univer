'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cameraZoomVariants } from '@/lib/animations';

interface CameraViewportProps {
  children: React.ReactNode;
  isZooming?: boolean;
}

export const CameraViewport: React.FC<CameraViewportProps> = ({
  children,
  isZooming = false,
}) => {
  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-black flex items-center justify-center select-none">
      <motion.div
        variants={cameraZoomVariants}
        initial="initial"
        animate={isZooming ? 'zoom' : 'initial'}
        className="w-full h-full relative flex items-center justify-center"
      >
        {children}
      </motion.div>
    </div>
  );
};
