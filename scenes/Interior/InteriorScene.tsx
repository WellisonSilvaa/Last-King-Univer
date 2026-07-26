'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeVariants } from '@/lib/animations';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';

export const InteriorScene: React.FC = () => {
  const { setScene, resetBooking } = useGameStore();

  return (
    <motion.div
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full h-[100dvh] bg-[#0D0D0D] flex flex-col items-center justify-end select-none overflow-hidden"
    >
      {/* Interior real da barbearia como imagem de fundo */}
      <Image
        src="/assets/interior/interior.jpg"
        alt="Interior da Last Kings Barbearia em pixel art"
        fill
        priority
        className="object-cover pixel-art"
        sizes="100vw"
      />

      {/* Overlay escuro sutil para legibilidade dos botões */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />

      {/* Painel de ações sobreposto na parte inferior */}
      <div className="relative z-20 w-full max-w-md px-4 pb-8 flex flex-col items-center gap-3">
        <div className="pixel-box w-full p-4 flex flex-col items-center gap-4 bg-[#0D0D0D]/85 backdrop-blur-sm">
          <h1 className="font-pixel text-[12px] md:text-[14px] text-accent tracking-wider uppercase drop-shadow-[2px_2px_0px_#000]">
            BEM-VINDO À LAST KINGS!
          </h1>

          <p className="font-pixel text-[9px] leading-relaxed text-gray-300 text-center">
            Explore a barbearia e escolha seu serviço para agendar.
          </p>

          <PixelButton
            variant="primary"
            size="md"
            onClick={() => setScene('SERVICE')}
            className="w-full"
          >
            AGENDAR SERVIÇO
          </PixelButton>

          <PixelButton
            variant="secondary"
            size="sm"
            onClick={resetBooking}
            className="w-full"
          >
            VOLTAR À FACHADA
          </PixelButton>
        </div>
      </div>
    </motion.div>
  );
};
