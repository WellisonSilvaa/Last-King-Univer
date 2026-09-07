export interface DatabaseUserProfile {
  id?: string;
  name: string;
  phone?: string;
  xp?: number;
  avatar_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface DatabaseService {
  id: string;
  name: string;
  duration_minutes: number;
  price: number;
  description?: string;
  active: boolean;
}

export interface DatabaseBarber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  avatar_url?: string;
  active: boolean;
}

export interface DatabaseAppointment {
  id?: string;
  client_id?: string;
  client_name: string;
  client_phone?: string;
  service_id?: string;
  barber_id?: string;
  service_name: string;
  barber_name: string;
  appointment_date: string;
  appointment_time: string;
  price: number;
  status?: 'confirmed' | 'completed' | 'cancelled';
  created_at?: string;
}

export interface DatabaseBusinessHours {
  id?: string;
  day_of_week: number;
  is_open: boolean;
  open_time: string;
  close_time: string;
  slot_interval_minutes: number;
}

export interface DatabaseSpecialDay {
  id?: string;
  date: string;
  is_closed: boolean;
  open_time?: string;
  close_time?: string;
  reason?: string;
}

