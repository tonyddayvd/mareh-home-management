-- MIGRATION V2: New Modules & Financial Support

-- 1. SERVICE TYPES (Para diferenciar Limpeza, Marido de Aluguel, etc.)
CREATE TYPE service_category AS ENUM ('cleaning', 'handyman', 'shopper', 'laundry', 'pet_walker');
CREATE TABLE public.services_catalog (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL, -- Ex: "Limpeza Padrão", "Eletricista", "Passeio 30min"
    category service_category NOT NULL,
    base_price DECIMAL(10, 2), -- Pode ser null se for sob orçamento
    allows_commission BOOLEAN DEFAULT FALSE, -- Regra: Só Limpeza gera comissão de indicação
    active BOOLEAN DEFAULT TRUE
);

-- Populating initial catalog
INSERT INTO public.services_catalog (name, category, base_price, allows_commission) VALUES
('Limpeza Residencial', 'cleaning', 0.00, TRUE), -- Preço dinâmico
('Marido de Aluguel (Orçamento)', 'handyman', NULL, FALSE),
('Personal Shopper', 'shopper', 20.00, FALSE), -- Taxa de serviço fixa exemplo
('Lavanderia (p/ Kg)', 'laundry', 15.00, FALSE),
('Passeio Pet (30min)', 'pet_walker', 35.00, FALSE);


-- 2. QUOTES (Orçamentos para Marido de Aluguel)
CREATE TYPE quote_status AS ENUM ('reviewing', 'approved_by_admin', 'approved_by_client', 'rejected');
CREATE TABLE public.quotes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    client_id UUID REFERENCES public.users(id) NOT NULL,
    description TEXT,
    video_url TEXT, -- Link do vídeo no Storage
    admin_estimate DECIMAL(10, 2), -- Valor que o Admin define
    admin_comments TEXT,
    status quote_status DEFAULT 'reviewing',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. WALLET & TRANSACTIONS UPDATE
-- Atualizando a tabela transactions existente ou criando log específico de Wallet
ALTER TYPE transaction_type ADD VALUE IF NOT EXISTS 'deposit'; -- Entrada de dinheiro real
ALTER TYPE transaction_type ADD VALUE IF NOT EXISTS 'consumption'; -- Gasto com serviço

CREATE TABLE public.wallet_ledger (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL, -- Positivo (Depósito) ou Negativo (Gasto)
    description TEXT NOT NULL, -- "Depósito PIX", "Compra Supermercado #123"
    transaction_id UUID REFERENCES public.transactions(id), -- Link opcional
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. SHOPPING LISTS (Personal Shopper)
CREATE TABLE public.shopping_lists (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    client_id UUID REFERENCES public.users(id) NOT NULL,
    items JSONB NOT NULL, -- [{ "item": "Arroz", "qty": 1, "brand": "Tio João", "allow_sub": true }]
    status TEXT DEFAULT 'pending', -- pending, purchased, delivered
    receipt_url TEXT, -- Foto da Nota Fiscal
    total_cost DECIMAL(10, 2), -- Valor final da nota
    service_fee DECIMAL(10, 2), -- Taxa do shopper
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. TECHNICIANS (Tabela auxiliar para prestadores terceirizados)
CREATE TABLE public.technicians (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    specialty TEXT, -- Eletricista, Encanador
    phone TEXT,
    is_active BOOLEAN DEFAULT TRUE
);
