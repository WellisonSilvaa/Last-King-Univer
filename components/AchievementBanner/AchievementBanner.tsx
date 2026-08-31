'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { audioManager } from '@/lib/audio';

export const AchievementBanner: React.FC = () => {
  const { latestUnlockedAchievement, clearLatestAchievement } = useGameStore();

  useEffect(() => {
    if (latestUnlockedAchievement) {
      audioManager.playConfirm();
      const timer = setTimeout(() => {
        clearLatestAchievement();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [latestUnlockedAchievement, clearLatestAchievement]);

  return (
    <AnimatePresence>
      {latestUnlockedAchievement && (
        <motion.div
          initial={{ y: -80, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -80, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto"
        >
          <div className="bg-[#1E1E24] border-4 border-[#F0D882] p-3 rounded shadow-[4px_4px_0px_#000] flex items-center gap-3 min-w-[280px] max-w-sm">
            <div className="w-10 h-10 bg-[#C9A84C] border-2 border-[#F0D882] flex items-center justify-center text-xl shadow-[2px_2px_0px_#000]">
              {latestUnlockedAchievement.icon}
            </div>

            <div className="flex-1 text-left font-pixel">
              <span className="text-[7px] text-[#F0D882] uppercase tracking-wider block font-bold">
                🏆 CONQUISTA DESBLOQUEADA!
              </span>
              <h4 className="text-[10px] text-white font-bold leading-snug">
                {latestUnlockedAchievement.title}
              </h4>
              <p className="text-[7.5px] text-gray-300">
                {latestUnlockedAchievement.description}
              </p>
            </div>

            <button
              onClick={clearLatestAchievement}
              className="text-gray-400 hover:text-white font-pixel text-xs px-1"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
