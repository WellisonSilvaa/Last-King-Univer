'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore, calculateLevelInfo } from '@/hooks/useGameStore';
import { DEFAULT_AVATARS } from '@/lib/constants';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { audioManager } from '@/lib/audio';

export const ProfileModal: React.FC = () => {
  const {
    isProfileOpen,
    setProfileOpen,
    xp,
    playerName,
    setPlayerName,
    selectedAvatar,
    setAvatar,
    achievements,
  } = useGameStore();

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(playerName);

  if (!isProfileOpen) return null;

  const levelInfo = calculateLevelInfo(xp);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setPlayerName(tempName.trim());
    }
    setIsEditingName(false);
  };

  const handleClose = () => {
    audioManager.playSelect();
    setProfileOpen(false);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[90] flex items-center justify-center p-4 pointer-events-auto select-none"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="pixel-box w-full max-w-lg bg-[#0D0D0D] border-4 border-[#C9A84C] p-5 text-white font-pixel flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-[#C9A84C]/30 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">👑</span>
              <h2 className="text-[12px] md:text-[14px] text-[#C9A84C] uppercase tracking-wider font-bold">
                PERFIL DO JOGADOR
              </h2>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-white text-sm font-bold px-2 py-0.5 border border-gray-700 bg-[#151515]"
            >
              ✕
            </button>
          </div>

          {/* Cartão de Perfil Principal */}
          <div className="bg-[#151515] border-2 border-gray-800 p-4 flex flex-col md:flex-row items-center gap-4">
            {/* Avatar Atual */}
            <div className="w-16 h-16 bg-[#0D0D0D] border-2 border-[#C9A84C] flex items-center justify-center text-3xl shadow-[3px_3px_0px_#000]">
              {selectedAvatar.icon}
            </div>

            {/* Info do Jogador */}
            <div className="flex-1 w-full text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                {isEditingName ? (
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      className="bg-[#0D0D0D] border border-[#C9A84C] text-[#C9A84C] text-[10px] px-2 py-0.5 font-pixel focus:outline-none"
                    />
                    <button
                      onClick={handleSaveName}
                      className="text-[8px] bg-[#C9A84C] text-black px-2 py-1 font-bold"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-[11px] text-white font-bold">
                      {playerName}
                    </h3>
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="text-[7px] text-gray-400 hover:text-[#C9A84C]"
                    >
                      ✏️
                    </button>
                  </>
                )}
              </div>

              {/* Título & Nível */}
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-[8px] text-[#F0D882] bg-[#C9A84C]/20 border border-[#C9A84C]/40 px-2 py-0.5">
                  LVL {levelInfo.level} — {levelInfo.title}
                </span>
              </div>

              {/* Barra de Progresso de XP */}
              <div className="w-full bg-[#0D0D0D] border border-gray-800 h-3 relative overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#C9A84C] to-[#F0D882] h-full transition-all duration-500"
                  style={{ width: `${levelInfo.progressPercent}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[7px] font-bold text-white drop-shadow-[1px_1px_0px_#000]">
                  {xp} / {levelInfo.maxXP} XP
                </span>
              </div>
            </div>
          </div>

          {/* Seletor de Avatares */}
          <div>
            <h4 className="text-[9px] text-[#C9A84C] uppercase mb-2 font-bold">
              ESCOLHA SEU AVATAR:
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {DEFAULT_AVATARS.map((av) => {
                const isUnlocked = levelInfo.level >= av.unlockedLevel;
                const isSelected = selectedAvatar.id === av.id;

                return (
                  <button
                    key={av.id}
                    disabled={!isUnlocked}
                    onClick={() => {
                      if (isUnlocked) setAvatar(av);
                    }}
                    className={`p-2 border-2 flex flex-col items-center justify-center transition-all ${
                      isSelected
                        ? 'border-[#F0D882] bg-[#C9A84C]/20 shadow-[2px_2px_0px_#000]'
                        : isUnlocked
                        ? 'border-gray-700 bg-[#151515] hover:border-[#C9A84C]'
                        : 'border-gray-800 bg-[#0D0D0D] opacity-40 cursor-not-allowed'
                    }`}
                  >
                    <span className="text-xl">{av.icon}</span>
                    <span className="text-[6px] text-gray-300 mt-1">
                      {isUnlocked ? av.name : `Lvl ${av.unlockedLevel}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quadro de Conquistas */}
          <div>
            <h4 className="text-[9px] text-[#C9A84C] uppercase mb-2 font-bold flex items-center justify-between">
              <span>CONQUISTAS ({achievements.filter((a) => a.isUnlocked).length}/{achievements.length})</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`p-2 border flex items-center gap-2.5 transition-all ${
                    ach.isUnlocked
                      ? 'border-[#C9A84C]/50 bg-[#151515]'
                      : 'border-gray-800 bg-[#0D0D0D]/60 opacity-50'
                  }`}
                >
                  <div
                    className={`w-8 h-8 flex items-center justify-center text-base border ${
                      ach.isUnlocked
                        ? 'bg-[#C9A84C]/20 border-[#C9A84C]'
                        : 'bg-gray-800 border-gray-700 text-gray-500'
                    }`}
                  >
                    {ach.isUnlocked ? ach.icon : '🔒'}
                  </div>

                  <div className="flex-1 text-left">
                    <h5 className="text-[8px] font-bold text-white">
                      {ach.title}
                    </h5>
                    <p className="text-[6.5px] text-gray-400 leading-tight">
                      {ach.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Botões Ação */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <PixelButton
              variant="secondary"
              size="md"
              onClick={async () => {
                audioManager.playSelect();
                await useGameStore.getState().logout();
              }}
              className="w-full sm:w-1/3 !bg-red-950/80 hover:!bg-red-900 border-red-700 text-red-200"
            >
              SAIR DA CONTA
            </PixelButton>
            <PixelButton variant="primary" size="md" onClick={handleClose} className="w-full sm:w-2/3">
              FECHAR PERFIL
            </PixelButton>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
