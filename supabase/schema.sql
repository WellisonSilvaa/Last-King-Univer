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

-- Políticas de acesso público para leitura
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
('Pigmentação & Alinhamento', 30, 40.00, 'Realce de contornos para corte e barba');

INSERT INTO public.barbers (name, specialty, rating) VALUES
('Mestre Mael', 'Degradê & Navalha', 5.0),
('Vini "Lorde"', 'Barba & Toalha Quente', 4.9),
('Gui "Pixel"', 'Cortes Clássicos & Tesoura', 4.8);

-- 4. Tabela de Perfis de Gamificação (XP, Níveis, Identidade do Cliente)
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name       VARCHAR(100) NOT NULL DEFAULT 'Cliente RPG',
    phone      VARCHAR(20) UNIQUE,           -- Identificador único do cliente (sem login)
    xp         INT NOT NULL DEFAULT 0,
    avatar_id  VARCHAR(50) DEFAULT 'warrior',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Coluna client_id na tabela appointments (vínculo agendamento <-> cliente)
ALTER TABLE public.appointments
    ADD COLUMN IF NOT EXISTS client_id UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL;

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir leitura pública de perfis"     ON public.user_profiles FOR SELECT USING (true);
CREATE POLICY "Permitir criação pública de perfis"     ON public.user_profiles FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir atualização pública de perfis" ON public.user_profiles FOR UPDATE USING (true);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
