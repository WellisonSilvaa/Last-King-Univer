'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/animations';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { InteractiveObject } from '@/components/InteractiveObject/InteractiveObject';
import { useGameStore } from '@/hooks/useGameStore';

export const InteriorScene: React.FC = () => {
  const { setScene, resetBooking } = useGameStore();

  return (
    <motion.div
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full h-full flex flex-col justify-between select-none pointer-events-none"
    >
      {/* ─── FUNDO DO INTERIOR VIA DOM (sem WebGL — evita bug de renderização no Chrome Android) ─── */}
      <img
        src="/assets/interior/interior.jpg"
        alt="Interior da barbearia"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        draggable={false}
      />

      {/* ─── DICA DE EXPLORAÇÃO ─── */}
      <div className="absolute top-4 left-0 right-0 flex justify-center pointer-events-none z-20">
        <motion.p
          className="text-[6.5px] md:text-[8px] text-[#C9A84C] tracking-[0.2em] uppercase font-bold bg-[#0D0D0D]/85 px-3 py-1.5 border border-[#C9A84C]/35 shadow-[3px_3px_0px_#000]"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          🔍 toque na cadeira para agendar
        </motion.p>
      </div>

      {/* ─── HITBOX DA CADEIRA DE BARBEIRO ─── */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <InteractiveObject
          left={41}
          top={69}
          width={31}
          height={25}
          label="Cadeira de Barbeiro"
          actionText="Agendar Horário"
          onClick={() => setScene('SERVICE')}
        />
      </div>

      {/* ─── BOTÃO DE SAÍDA DISCRETO (Voltar à rua) ─── */}
      <div className="absolute bottom-4 right-4 z-20 pointer-events-auto">
        <PixelButton
          variant="secondary"
          size="sm"
          onClick={resetBooking}
        >
          SAIR
        </PixelButton>
      </div>
    </motion.div>
  );
};

