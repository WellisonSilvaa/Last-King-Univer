export type Scene = 
  | 'STREET' 
  | 'DOOR' 
  | 'INTERIOR' 
  | 'SERVICE' 
  | 'BARBER' 
  | 'CALENDAR' 
  | 'CONFIRMATION';

export interface Service {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
  icon?: string;
  xpReward: number;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  avatar: string;
  bio?: string;
}

export interface Appointment {
  service: Service | null;
  barber: Barber | null;
  date: string | null;
  time: string | null;
  status: 'PENDING' | 'CONFIRMED';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}

export interface PlayerAvatar {
  id: string;
  name: string;
  icon: string;
  unlockedLevel: number;
}

