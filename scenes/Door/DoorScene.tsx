'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { doorLeftVariants, doorRightVariants, fadeDarkVariants } from '@/lib/animations';

export const DoorScene: React.FC = () => {
  const { setScene } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Trigger door opening slightly after scene mounts
    const openTimer = setTimeout(() => {
      setIsOpen(true);
    }, 200);

    // Trigger scene transition to INTERIOR after door opens and dark fade completes
    const transitionTimer = setTimeout(() => {
      setScene('INTERIOR');
    }, 1800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(transitionTimer);
    };
  }, [setScene]);

  return (
    <div className="relative w-full h-[100dvh] bg-[#0A0812] flex items-center justify-center overflow-hidden">
      
      {/* Warm Golden Interior Glowing Light Behind Doors */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#3B2912] via-[#2A1D0B] to-[#120B03] flex items-center justify-center">
        <div className="text-center flex flex-col items-center gap-3 z-0 animate-pulse">
          <span className="text-[32px]">💈</span>
          <p className="font-pixel text-[12px] text-accent tracking-widest uppercase drop-shadow-[0_0_10px_#C9A84C]">
            ENTRANDO NA BARBEARIA...
          </p>
        </div>
      </div>

      {/* Main Door Frame */}
      <div className="relative w-full max-w-md h-[80vh] border-8 border-[#1C140D] bg-transparent flex overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)]">
        
        {/* Left Door Half */}
        <motion.div
          variants={doorLeftVariants}
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          className="w-1/2 h-full bg-[#2C1D11] border-r-4 border-[#140D07] relative flex items-center justify-end pr-3 z-10"
        >
          <div className="w-full h-full border-4 border-[#3D2817] flex flex-col justify-between p-4">
            <div className="w-full h-1/3 border-2 border-[#191009] bg-[#22160C]" />
            <div className="w-full h-1/3 border-2 border-[#191009] bg-[#22160C]" />
          </div>
          {/* Golden Handle */}
          <div className="absolute right-2 w-3 h-8 bg-[#C9A84C] rounded-sm border-2 border-[#59481E] shadow-[2px_2px_0_#000]" />
        </motion.div>

        {/* Right Door Half */}
        <motion.div
          variants={doorRightVariants}
          initial="closed"
          animate={isOpen ? 'open' : 'closed'}
          className="w-1/2 h-full bg-[#2C1D11] border-l-4 border-[#140D07] relative flex items-center justify-start pl-3 z-10"
        >
          <div className="w-full h-full border-4 border-[#3D2817] flex flex-col justify-between p-4">
            <div className="w-full h-1/3 border-2 border-[#191009] bg-[#22160C]" />
            <div className="w-full h-1/3 border-2 border-[#191009] bg-[#22160C]" />
          </div>
          {/* Golden Handle */}
          <div className="absolute left-2 w-3 h-8 bg-[#C9A84C] rounded-sm border-2 border-[#59481E] shadow-[2px_2px_0_#000]" />
        </motion.div>
      </div>

      {/* Retro Status Message Banner */}
      <div className="absolute bottom-12 z-20 bg-secondary/90 px-4 py-2 border-2 border-accent text-accent font-pixel text-[10px] uppercase tracking-wide">
        As portas se abrem...
      </div>

      {/* Dark Overlay Fade Out Transition */}
      <motion.div
        variants={fadeDarkVariants}
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        className="absolute inset-0 bg-black pointer-events-none z-30"
        style={{ transitionDelay: '1s' }}
      />
    </div>
  );
};
