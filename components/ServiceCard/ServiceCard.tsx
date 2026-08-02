'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Service } from '@/types';
import { PixelButton } from '@/components/PixelButton/PixelButton';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
  isSelected?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelect,
  isSelected = false,
}) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative p-3 flex flex-col justify-between transition-all duration-150 border-2 select-none cursor-pointer ${
        isSelected
          ? 'bg-[#1E1E24] border-[#C9A84C] shadow-[3px_3px_0px_#C9A84C]'
          : 'bg-[#0D0D0D]/90 border-[#2D2B38] hover:border-[#C9A84C]/70 shadow-[3px_3px_0px_#000]'
      }`}
    >
      {/* Header do Card: Ícone + Nome + Preço */}
      <div className="flex items-start justify-between gap-2 border-b border-gray-800 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{service.icon || '✂️'}</span>
          <div>
            <h3 className="font-pixel text-[10px] md:text-[11px] text-[#C9A84C] uppercase tracking-wide">
              {service.name}
            </h3>
            <span className="font-pixel text-[7px] text-gray-400">
              ⏱ {service.duration}
            </span>
          </div>
        </div>
        <div className="font-pixel text-[11px] text-[#F0D882] font-bold">
          R$ {service.price}
        </div>
      </div>

      {/* Descrição curta */}
      <p className="font-pixel text-[7.5px] leading-relaxed text-gray-300 my-2">
        {service.description}
      </p>

      {/* Recompensa XP & Botão de Seleção */}
      <div className="flex items-center justify-between pt-1">
        <span className="font-pixel text-[7px] text-[#8899CC] tracking-wider">
          +{service.xpReward} XP
        </span>
        <PixelButton
          variant={isSelected ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onSelect(service)}
        >
          {isSelected ? 'SELECIONADO' : 'ESCOLHER'}
        </PixelButton>
      </div>
    </motion.div>
  );
};
