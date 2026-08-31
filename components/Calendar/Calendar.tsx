'use client';

import React, { useState, useEffect } from 'react';
import { AVAILABLE_TIMES } from '@/lib/constants';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { fetchAppointmentsByDate } from '@/lib/supabase/api';

interface CalendarProps {
  onSelectSchedule: (date: string, time: string) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ onSelectSchedule }) => {
  const { selectedBarber } = useGameStore();

  const today = new Date();
  const formatLocalYYYYMMDD = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const days = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      fullDate: formatLocalYYYYMMDD(d),
      dayName: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').toUpperCase(),
      dayNum: d.getDate(),
      monthName: d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '').toUpperCase(),
    };
  });

  const [selectedDate, setSelectedDate] = useState<string>(days[0].fullDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchAppointmentsByDate(selectedDate).then((appointments) => {
      if (!isMounted) return;

      // Filtrar agendamentos ativos (não cancelados)
      const active = appointments.filter((a) => a.status !== 'cancelled');
      
      // Filtrar por barbeiro (compara ID ou Nome de forma insensível a maiúsculas/minúsculas)
      const barberBookings = selectedBarber
        ? active.filter(
            (a) =>
              (a.barber_id && selectedBarber.id && a.barber_id === selectedBarber.id) ||
              (a.barber_name &&
                selectedBarber.name &&
                a.barber_name.trim().toLowerCase() === selectedBarber.name.trim().toLowerCase())
          )
        : active;

      const times = barberBookings.map((a) => a.appointment_time.trim());
      setBookedTimes(times);
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [selectedDate, selectedBarber]);


  // Se o horário atualmente selecionado for ocupado, desmarcar
  useEffect(() => {
    if (selectedTime && bookedTimes.includes(selectedTime)) {
      setSelectedTime(null);
    }
  }, [bookedTimes, selectedTime]);

  const handleConfirm = () => {
    if (selectedDate && selectedTime && !bookedTimes.includes(selectedTime)) {
      onSelectSchedule(selectedDate, selectedTime);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full select-none">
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
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-pixel text-[8px] uppercase tracking-wider text-[#C9A84C]">
            2. ESCOLHA O HORÁRIO:
          </h4>
          {loading && (
            <span className="font-pixel text-[7px] text-gray-400 animate-pulse">
              Verificando vagas...
            </span>
          )}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {AVAILABLE_TIMES.map((time) => {
            const isBooked = bookedTimes.includes(time);
            const isSelected = selectedTime === time;

            // Verificar se o horário já passou (apenas se a data selecionada for HOJE)
            const isToday = selectedDate === formatLocalYYYYMMDD(new Date());
            let isPast = false;

            if (isToday) {
              const now = new Date();
              const [hStr, mStr] = time.split(':');
              const timeHour = parseInt(hStr, 10);
              const timeMin = parseInt(mStr, 10);

              const currentHour = now.getHours();
              const currentMin = now.getMinutes();

              if (timeHour < currentHour || (timeHour === currentHour && timeMin <= currentMin)) {
                isPast = true;
              }
            }

            const isDisabled = isBooked || isPast;

            if (isDisabled) {
              return (
                <button
                  key={time}
                  type="button"
                  disabled
                  className="py-2 px-1 text-center font-pixel text-[7.5px] border-2 bg-red-950/30 border-red-900/60 text-red-400/70 line-through opacity-60 cursor-not-allowed select-none"
                  title={isPast ? 'Horário já passou' : 'Horário já reservado'}
                >
                  {time}
                </button>
              );
            }

            return (
              <button
                key={time}
                type="button"
                onClick={() => setSelectedTime(time)}
                className={`py-2 px-1 text-center font-pixel text-[8px] border-2 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#C9A84C] border-[#F0D882] text-[#0D0D0D] font-bold shadow-[2px_2px_0px_#000]'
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
          disabled={!selectedDate || !selectedTime || bookedTimes.includes(selectedTime)}
          onClick={handleConfirm}
          className="w-full"
        >
          CONFIRMAR HORÁRIO
        </PixelButton>
      </div>
    </div>
  );
};


