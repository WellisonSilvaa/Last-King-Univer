import { supabase, isSupabaseConfigured } from './client';
import { DatabaseAppointment } from '@/types/database';

export async function signUpWithEmail(params: {
  email: string;
  password: string;
  name: string;
  phone?: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase não configurado. Verifique as variáveis de ambiente.' };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: params.email,
      password: params.password,
      options: {
        data: {
          name: params.name,
          phone: params.phone,
        },
      },
    });

    if (error) {
      console.error('Erro detalhado do Supabase Auth:', error);
      return { success: false, error: `${error.message} (Status: ${error.status || '500'})` };
    }

    if (data.user) {
      // Sincronizar o perfil na tabela public.user_profiles
      const profileResult = await upsertUserProfile({
        id: data.user.id,
        name: params.name,
        email: params.email,
        phone: params.phone,
        xp: 0,
        avatar_id: 'warrior',
      });

      if (!profileResult.success) {
        console.error('Erro ao salvar no user_profiles:', profileResult.error);
      }
    }

    return { success: true, data: data.user };
  } catch (err: any) {
    console.error('Exceção ao cadastrar:', err);
    return { success: false, error: err?.message || JSON.stringify(err) };
  }
}

export async function signInWithEmail(params: {
  email: string;
  password: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase não configurado' };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: params.email,
      password: params.password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data.user };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Erro ao realizar login' };
  }
}

export async function signOutUser(): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { success: true };
  try {
    const { error } = await supabase.auth.signOut();
    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Erro ao encerrar sessão' };
  }
}

export async function getCurrentAuthUser() {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data } = await supabase.auth.getUser();
    return data.user || null;
  } catch {
    return null;
  }
}

export async function upsertUserProfile(profile: {
  id?: string;
  name: string;
  phone?: string;
  email?: string;
  xp: number;
  avatar_id: string;
}): Promise<{ success: boolean; data?: any; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { success: false, error: 'Supabase não configurado' };
  }

  try {
    const payload: any = {
      name: profile.name,
      xp: profile.xp,
      avatar_id: profile.avatar_id,
    };

    if (profile.email) payload.email = profile.email;
    if (profile.phone) payload.phone = profile.phone;

    const isValidUuid = profile.id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(profile.id);
    if (isValidUuid) {
      payload.id = profile.id;
    }

    const { data, error } = await supabase
      .from('user_profiles')
      .upsert([payload])
      .select();

    if (error) {
      console.error('Erro ao sincronizar perfil no Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, data: data?.[0] };
  } catch (err: any) {
    console.error('Erro de conexão ao salvar perfil:', err);
    return { success: false, error: err?.message || 'Erro de conexão' };
  }
}

// Busca perfil existente pelo telefone (compatibilidade)
export async function findProfileByPhone(phone: string) {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('phone', phone)
      .single();

    if (error) return null;
    return data;
  } catch (err) {
    return null;
  }
}

export async function fetchUserProfile(id: string) {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', id)
      .single();

    if (error) return null;
    return data;
  } catch (err) {
    return null;
  }
}

export async function saveAppointment(appointment: DatabaseAppointment): Promise<{ success: boolean; data?: any; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    console.warn('Supabase não está configurado.');
    return { success: false, error: 'Supabase não está configurado' };
  }

  const baseAppointment: DatabaseAppointment = {
    ...appointment,
    created_at: appointment.created_at || new Date().toISOString(),
    status: appointment.status || 'confirmed',
  };

  try {
    const payload: any = { ...baseAppointment };
    const isValidUuid = (val?: string) => Boolean(val && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val));

    if (!isValidUuid(payload.id)) delete payload.id;
    if (!isValidUuid(payload.client_id)) delete payload.client_id;
    if (!isValidUuid(payload.service_id)) delete payload.service_id;
    if (!isValidUuid(payload.barber_id)) delete payload.barber_id;

    const { data, error } = await supabase
      .from('appointments')
      .insert([payload])
      .select();

    if (error) {
      console.error('Erro ao salvar no Supabase:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, data: data?.[0] };
  } catch (err: any) {
    console.error('Falha na comunicação com Supabase:', err);
    return { success: false, error: err?.message || 'Erro de conexão' };
  }
}

export async function fetchServicesFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data, error } = await supabase.from('services').select('*').eq('active', true);
    if (error) {
      console.error('Erro ao buscar serviços no Supabase:', error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.error('Erro ao buscar serviços:', err);
    return [];
  }
}

export async function fetchBarbersFromSupabase() {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data, error } = await supabase.from('barbers').select('*').eq('active', true);
    if (error) {
      console.error('Erro ao buscar barbeiros no Supabase:', error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.error('Erro ao buscar barbeiros:', err);
    return [];
  }
}

export async function fetchAppointmentsByDate(dateStr: string): Promise<DatabaseAppointment[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .eq('appointment_date', dateStr)
      .order('appointment_time', { ascending: true });

    if (error) {
      console.error('Erro ao buscar agendamentos no Supabase:', error.message);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Erro ao buscar agendamentos:', err);
    return [];
  }
}

export async function updateAppointmentStatus(
  id: string,
  status: 'confirmed' | 'completed' | 'cancelled'
): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) {
    return false;
  }

  try {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Erro ao atualizar no Supabase:', error.message);
      return false;
    }

    return true;
  } catch (err) {
    console.error('Erro ao atualizar agendamento:', err);
    return false;
  }
}


