import { create } from 'zustand';
import { Scene, Service, Barber } from '@/types';

interface GameState {
  currentScene: Scene;
  isSoundOn: boolean;
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string | null;
  selectedTime: string | null;
  xp: number;
  
  // Actions
  setScene: (scene: Scene) => void;
  toggleSound: () => void;
  setSound: (on: boolean) => void;
  setService: (service: Service | null) => void;
  setBarber: (barber: Barber | null) => void;
  setSchedule: (date: string, time: string) => void;
  addXP: (amount: number) => void;
  resetBooking: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentScene: 'STREET',
  isSoundOn: false,
  selectedService: null,
  selectedBarber: null,
  selectedDate: null,
  selectedTime: null,
  xp: 0,

  setScene: (scene) => set({ currentScene: scene }),
  
  toggleSound: () => set((state) => ({ isSoundOn: !state.isSoundOn })),
  
  setSound: (on) => set({ isSoundOn: on }),
  
  setService: (service) => set({ selectedService: service }),
  
  setBarber: (barber) => set({ selectedBarber: barber }),
  
  setSchedule: (date, time) => set({ selectedDate: date, selectedTime: time }),
  
  addXP: (amount) => set((state) => ({ xp: state.xp + amount })),
  
  resetBooking: () => set({
    selectedService: null,
    selectedBarber: null,
    selectedDate: null,
    selectedTime: null,
    currentScene: 'STREET'
  }),
}));
