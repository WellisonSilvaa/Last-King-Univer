'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Barber } from '@/types';
import { PixelButton } from '@/components/PixelButton/PixelButton';

interface BarberCardProps {
  barber: Barber;
  onSelect: (barber: Barber) => void;
  isSelected?: boolean;
}

export const BarberCard: React.FC<BarberCardProps> = ({
  barber,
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
      {/* Header com Avatar + Nome + Estrelas */}
      <div className="flex items-center gap-3 border-b border-gray-800 pb-2">
        <div className="w-10 h-10 bg-[#1E1E24] border-2 border-[#C9A84C] flex items-center justify-center text-xl shadow-[2px_2px_0px_#000]">
          {barber.avatar}
        </div>
        <div className="flex-1">
          <h3 className="font-pixel text-[10px] md:text-[11px] text-[#C9A84C] uppercase tracking-wide">
            {barber.name}
          </h3>
          <div className="flex items-center gap-1 text-[8px] text-[#F0D882] my-0.5">
            {'★'.repeat(barber.rating)}
          </div>
        </div>
      </div>

      {/* Especialidade e Bio */}
      <div className="my-2">
        <span className="font-pixel text-[7px] text-[#8899CC] block uppercase tracking-wider mb-1">
          {barber.specialty}
        </span>
        {barber.bio && (
          <p className="font-pixel text-[7px] leading-relaxed text-gray-300">
            {barber.bio}
          </p>
        )}
      </div>

      {/* Botão de Seleção */}
      <div className="flex justify-end pt-1">
        <PixelButton
          variant={isSelected ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => onSelect(barber)}
        >
          {isSelected ? 'SELECIONADO' : 'SELECIONAR'}
        </PixelButton>
      </div>
    </motion.div>
  );
};
