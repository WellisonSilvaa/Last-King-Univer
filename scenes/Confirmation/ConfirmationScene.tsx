'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { fadeVariants } from '@/lib/animations';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { useGameStore } from '@/hooks/useGameStore';
import { audioManager } from '@/lib/audio';
import { saveAppointment } from '@/lib/supabase/api';

export const ConfirmationScene: React.FC = () => {
  const {
    selectedService,
    selectedBarber,
    selectedDate,
    selectedTime,
    playerName,
    userId,
    addXP,
    unlockAchievement,
    resetBooking,
  } = useGameStore();

  const xpEarned = selectedService?.xpReward || 50;
  const hasProcessedRef = useRef(false);

  useEffect(() => {
    if (hasProcessedRef.current) return;
    hasProcessedRef.current = true;

    // Tocar som de confirmação retrô de celebração
    audioManager.playConfirm();

    // Recompensar o jogador com XP
    addXP(xpEarned);

    // Desbloquear Conquista "Primeira Visita ao Reino"
    unlockAchievement('first_booking');

    // Desbloquear Conquista "Tratamento Real" se for combo
    if (selectedService?.name.toLowerCase().includes('combo')) {
      unlockAchievement('imperial_combo');
    }

    // Salvar o agendamento no Supabase atrelado ao cliente
    if (selectedService && selectedBarber && selectedDate && selectedTime) {
      saveAppointment({
        client_name: playerName || 'Cliente RPG',
        client_id: userId || undefined,
        service_name: selectedService.name,
        barber_name: selectedBarber.name,
        appointment_date: selectedDate,
        appointment_time: selectedTime,
        price: selectedService.price,
        status: 'confirmed',
        service_id: selectedService.id,
        barber_id: selectedBarber.id,
      });
    }
  }, [addXP, xpEarned, unlockAchievement, selectedService, selectedBarber, selectedDate, selectedTime, playerName, userId]);

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Não definida';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
  };

  return (
    <motion.div
      variants={fadeVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full h-full flex flex-col items-center justify-center p-4 select-none z-50 pointer-events-auto"
    >
      <div className="pixel-box w-full max-w-md p-5 flex flex-col items-center text-center bg-[#0D0D0D]/95 backdrop-blur-md">
        {/* Ícone Animado de Sucesso */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: [1.2, 1], opacity: 1 }}
          transition={{ duration: 0.4, ease: 'backOut' }}
          className="w-14 h-14 bg-[#C9A84C] border-4 border-[#F0D882] flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000] mb-3 text-black font-bold"
        >
          👑
        </motion.div>

        {/* Título de Sucesso */}
        <h2 className="font-pixel text-[13px] md:text-[15px] text-[#C9A84C] tracking-wide uppercase drop-shadow-[2px_2px_0px_#000]">
          AGENDAMENTO CONFIRMADO!
        </h2>
        <p className="font-pixel text-[8px] text-gray-300 mt-1 mb-4">
          Seu horário na Last Kings foi reservado com sucesso.
        </p>

        {/* Vinheta de Recompensa XP */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="w-full bg-[#1E1E24] border-2 border-[#C9A84C] p-3 mb-4 flex items-center justify-between shadow-[3px_3px_0px_#000]"
        >
          <div className="text-left">
            <span className="font-pixel text-[7px] text-[#8899CC] uppercase block">
              RECOMPENSA DE EXP:
            </span>
            <span className="font-pixel text-[11px] text-[#F0D882] font-bold">
              +{xpEarned} XP GANHOS
            </span>
          </div>
          <motion.span
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-xl"
          >
            ⚡
          </motion.span>
        </motion.div>

        {/* Resumo em Tabela Retrô */}
        <div className="w-full bg-[#0D0D0D] border border-gray-800 p-3 text-left font-pixel text-[8px] leading-relaxed flex flex-col gap-1.5 mb-5 text-gray-300">
          <div className="flex justify-between border-b border-gray-800 pb-1">
            <span className="text-gray-400">Serviço:</span>
            <span className="text-[#C9A84C]">{selectedService?.name || 'Não selecionado'}</span>
          </div>

          <div className="flex justify-between border-b border-gray-800 pb-1">
            <span className="text-gray-400">Barbeiro:</span>
            <span className="text-white">{selectedBarber?.name || 'Não selecionado'}</span>
          </div>

          <div className="flex justify-between border-b border-gray-800 pb-1">
            <span className="text-gray-400">Data:</span>
            <span className="text-white">{formatDate(selectedDate)}</span>
          </div>

          <div className="flex justify-between border-b border-gray-800 pb-1">
            <span className="text-gray-400">Horário:</span>
            <span className="text-white">{selectedTime || 'Não selecionado'}</span>
          </div>

          <div className="flex justify-between pt-1 font-bold">
            <span className="text-gray-400">Total a pagar:</span>
            <span className="text-[#F0D882] text-[9px]">R$ {selectedService?.price || 0}</span>
          </div>
        </div>

        {/* Botão Concluir */}
        <PixelButton
          variant="primary"
          size="md"
          onClick={resetBooking}
          className="w-full"
        >
          VOLTAR À BARBEARIA
        </PixelButton>
      </div>
    </motion.div>
  );
};
