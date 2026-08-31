import { create } from 'zustand';
import { Scene, Service, Barber, Achievement, PlayerAvatar } from '@/types';
import { DEFAULT_AVATARS, INITIAL_ACHIEVEMENTS } from '@/lib/constants';
import { upsertUserProfile, fetchUserProfile } from '@/lib/supabase/api';

export interface LevelInfo {
  level: number;
  title: string;
  icon: string;
  minXP: number;
  maxXP: number;
  progressPercent: number;
}

export function calculateLevelInfo(xp: number): LevelInfo {
  if (xp < 100) {
    return { level: 1, title: 'Recruta Imperial', icon: '🗡️', minXP: 0, maxXP: 100, progressPercent: Math.min(100, Math.floor((xp / 100) * 100)) };
  } else if (xp < 250) {
    return { level: 2, title: 'Freguês Frequente', icon: '💈', minXP: 100, maxXP: 250, progressPercent: Math.min(100, Math.floor(((xp - 100) / 150) * 100)) };
  } else if (xp < 500) {
    return { level: 3, title: 'Lorde da Navalha', icon: '🪒', minXP: 250, maxXP: 500, progressPercent: Math.min(100, Math.floor(((xp - 250) / 250) * 100)) };
  } else {
    return { level: 4, title: 'Rei do Degradê', icon: '👑', minXP: 500, maxXP: 1000, progressPercent: Math.min(100, Math.floor(((xp - 500) / 500) * 100)) };
  }
}

interface GameState {
  userId: string | null;
  clientPhone: string | null;
  isProfileCreated: boolean;
  currentScene: Scene;
  isSoundOn: boolean;
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string | null;
  selectedTime: string | null;
  xp: number;
  playerName: string;
  selectedAvatar: PlayerAvatar;
  achievements: Achievement[];
  latestUnlockedAchievement: Achievement | null;
  isProfileOpen: boolean;

  // Actions
  setUserId: (id: string) => void;
  setClientPhone: (phone: string) => void;
  setProfileCreated: (value: boolean) => void;
  setScene: (scene: Scene) => void;
  toggleSound: () => void;
  setSound: (on: boolean) => void;
  setService: (service: Service | null) => void;
  setBarber: (barber: Barber | null) => void;
  setSchedule: (date: string, time: string) => void;
  addXP: (amount: number) => void;
  setPlayerName: (name: string) => void;
  setAvatar: (avatar: PlayerAvatar) => void;
  unlockAchievement: (id: string) => void;
  clearLatestAchievement: () => void;
  setProfileOpen: (open: boolean) => void;
  resetBooking: () => void;
  syncProfileToSupabase: () => void;
  loadProfileFromStorage: () => Promise<boolean>;
}

export const useGameStore = create<GameState>((set, get) => ({
  userId: null,
  clientPhone: null,
  isProfileCreated: false,
  currentScene: 'STREET',
  isSoundOn: false,
  selectedService: null,
  selectedBarber: null,
  selectedDate: null,
  selectedTime: null,
  xp: 0,
  playerName: 'Cliente RPG',
  selectedAvatar: DEFAULT_AVATARS[0],
  achievements: INITIAL_ACHIEVEMENTS,
  latestUnlockedAchievement: null,
  isProfileOpen: false,

  setUserId: (id) => set({ userId: id }),

  setClientPhone: (phone) => set({ clientPhone: phone }),

  setProfileCreated: (value) => set({ isProfileCreated: value }),

  setScene: (scene) => set({ currentScene: scene }),

  toggleSound: () => set((state) => ({ isSoundOn: !state.isSoundOn })),

  setSound: (on) => set({ isSoundOn: on }),

  setService: (service) => set({ selectedService: service }),

  setBarber: (barber) => set({ selectedBarber: barber }),

  setSchedule: (date, time) => set({ selectedDate: date, selectedTime: time }),

  // Carrega perfil do localStorage ao iniciar o app
  loadProfileFromStorage: async () => {
    if (typeof window === 'undefined') return false;

    const storedId = window.localStorage.getItem('lk_client_id');
    if (!storedId) return false;

    const profile = await fetchUserProfile(storedId);
    if (!profile) return false;

    // Restaura estado completo do perfil
    const avatar = DEFAULT_AVATARS.find((a) => a.id === profile.avatar_id) || DEFAULT_AVATARS[0];
    set({
      userId: profile.id,
      playerName: profile.name,
      clientPhone: profile.phone || null,
      xp: profile.xp || 0,
      selectedAvatar: avatar,
      isProfileCreated: true,
    });
    return true;
  },

  syncProfileToSupabase: async () => {
    const { userId, playerName, clientPhone, xp, selectedAvatar } = get();
    const res = await upsertUserProfile({
      id: userId || undefined,
      name: playerName,
      phone: clientPhone || undefined,
      xp,
      avatar_id: selectedAvatar.id,
    });
    if (res.success && res.data?.id) {
      if (!userId) {
        set({ userId: res.data.id });
        // Persiste o ID no localStorage para reconhecer o cliente depois
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('lk_client_id', res.data.id);
        }
      }
    }
  },

  addXP: (amount) => {
    const newXP = get().xp + amount;
    set({ xp: newXP });
    get().syncProfileToSupabase();
    if (newXP >= 100) get().unlockAchievement('reach_100_xp');
    const levelInfo = calculateLevelInfo(newXP);
    if (levelInfo.level >= 3) get().unlockAchievement('reach_level_3');
  },

  setPlayerName: (name) => {
    set({ playerName: name });
    get().syncProfileToSupabase();
  },

  setAvatar: (avatar) => {
    set({ selectedAvatar: avatar });
    get().syncProfileToSupabase();
  },

  unlockAchievement: (id) => {
    const list = get().achievements;
    const target = list.find((a) => a.id === id);
    if (target && !target.isUnlocked) {
      const updatedAchievement = { ...target, isUnlocked: true, unlockedAt: new Date().toLocaleDateString('pt-BR') };
      const newList = list.map((a) => (a.id === id ? updatedAchievement : a));
      set({ achievements: newList, latestUnlockedAchievement: updatedAchievement });
    }
  },

  clearLatestAchievement: () => set({ latestUnlockedAchievement: null }),

  setProfileOpen: (open) => set({ isProfileOpen: open }),

  resetBooking: () =>
    set({
      selectedService: null,
      selectedBarber: null,
      selectedDate: null,
      selectedTime: null,
      currentScene: 'STREET',
    }),
}));
