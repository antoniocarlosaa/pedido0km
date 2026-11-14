-- ============================================================================
-- SCHEMA SUPABASE / POSTGRESQL - CATÁLOGO DE MOTOS 0 KM B2B PARA LOJISTAS
-- ============================================================================

-- Extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. TABELA DE MOTOCICLETAS (0 KM)
CREATE TABLE IF NOT EXISTS public.motocicletas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
    photos TEXT[] DEFAULT ARRAY[]::TEXT[], -- Array de até 6 fotos (URLs no Supabase Storage)
    specs JSONB DEFAULT '{}'::JSONB,        -- { motor, potencia, transmissao, partida, tanque, freios, peso, combustivel }
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. TABELA DE PEDIDOS DE COMPRA B2B
CREATE TABLE IF NOT EXISTS public.pedidos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_pedido VARCHAR(20) UNIQUE NOT NULL, -- Ex: 'PED-54812'
    status VARCHAR(50) NOT NULL DEFAULT 'Recebido', 
    -- Status possíveis: 'Recebido', 'Em análise', 'Aprovado', 'Separando pedido', 'Faturado', 'Enviado', 'Cancelado'
    
    -- Dados cadastrais do Lojista
    loja_nome VARCHAR(200) NOT NULL,
    responsavel_nome VARCHAR(150) NOT NULL,
    cnpj VARCHAR(20) NOT NULL,
    telefone_whatsapp VARCHAR(30) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    uf VARCHAR(2) NOT NULL,
    observacoes TEXT,

    total_unidades INTEGER NOT NULL DEFAULT 0,
    total_valor NUMERIC(14, 2) NOT NULL DEFAULT 0.00,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. TABELA DE ITENS DO PEDIDO
CREATE TABLE IF NOT EXISTS public.itens_pedido (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pedido_id UUID NOT NULL REFERENCES public.pedidos(id) ON DELETE CASCADE,
    motocicleta_id UUID REFERENCES public.motocicletas(id) ON DELETE SET NULL,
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
CREATE INDEX IF NOT EXISTS idx_itens_pedido_id ON public.itens_pedido(pedido_id);

-- Configuração de Storage do Supabase (Bucket de Imagens de Motos)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('motos-imagens', 'motos-imagens', true)
ON CONFLICT (id) DO NOTHING;

-- Políticas de Armazenamento Público para visualização
CREATE POLICY "Visualização pública de imagens"
ON storage.objects FOR SELECT
USING (bucket_id = 'motos-imagens');

CREATE POLICY "Upload autenticado de fotos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'motos-imagens');

-- Row Level Security (RLS)
ALTER TABLE public.motocicletas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pedidos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itens_pedido ENABLE ROW LEVEL SECURITY;

-- Políticas de Leitura Pública do Catálogo
CREATE POLICY "Catálogo público para consulta"
ON public.motocicletas FOR SELECT
USING (true);

-- Lojistas podem criar pedidos (sem login inicial)
CREATE POLICY "Lojistas podem enviar pedidos"
ON public.pedidos FOR INSERT
WITH CHECK (true);

CREATE POLICY "Inserção de itens do pedido"
ON public.itens_pedido FOR INSERT
WITH CHECK (true);

-- Apenas administradores autenticados podem editar motos e alterar status de pedidos
CREATE POLICY "Admin gerencia motocicletas"
ON public.motocicletas FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Admin gerencia pedidos"
ON public.pedidos FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);
