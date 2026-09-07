'use client';

import React, { useState, useEffect } from 'react';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { fetchAppointmentsByDate, fetchBusinessHours, fetchSpecialDays, fetchAllServicesAdmin } from '@/lib/supabase/api';
import { DatabaseBusinessHours, DatabaseSpecialDay } from '@/types/database';

interface CalendarProps {
  onSelectSchedule: (date: string, time: string) => void;
}

interface BookedInterval {
  startMin: number;
  endMin: number;
}

function generateTimeSlots(openTime: string, closeTime: string, intervalMinutes: number = 30): string[] {
  const slots: string[] = [];
  const [openHour, openMin] = (openTime || '09:00').split(':').map(Number);
  const [closeHour, closeMin] = (closeTime || '18:00').split(':').map(Number);

  let currentTotalMinutes = openHour * 60 + (openMin || 0);
  const endTotalMinutes = closeHour * 60 + (closeMin || 0);

  while (currentTotalMinutes < endTotalMinutes) {
    const h = Math.floor(currentTotalMinutes / 60);
    const m = currentTotalMinutes % 60;
    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    slots.push(timeStr);
    currentTotalMinutes += intervalMinutes;
  }

  return slots;
}

export const Calendar: React.FC<CalendarProps> = ({ onSelectSchedule }) => {
  const { selectedBarber, selectedService } = useGameStore();

  // Duração do serviço selecionado em minutos (padrão 30)
  const selectedDurationMinutes = selectedService
    ? (typeof selectedService.duration === 'number'
        ? selectedService.duration
        : parseInt(String(selectedService.duration), 10) || 30)
    : 30;

  const today = new Date();
  const formatLocalYYYYMMDD = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Limite estrito de 1 semana (7 dias a partir de hoje)
  const days = Array.from({ length: 7 }).map((_, i) => {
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
  const [bookedIntervals, setBookedIntervals] = useState<BookedInterval[]>([]);
  const [businessHours, setBusinessHours] = useState<DatabaseBusinessHours[]>([]);
  const [specialDays, setSpecialDays] = useState<DatabaseSpecialDay[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Carregar dados de funcionamento da barbearia
  useEffect(() => {
    let isMounted = true;
    Promise.all([fetchBusinessHours(), fetchSpecialDays()]).then(([hours, specials]) => {
      if (isMounted) {
        setBusinessHours(hours);
        setSpecialDays(specials);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Carregar agendamentos e calcular intervalos de tempo ocupados
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    Promise.all([
      fetchAppointmentsByDate(selectedDate),
      fetchAllServicesAdmin(),
    ]).then(([appointments, allServices]) => {
      if (!isMounted) return;

      // Mapa de duração dos serviços
      const durationMap: Record<string, number> = {};
      allServices.forEach((s) => {
        if (s.id) durationMap[s.id] = Number(s.duration_minutes) || 30;
        if (s.name) durationMap[s.name.trim().toLowerCase()] = Number(s.duration_minutes) || 30;
      });

      const active = appointments.filter((a) => a.status !== 'cancelled');
      
      const barberBookings = selectedBarber
        ? active.filter(
            (a) =>
              (a.barber_id && selectedBarber.id && a.barber_id === selectedBarber.id) ||
              (a.barber_name &&
                selectedBarber.name &&
                a.barber_name.trim().toLowerCase() === selectedBarber.name.trim().toLowerCase())
          )
        : active;

      // Calcular o intervalo [startMin, endMin] de cada agendamento existente
      const intervals: BookedInterval[] = barberBookings.map((a) => {
        const [hStr, mStr] = a.appointment_time.split(':');
        const startMin = parseInt(hStr, 10) * 60 + (parseInt(mStr, 10) || 0);
        const dur = (a.service_id && durationMap[a.service_id]) ||
                    (a.service_name && durationMap[a.service_name.trim().toLowerCase()]) ||
                    30;
        return {
          startMin,
          endMin: startMin + dur,
        };
      });

      setBookedIntervals(intervals);
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [selectedDate, selectedBarber]);

  // Função auxiliar para determinar configuração do dia selecionado
  const getDayConfig = (dateStr: string) => {
    // 1. Dias especiais (exceções/feriados)
    const special = specialDays.find((s) => s.date === dateStr);
    if (special) {
      if (special.is_closed) {
        return { isClosed: true, reason: special.reason || 'Feriado / Fechado', openTime: '09:00', closeTime: '18:00', interval: 30 };
      }
      return {
        isClosed: false,
        reason: special.reason || '',
        openTime: special.open_time || '09:00',
        closeTime: special.close_time || '18:00',
        interval: 30,
      };
    }

    // 2. Horários padrão da semana
    const [y, m, d] = dateStr.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dayOfWeek = dateObj.getDay();

    const bh = businessHours.find((h) => h.day_of_week === dayOfWeek);
    if (bh) {
      if (!bh.is_open) {
        return { isClosed: true, reason: 'Fechado neste dia', openTime: '09:00', closeTime: '18:00', interval: 30 };
      }
      return {
        isClosed: false,
        reason: '',
        openTime: bh.open_time || '09:00',
        closeTime: bh.close_time || '18:00',
        interval: bh.slot_interval_minutes || 30,
      };
    }

    // 3. Fallback se banco offline
    if (dayOfWeek === 0) {
      return { isClosed: true, reason: 'Domingo - Fechado', openTime: '09:00', closeTime: '18:00', interval: 30 };
    }

    return { isClosed: false, reason: '', openTime: '09:00', closeTime: '18:00', interval: 30 };
  };

  const currentDayConfig = getDayConfig(selectedDate);
  const timeSlots = currentDayConfig.isClosed
    ? []
    : generateTimeSlots(currentDayConfig.openTime, currentDayConfig.closeTime, currentDayConfig.interval);

  // Minutos de encerramento do expediente no dia
  const [closeH, closeM] = (currentDayConfig.closeTime || '18:00').split(':').map(Number);
  const closeTimeMinutes = closeH * 60 + (closeM || 0);

  // Verificar se o horário selecionado ainda é válido
  useEffect(() => {
    if (selectedTime) {
      const [hStr, mStr] = selectedTime.split(':');
      const startMin = parseInt(hStr, 10) * 60 + (parseInt(mStr, 10) || 0);
      const endMin = startMin + selectedDurationMinutes;

      const exceedsClosing = endMin > closeTimeMinutes;
      const hasConflict = bookedIntervals.some(
        (inv) => startMin < inv.endMin && endMin > inv.startMin
      );

      if (currentDayConfig.isClosed || exceedsClosing || hasConflict) {
        setSelectedTime(null);
      }
    }
  }, [selectedDate, bookedIntervals, currentDayConfig.isClosed, selectedDurationMinutes]);

  const handleConfirm = () => {
    if (selectedDate && selectedTime && !currentDayConfig.isClosed) {
      onSelectSchedule(selectedDate, selectedTime);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full select-none">
      {/* ── Seletor de Dias (Limite de 1 Semana / 7 Dias) ── */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-pixel text-[8px] uppercase tracking-wider text-[#C9A84C]">
            1. ESCOLHA O DIA (PRÓXIMOS 7 DIAS):
          </h4>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
          {days.map((day) => {
            const isSelected = selectedDate === day.fullDate;
            const dayCfg = getDayConfig(day.fullDate);
            return (
              <button
                key={day.fullDate}
                type="button"
                onClick={() => setSelectedDate(day.fullDate)}
                className={`p-1.5 flex flex-col items-center justify-center border-2 transition-all cursor-pointer select-none ${
                  isSelected
                    ? 'bg-[#C9A84C] border-[#F0D882] text-black shadow-[2px_2px_0px_#000]'
                    : dayCfg.isClosed
                    ? 'bg-[#150D0D] border-red-900/50 text-red-400 hover:border-red-600'
                    : 'bg-[#0D0D0D] border-[#2D2B38] text-white hover:border-[#C9A84C]'
                }`}
              >
                <span className="font-pixel text-[5.5px] opacity-80">{day.dayName}</span>
                <span className="font-pixel text-[11px] font-bold my-0.5">{day.dayNum}</span>
                <span className={`font-pixel text-[5.5px] ${dayCfg.isClosed ? 'text-red-400 font-bold' : 'opacity-80'}`}>
                  {dayCfg.isClosed ? 'FECHADO' : day.monthName}
                </span>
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
          <div className="flex items-center gap-2">
            <span className="font-pixel text-[7px] text-[#F0D882]">
              ⏱️ Duração: {selectedDurationMinutes} min
            </span>
            {loading && (
              <span className="font-pixel text-[7px] text-gray-400 animate-pulse">
                Verificando...
              </span>
            )}
          </div>
        </div>

        {currentDayConfig.isClosed ? (
          <div className="bg-red-950/40 border-2 border-red-900/80 p-4 rounded text-center my-2">
            <span className="font-pixel text-[9px] text-red-400 block mb-1">
              🚫 BARBEARIA FECHADA NESTA DATA
            </span>
            <span className="font-pixel text-[7px] text-gray-400 block">
              {currentDayConfig.reason || 'Não haverá atendimento neste dia.'}
            </span>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {timeSlots.map((time) => {
              const [hStr, mStr] = time.split(':');
              const slotStartMin = parseInt(hStr, 10) * 60 + (parseInt(mStr, 10) || 0);
              const slotEndMin = slotStartMin + selectedDurationMinutes;

              // 1. Excede horário de fechamento
              const exceedsClosing = slotEndMin > closeTimeMinutes;

              // 2. Conflita com agendamento existente (considerando duração)
              const hasConflict = bookedIntervals.some(
                (inv) => slotStartMin < inv.endMin && slotEndMin > inv.startMin
              );

              // 3. Já passou (se for hoje)
              const isToday = selectedDate === formatLocalYYYYMMDD(new Date());
              let isPast = false;
              if (isToday) {
                const now = new Date();
                const currentHour = now.getHours();
                const currentMin = now.getMinutes();
                if (parseInt(hStr, 10) < currentHour || (parseInt(hStr, 10) === currentHour && parseInt(mStr, 10) <= currentMin)) {
                  isPast = true;
                }
              }

              const isDisabled = exceedsClosing || hasConflict || isPast;
              const isSelected = selectedTime === time;

              if (isDisabled) {
                let reasonTitle = 'Horário indisponível';
                if (isPast) reasonTitle = 'Horário já passou';
                else if (hasConflict) reasonTitle = 'Horário ocupado/conflito com serviço';
                else if (exceedsClosing) reasonTitle = `Tempo do serviço (${selectedDurationMinutes} min) excede horário de fechamento`;

                return (
                  <button
                    key={time}
                    type="button"
                    disabled
                    className="py-2 px-1 text-center font-pixel text-[7.5px] border-2 bg-red-950/30 border-red-900/60 text-red-400/70 line-through opacity-60 cursor-not-allowed select-none"
                    title={reasonTitle}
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
        )}
      </div>

      {/* ── Botão Avançar ── */}
      <div className="pt-2 flex justify-end">
        <PixelButton
          variant="primary"
          size="md"
          disabled={!selectedDate || !selectedTime || currentDayConfig.isClosed}
          onClick={handleConfirm}
          className="w-full"
        >
          CONFIRMAR HORÁRIO
        </PixelButton>
      </div>
    </div>
  );
};
