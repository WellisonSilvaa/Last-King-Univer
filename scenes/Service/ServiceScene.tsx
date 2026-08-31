'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/animations';
import { MOCK_SERVICES } from '@/lib/constants';
import { ServiceCard } from '@/components/ServiceCard/ServiceCard';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { Service } from '@/types';
import { audioManager } from '@/lib/audio';
import { fetchServicesFromSupabase } from '@/lib/supabase/api';

export const ServiceScene: React.FC = () => {
  const { setService, setScene, selectedService } = useGameStore();
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);

  useEffect(() => {
    fetchServicesFromSupabase().then((data) => {
      if (data && data.length > 0) {
        const mapped: Service[] = data.map((item: any, idx: number) => ({
          id: item.id,
          name: item.name,
          description: item.description || '',
          price: Number(item.price),
          duration: item.duration_minutes || 30,
          xpReward: 50 + idx * 25,
          icon: idx === 0 ? '✂️' : idx === 1 ? '🪒' : idx === 2 ? '👑' : '✨',
        }));
        setServices(mapped);
      }
    });
  }, []);

  const handleSelectService = (service: Service) => {
    audioManager.playSelect();
    setService(service);
    setScene('BARBER');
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
              ETAPA 1 DE 3
            </span>
            <h2 className="font-pixel text-[12px] md:text-[14px] text-[#C9A84C] tracking-wide uppercase drop-shadow-[2px_2px_0px_#000]">
              ESCOLHA SEU SERVIÇO
            </h2>
          </div>
          <PixelButton
            variant="secondary"
            size="sm"
            onClick={() => setScene('INTERIOR')}
          >
            VOLTAR
          </PixelButton>
        </div>

        {/* Lista de Serviços */}
        <div className="overflow-y-auto flex-1 flex flex-col gap-2.5 pr-1 my-1">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isSelected={selectedService?.id === service.id}
              onSelect={handleSelectService}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
