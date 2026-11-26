-- ============================================================================
-- SCHEMA SUPABASE / POSTGRESQL - CATÁLOGO DE MOTOS 0 KM B2B PARA LOJISTAS
-- ============================================================================

-- Extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TABELA DE MOTOCICLETAS (0 KM)
CREATE TABLE IF NOT EXISTS public.motocicletas (
    id VARCHAR(100) PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    marca VARCHAR(100) NOT NULL DEFAULT 'Honda',
    categoria VARCHAR(50) DEFAULT '0KM',
    ano VARCHAR(20) NOT NULL DEFAULT '2025/2025',
    cilindrada VARCHAR(50) NOT NULL,
    preco_para_faturar NUMERIC(12, 2) NOT NULL DEFAULT 0.00, -- Custo base / fábrica
    preco_faturado NUMERIC(12, 2) NOT NULL DEFAULT 0.00,      -- Preço atacado lojista
    disponibilidade VARCHAR(50) NOT NULL DEFAULT 'Pronta Entrega', -- 'Pronta Entrega', 'Poucas Unidades', 'Sob Encomenda', 'Esgotado'
    destaque BOOLEAN NOT NULL DEFAULT false,
    cores TEXT[] DEFAULT ARRAY['Padrão']::TEXT[],
    photos TEXT[] DEFAULT ARRAY[]::TEXT[], -- Array de até 6 fotos (URLs ou base64)
    specs JSONB DEFAULT '{}'::JSONB,        -- { motor, potencia, transmissao, partida, tanque, freios, peso, combustivel }
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TABELA DE PEDIDOS DE COMPRA B2B
CREATE TABLE IF NOT EXISTS public.pedidos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_pedido VARCHAR(20) UNIQUE NOT NULL, -- Ex: 'PED-54812'
    status VARCHAR(50) NOT NULL DEFAULT 'Recebido', 
    -- Status: 'Recebido', 'Em análise', 'Aprovado', 'Separando pedido', 'Faturado', 'Enviado', 'Cancelado'
    
    -- Dados cadastrais do Lojista
    loja_nome VARCHAR(200) NOT NULL,
    responsavel_nome VARCHAR(150) DEFAULT '',
    cnpj VARCHAR(20) DEFAULT '',
    telefone_whatsapp VARCHAR(30) DEFAULT '',
    cidade VARCHAR(100) DEFAULT '',
    uf VARCHAR(2) DEFAULT '',
    observacoes TEXT,

    -- Data do pedido e Forma de Pagamento
    data_pedido DATE DEFAULT CURRENT_DATE,
    pagamento_momento VARCHAR(40) NOT NULL DEFAULT 'Na entrega',          -- 'Adiantado' | 'Na entrega'
    pagamento_faturamento VARCHAR(40) NOT NULL DEFAULT 'Pra faturar',   -- 'Pra faturar' | 'Depois de faturado'
    pagamento_status VARCHAR(40) NOT NULL DEFAULT 'Pendente',           -- 'Finalizado' | 'Pendente'

    -- Controle de Entregas (Chassi, Placa, Loja de Compra, Datas e Status do Dia)
    entrega_status VARCHAR(40) NOT NULL DEFAULT 'Aguardando entrega',   -- 'Aguardando entrega' | 'Entregue' | 'Comprou mais no dia'
    loja_origem VARCHAR(200) DEFAULT '',
    data_recebimento DATE,
    data_entrega_prevista DATE,
    data_entregue DATE,
    chassi_ultimos5 VARCHAR(120) DEFAULT '',
    placa_moto VARCHAR(120) DEFAULT '',
    unidades_entregas JSONB DEFAULT '[]'::JSONB,
    itens_extras_dia JSONB DEFAULT '[]'::JSONB,
    entrega_observacoes TEXT DEFAULT '',

    total_unidades INTEGER NOT NULL DEFAULT 0,
    total_valor NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TABELA DE ITENS DO PEDIDO
CREATE TABLE IF NOT EXISTS public.itens_pedido (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pedido_id UUID NOT NULL REFERENCES public.pedidos(id) ON DELETE CASCADE,
    motocicleta_id VARCHAR(100) REFERENCES public.motocicletas(id) ON DELETE SET NULL,
    nome_modelo VARCHAR(150) NOT NULL,
    cor_escolhida VARCHAR(50) NOT NULL,
    ano_modelo VARCHAR(20),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    preco_unitario NUMERIC(12, 2) NOT NULL,
    preco_para_faturar_unitario NUMERIC(12, 2),
    subtotal NUMERIC(14, 2) NOT NULL,
    foto_referencia TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Índices de consulta rápida
CREATE INDEX IF NOT EXISTS idx_motocicletas_categoria ON public.motocicletas(categoria);
CREATE INDEX IF NOT EXISTS idx_motocicletas_disponibilidade ON public.motocicletas(disponibilidade);
CREATE INDEX IF NOT EXISTS idx_pedidos_status ON public.pedidos(status);
CREATE INDEX IF NOT EXISTS idx_pedidos_codigo ON public.pedidos(codigo_pedido);
CREATE INDEX IF NOT EXISTS idx_pedidos_data_pedido ON public.pedidos(data_pedido);
CREATE INDEX IF NOT EXISTS idx_pedidos_entrega_status ON public.pedidos(entrega_status);
CREATE INDEX IF NOT EXISTS idx_pedidos_pagamento_status ON public.pedidos(pagamento_status);
CREATE INDEX IF NOT EXISTS idx_pedidos_loja_nome ON public.pedidos(loja_nome);
CREATE INDEX IF NOT EXISTS idx_itens_pedido_id ON public.itens_pedido(pedido_id);

-- Configuração de Storage do Supabase (Bucket de Imagens de Motos)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('motos-imagens', 'motos-imagens', true)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

-- Row Level Security (RLS)
ALTER TABLE public.motocicletas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itens_pedido ENABLE ROW LEVEL SECURITY;

-- Limpar políticas antigas se já existirem
DROP POLICY IF EXISTS "Catálogo público para consulta" ON public.motocicletas;
DROP POLICY IF EXISTS "Admin gerencia motocicletas" ON public.motocicletas;
DROP POLICY IF EXISTS "Permissao motocicletas" ON public.motocicletas;
DROP POLICY IF EXISTS "Lojistas podem enviar pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Admin gerencia pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Permissao pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Inserção de itens do pedido" ON public.itens_pedido;
DROP POLICY IF EXISTS "Permissao itens_pedido" ON public.itens_pedido;

-- Políticas de Acesso
CREATE POLICY "Permissao motocicletas"
ON public.motocicletas FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Permissao pedidos"
ON public.pedidos FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Permissao itens_pedido"
ON public.itens_pedido FOR ALL
TO anon, authenticated
USING (true)
WITH CHECK (true);

-- Políticas de Storage
DROP POLICY IF EXISTS "Visualização pública de imagens" ON storage.objects;
DROP POLICY IF EXISTS "Upload autenticado de fotos" ON storage.objects;
DROP POLICY IF EXISTS "Upload fotos motos" ON storage.objects;
DROP POLICY IF EXISTS "Update fotos motos" ON storage.objects;

CREATE POLICY "Visualização pública de imagens"
ON storage.objects FOR SELECT
USING (bucket_id = 'motos-imagens');

CREATE POLICY "Upload fotos motos"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'motos-imagens');

CREATE POLICY "Update fotos motos"
ON storage.objects FOR UPDATE
TO anon, authenticated
USING (bucket_id = 'motos-imagens');
