'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/animations';
import { Calendar } from '@/components/Calendar/Calendar';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { audioManager } from '@/lib/audio';

export const CalendarScene: React.FC = () => {
  const { setSchedule, setScene, selectedService, selectedBarber } = useGameStore();

  const handleScheduleSelect = (date: string, time: string) => {
    audioManager.playSelect();
    setSchedule(date, time);
    setScene('CONFIRMATION');
  };

  return (
    <motion.div
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full h-full flex flex-col items-center justify-center p-4 select-none z-50 pointer-events-auto"
    >
      <div className="pixel-box w-full max-w-md p-4 flex flex-col max-h-[88vh] bg-[#0D0D0D]/95 backdrop-blur-md">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[#C9A84C]/40 pb-3 mb-3">
          <div>
            <span className="font-pixel text-[7px] text-[#8899CC] tracking-widest uppercase block">
              ETAPA 3 DE 3
            </span>
            <h2 className="font-pixel text-[12px] md:text-[14px] text-[#C9A84C] tracking-wide uppercase drop-shadow-[2px_2px_0px_#000]">
              DATA E HORÁRIO
            </h2>
            {selectedService && selectedBarber && (
              <span className="font-pixel text-[7px] text-gray-400 block mt-0.5">
                {selectedService.name} • {selectedBarber.name}
              </span>
            )}
          </div>
          <PixelButton
            variant="secondary"
            size="sm"
            onClick={() => setScene('BARBER')}
          >
            VOLTAR
          </PixelButton>
        </div>

        {/* Componente de Calendário Retrô */}
        <div className="overflow-y-auto flex-1 pr-1 my-1">
          <Calendar onSelectSchedule={handleScheduleSelect} />
        </div>
      </div>
    </motion.div>
  );
};
