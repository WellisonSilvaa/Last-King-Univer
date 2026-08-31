'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/animations';
import { MOCK_BARBERS } from '@/lib/constants';
import { BarberCard } from '@/components/BarberCard/BarberCard';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { Barber } from '@/types';
import { audioManager } from '@/lib/audio';
import { fetchBarbersFromSupabase } from '@/lib/supabase/api';

export const BarberScene: React.FC = () => {
  const { setBarber, setScene, selectedBarber, selectedService } = useGameStore();
  const [barbers, setBarbers] = useState<Barber[]>(MOCK_BARBERS);

  useEffect(() => {
    fetchBarbersFromSupabase().then((data) => {
      if (data && data.length > 0) {
        const mapped: Barber[] = data.map((item: any, idx: number) => ({
          id: item.id,
          name: item.name,
          specialty: item.specialty || 'Barbeiro Imperial',
          rating: Number(item.rating) || 5.0,
          avatar: idx === 0 ? '🧙‍♂️' : idx === 1 ? '💈' : '🕶️',
        }));
        setBarbers(mapped);
      }
    });
  }, []);

  const handleSelectBarber = (barber: Barber) => {
    audioManager.playSelect();
    setBarber(barber);
    setScene('CALENDAR');
  };

  return (
    <motion.div
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full h-full flex flex-col items-center justify-center p-4 select-none z-50 pointer-events-auto"
    >
      <div className="pixel-box w-full max-w-md p-4 flex flex-col max-h-[85vh] bg-[#0D0D0D]/95 backdrop-blur-md">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[#C9A84C]/40 pb-3 mb-3">
          <div>
            <span className="font-pixel text-[7px] text-[#8899CC] tracking-widest uppercase block">
              ETAPA 2 DE 3
            </span>
            <h2 className="font-pixel text-[12px] md:text-[14px] text-[#C9A84C] tracking-wide uppercase drop-shadow-[2px_2px_0px_#000]">
              ESCOLHA O BARBEIRO
            </h2>
            {selectedService && (
              <span className="font-pixel text-[7.5px] text-gray-400 block mt-0.5">
                Serviço: {selectedService.name} (R$ {selectedService.price})
              </span>
            )}
          </div>
          <PixelButton
            variant="secondary"
            size="sm"
            onClick={() => setScene('SERVICE')}
          >
            VOLTAR
          </PixelButton>
        </div>

        {/* Lista de Barbeiros */}
        <div className="overflow-y-auto flex-1 flex flex-col gap-2.5 pr-1 my-1">
          {barbers.map((barber) => (
            <BarberCard
              key={barber.id}
              barber={barber}
              isSelected={selectedBarber?.id === barber.id}
              onSelect={handleSelectBarber}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
