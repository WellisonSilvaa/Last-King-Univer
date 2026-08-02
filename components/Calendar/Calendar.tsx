'use client';

import React, { useState } from 'react';
import { AVAILABLE_TIMES } from '@/lib/constants';
import { PixelButton } from '@/components/PixelButton/PixelButton';

interface CalendarProps {
  onSelectSchedule: (date: string, time: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ onSelectSchedule }) => {
  // Gerar os próximos 7 dias úteis a partir de hoje
  const today = new Date();
  const days = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      fullDate: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').toUpperCase(),
      dayNum: d.getDate(),
      monthName: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase(),
    };
  });

  const [selectedDate, setSelectedDate] = useState<string>(days[0].fullDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      onSelectSchedule(selectedDate, selectedTime);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* ── Seletor de Dias ── */}
      <div>
        <h4 className="font-pixel text-[8px] uppercase tracking-wider text-[#C9A84C] mb-2">
          1. ESCOLHA O DIA:
        </h4>
        <div className="grid grid-cols-3 gap-2">
          {days.map((day) => {
            const isSelected = selectedDate === day.fullDate;
            return (
              <button
                key={day.fullDate}
                type="button"
                onClick={() => setSelectedDate(day.fullDate)}
                className={`p-2 flex flex-col items-center justify-center border-2 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#C9A84C] border-[#F0D882] text-black shadow-[2px_2px_0px_#000]'
                    : 'bg-[#0D0D0D] border-[#2D2B38] text-white hover:border-[#C9A84C]'
                }`}
              >
                <span className="font-pixel text-[6px] opacity-80">{day.dayName}</span>
                <span className="font-pixel text-[12px] font-bold my-0.5">{day.dayNum}</span>
                <span className="font-pixel text-[6px] opacity-80">{day.monthName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Grade de Horários ── */}
      <div>
        <h4 className="font-pixel text-[8px] uppercase tracking-wider text-[#C9A84C] mb-2">
          2. ESCOLHA O HORÁRIO:
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {AVAILABLE_TIMES.map((time) => {
            const isSelected = selectedTime === time;
            return (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`py-2 px-1 text-center font-pixel text-[8px] border-2 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#C9A84C] border-[#F0D882] text-black font-bold shadow-[2px_2px_0px_#000]'
                    : 'bg-[#0D0D0D] border-[#2D2B38] text-gray-200 hover:border-[#C9A84C]'
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Botão Avançar ── */}
      <div className="pt-2 flex justify-end">
        <PixelButton
          variant="primary"
          size="md"
          disabled={!selectedDate || !selectedTime}
          onClick={handleConfirm}
          className="w-full"
        >
          CONFIRMAR HORÁRIO
        </PixelButton>
      </div>
    </div>
  );
};
