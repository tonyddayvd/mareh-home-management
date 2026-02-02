-- MAREH Home Management - Database Schema
-- Baseado em Supabase (PostgreSQL)

-- Habilitar extensão para UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ROLES e PERMISSÕES (ENUMS)
CREATE TYPE user_role AS ENUM ('admin', 'client', 'staff_fixed', 'staff_freelance', 'partner');
CREATE TYPE appointment_status AS ENUM ('pending_payment', 'confirmed', 'in_progress', 'completed', 'canceled');
CREATE TYPE transaction_type AS ENUM ('down_payment_20', 'final_payment_80', 'refund', 'penalty');
CREATE TYPE transaction_status AS ENUM ('paid', 'pending', 'failed');

-- 1. USERS (Estende auth.users do Supabase)
-- Tabela pública para dados do usuário. O auth.users gerencia o login.
CREATE TABLE public.users (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    role user_role DEFAULT 'client',
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    credits_wallet DECIMAL(10, 2) DEFAULT 0.00 -- Saldo em carteira para reembolsos/créditos
);

-- RLS (Row Level Security) - Segurança
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Políticas de acesso (Exemplos básicos)
-- Admin vê tudo. Usuário vê apenas o próprio perfil.
CREATE POLICY "Users can view their own profile" ON public.users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.users FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

-- 2. PROPERTIES (Imóveis)
CREATE TABLE public.properties (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    owner_id UUID REFERENCES public.users(id) NOT NULL,
    address JSONB NOT NULL, -- { "street": "...", "number": "...", "neighborhood": "...", "city": "..." }
    details JSONB NOT NULL, -- { "bedrooms": 2, "bathrooms": 1, "kitchen": 1, "size_sqm": 80 }
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own properties" ON public.properties FOR ALL USING (auth.uid() = owner_id);

-- 3. APPOINTMENTS (Agendamentos)
CREATE TABLE public.appointments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    client_id UUID REFERENCES public.users(id) NOT NULL,
    property_id UUID REFERENCES public.properties(id) NOT NULL,
    staff_id UUID REFERENCES public.users(id), -- Pode ser null até um staff aceitar ou ser alocado
    status appointment_status DEFAULT 'pending_payment',
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    service_details JSONB NOT NULL, -- { "selected_rooms": ["bedroom_1", "kitchen"], "extras": [] }
    supplies_requested BOOLEAN DEFAULT FALSE, -- Se precisa levar kit de limpeza
    final_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- 4. TRANSACTIONS (Financeiro)
CREATE TABLE public.transactions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    appointment_id UUID REFERENCES public.appointments(id),
    client_id UUID REFERENCES public.users(id) NOT NULL,
    type transaction_type NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    status transaction_status DEFAULT 'pending',
    partner_coupon TEXT, -- Cupom utilizado
    partner_commission DECIMAL(10, 2) DEFAULT 0.00, -- Valor calculado para o parceiro
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;

-- 5. REVIEWS (Avaliações)
CREATE TABLE public.reviews (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    appointment_id UUID REFERENCES public.appointments(id) NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    photos_before TEXT[], -- Array de URLs das fotos
    photos_after TEXT[], -- Array de URLs das fotos (Obrigatório por regra de negócio, mas validado no app)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- TRIGGER: Atualizar Wallet em caso de cancelamento com reembolso
-- (Lógica simplificada apenas para ilustrar, idealmente seria em uma Function mais robusta)
-- ...
