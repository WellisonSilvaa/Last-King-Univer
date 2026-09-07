-- Schema SQL para o Supabase - Last Kings Barbearia

-- 1. Tabela de Serviços
CREATE TABLE IF NOT EXISTS public.services (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    duration_minutes INT NOT NULL DEFAULT 30,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabela de Barbeiros
CREATE TABLE IF NOT EXISTS public.barbers (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialty VARCHAR(100),
    rating DECIMAL(2,1) DEFAULT 5.0,
    avatar_url TEXT,
    active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Tabela de Agendamentos
CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    client_name VARCHAR(100) NOT NULL DEFAULT 'Cliente RPG',
    client_phone VARCHAR(20),
    service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
    barber_id UUID REFERENCES public.barbers(id) ON DELETE SET NULL,
    service_name VARCHAR(100) NOT NULL,
    barber_name VARCHAR(100) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time VARCHAR(10) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'confirmed', -- confirmed, completed, cancelled
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.barbers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso público para leitura (com remoção prévia para re-execução segura)
DROP POLICY IF EXISTS "Permitir leitura pública de serviços ativos" ON public.services;
DROP POLICY IF EXISTS "Permitir leitura pública de barbeiros ativos" ON public.barbers;
DROP POLICY IF EXISTS "Permitir criação pública de agendamentos" ON public.appointments;
DROP POLICY IF EXISTS "Permitir leitura pública de agendamentos" ON public.appointments;
DROP POLICY IF EXISTS "Permitir atualização de agendamentos" ON public.appointments;

CREATE POLICY "Permitir leitura pública de serviços ativos" ON public.services FOR SELECT USING (active = true);
CREATE POLICY "Permitir leitura pública de barbeiros ativos" ON public.barbers FOR SELECT USING (active = true);
CREATE POLICY "Permitir criação pública de agendamentos" ON public.appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir leitura pública de agendamentos" ON public.appointments FOR SELECT USING (true);
CREATE POLICY "Permitir atualização de agendamentos" ON public.appointments FOR UPDATE USING (true);

-- Inserção de dados iniciais (Seeds)
INSERT INTO public.services (name, duration_minutes, price, description) VALUES
('Corte Degradê / Navalhado', 45, 50.00, 'Corte moderno com acabamento perfeito na navalha'),
('Barba Completa & Toalha Quente', 30, 35.00, 'Modelagem de barba com alinhamento e hidratação'),
('Combo Imperial (Corte + Barba)', 60, 75.00, 'A experiência completa do Rei com desconto especial'),
('Pigmentação & Alinhamento', 30, 40.00, 'Realce de contornos para corte e barba')
ON CONFLICT DO NOTHING;

INSERT INTO public.barbers (name, specialty, rating) VALUES
('Mestre Mael', 'Degradê & Navalha', 5.0),
('Vini "Lorde"', 'Barba & Toalha Quente', 4.9),
('Gui "Pixel"', 'Cortes Clássicos & Tesoura', 4.8)
ON CONFLICT DO NOTHING;

-- 4. Tabela de Perfis de Gamificação (VINCULADA AO SUPABASE AUTH)
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email      VARCHAR(255),
    name       VARCHAR(100) NOT NULL DEFAULT 'Cliente RPG',
    phone      VARCHAR(20),
    xp         INT NOT NULL DEFAULT 0,
    avatar_id  VARCHAR(50) DEFAULT 'warrior',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Adicionar coluna client_id na tabela appointments se não existir
ALTER TABLE public.appointments
    ADD COLUMN IF NOT EXISTS client_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL;

-- Habilitar RLS em user_profiles
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

-- Remover políticas antigas se existirem e redefinir
DROP POLICY IF EXISTS "Permitir leitura de perfis" ON public.user_profiles;
DROP POLICY IF EXISTS "Permitir criação de perfis" ON public.user_profiles;
DROP POLICY IF EXISTS "Permitir atualização do próprio perfil" ON public.user_profiles;
DROP POLICY IF EXISTS "Permitir leitura pública de perfis" ON public.user_profiles;
DROP POLICY IF EXISTS "Permitir criação pública de perfis" ON public.user_profiles;
DROP POLICY IF EXISTS "Permitir atualização pública de perfis" ON public.user_profiles;

CREATE POLICY "Permitir leitura de perfis" ON public.user_profiles FOR SELECT USING (true);
CREATE POLICY "Permitir criação de perfis" ON public.user_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização do próprio perfil" ON public.user_profiles FOR UPDATE USING (auth.uid() = id);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER trg_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Trigger para criar perfil automaticamente na tabela user_profiles ao registrar no Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, name, phone, xp, avatar_id)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', 'Cliente RPG'),
    NEW.raw_user_meta_data->>'phone',
    0,
    'warrior'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    name = COALESCE(EXCLUDED.name, user_profiles.name),
    phone = COALESCE(EXCLUDED.phone, user_profiles.phone);
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  -- Garante que falhas secundárias no perfil nunca cancelem o cadastro do Auth no Supabase (evita Erro 500)
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 5. Tabela de Horários de Funcionamento
CREATE TABLE IF NOT EXISTS public.business_hours (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
    is_open BOOLEAN DEFAULT true,
    open_time VARCHAR(5) NOT NULL DEFAULT '09:00',
    close_time VARCHAR(5) NOT NULL DEFAULT '18:00',
    slot_interval_minutes INT NOT NULL DEFAULT 30,
    UNIQUE(day_of_week)
);

-- 6. Tabela de Dias Especiais (exceções)
CREATE TABLE IF NOT EXISTS public.special_days (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    is_closed BOOLEAN DEFAULT false,
    open_time VARCHAR(5),
    close_time VARCHAR(5),
    reason VARCHAR(200)
);

ALTER TABLE public.business_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.special_days ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Leitura pública de horários" ON public.business_hours;
CREATE POLICY "Leitura pública de horários" ON public.business_hours FOR SELECT USING (true);
DROP POLICY IF EXISTS "Gestão de horários" ON public.business_hours;
CREATE POLICY "Gestão de horários" ON public.business_hours FOR ALL USING (true);

DROP POLICY IF EXISTS "Leitura pública de dias especiais" ON public.special_days;
CREATE POLICY "Leitura pública de dias especiais" ON public.special_days FOR SELECT USING (true);
DROP POLICY IF EXISTS "Gestão de dias especiais" ON public.special_days;
CREATE POLICY "Gestão de dias especiais" ON public.special_days FOR ALL USING (true);

-- Dados iniciais de horários (Segunda a Sábado aberto, Domingo fechado)
INSERT INTO public.business_hours (day_of_week, is_open, open_time, close_time, slot_interval_minutes) VALUES
(0, false, '09:00', '18:00', 30),
(1, true, '09:00', '18:00', 30),
(2, true, '09:00', '18:00', 30),
(3, true, '09:00', '18:00', 30),
(4, true, '09:00', '18:00', 30),
(5, true, '09:00', '18:00', 30),
(6, true, '09:00', '14:00', 30)
ON CONFLICT (day_of_week) DO NOTHING;

-- 7. Tabela de Administradores (Controle de Acesso)
CREATE TABLE IF NOT EXISTS public.admins (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Admins podem ler admins" ON public.admins;
CREATE POLICY "Admins podem ler admins" ON public.admins FOR SELECT USING (auth.uid() = id);

-- Atualizar RLS de Serviços para permitir edição apenas por admins
DROP POLICY IF EXISTS "Gestão de serviços por admins" ON public.services;
CREATE POLICY "Gestão de serviços por admins" ON public.services FOR ALL USING (EXISTS (SELECT 1 FROM public.admins WHERE id = auth.uid()));

-- Atualizar RLS de Barbeiros para permitir edição apenas por admins
DROP POLICY IF EXISTS "Gestão de barbeiros por admins" ON public.barbers;
CREATE POLICY "Gestão de barbeiros por admins" ON public.barbers FOR ALL USING (EXISTS (SELECT 1 FROM public.admins WHERE id = auth.uid()));

-- Substituir as políticas abertas de gestão pelas políticas de admins (Horários e Dias Especiais)
DROP POLICY IF EXISTS "Gestão de horários" ON public.business_hours;
CREATE POLICY "Gestão de horários" ON public.business_hours FOR ALL USING (EXISTS (SELECT 1 FROM public.admins WHERE id = auth.uid()));

DROP POLICY IF EXISTS "Gestão de dias especiais" ON public.special_days;
CREATE POLICY "Gestão de dias especiais" ON public.special_days FOR ALL USING (EXISTS (SELECT 1 FROM public.admins WHERE id = auth.uid()));

-- Atualizar políticas de agendamentos para permitir admins deletarem e editarem
DROP POLICY IF EXISTS "Gestão de agendamentos por admins" ON public.appointments;
CREATE POLICY "Gestão de agendamentos por admins" ON public.appointments FOR ALL USING (EXISTS (SELECT 1 FROM public.admins WHERE id = auth.uid()));
