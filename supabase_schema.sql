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
    disponibilidade VARCHAR(50) NOT NULL DEFAULT 'Pronta Entrega', -- 'Pronta Entrega', 'Disponível para pedidos', 'Sob Reserva', 'Poucas Unidades', 'Sob Encomenda', 'Esgotado', 'Indisponível'
    destaque BOOLEAN NOT NULL DEFAULT false,
    tag VARCHAR(40) NOT NULL DEFAULT '',
    cores TEXT[] DEFAULT ARRAY['Padrão']::TEXT[],
    disponibilidade_cores JSONB NOT NULL DEFAULT '{}'::JSONB, -- Status por cor: Disponível, Disponível para pedidos, Sob Reserva, Esgotado ou Indisponível
    photos TEXT[] DEFAULT ARRAY[]::TEXT[], -- Array de até 6 fotos (URLs ou base64)
    specs JSONB DEFAULT '{}'::JSONB,        -- { motor, potencia, transmissao, partida, tanque, freios, peso, combustivel }
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.motocicletas
    ADD COLUMN IF NOT EXISTS disponibilidade_cores JSONB NOT NULL DEFAULT '{}'::JSONB;

ALTER TABLE public.motocicletas
    ADD COLUMN IF NOT EXISTS tag VARCHAR(40) NOT NULL DEFAULT '';

-- 2. TABELA DE PEDIDOS DE COMPRA B2B
CREATE TABLE IF NOT EXISTS public.pedidos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_pedido VARCHAR(20) UNIQUE NOT NULL, -- Ex: 'PED-54812'
    tipo_cliente VARCHAR(20) NOT NULL DEFAULT 'lojista',
    tipo_registro VARCHAR(20) NOT NULL DEFAULT 'pedido', -- 'pedido' | 'venda_direta'
    status VARCHAR(50) NOT NULL DEFAULT 'Recebido', 
    -- Status: 'Recebido', 'Em análise', 'Aprovado', 'Sob Reserva', 'Disponível para pedidos', 'Separando pedido', 'Faturado', 'Em trânsito', 'Enviado', 'Cancelado'
    
    -- Dados cadastrais do Lojista
    loja_nome VARCHAR(200) NOT NULL,
    responsavel_nome VARCHAR(150) DEFAULT '',
    vendedor_nome VARCHAR(150) NOT NULL DEFAULT '',
    cnpj VARCHAR(20) DEFAULT '',
    endereco_loja TEXT DEFAULT '',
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

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS tipo_cliente VARCHAR(20) NOT NULL DEFAULT 'lojista';

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS tipo_registro VARCHAR(20) NOT NULL DEFAULT 'pedido';

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS endereco_loja TEXT DEFAULT '';

ALTER TABLE public.pedidos
ADD COLUMN IF NOT EXISTS vendedor_nome VARCHAR(150) NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS public.configuracoes_app (
    id VARCHAR(30) PRIMARY KEY,
    config JSONB NOT NULL DEFAULT '{}'::JSONB,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Libera registros que estavam sob reserva, mantendo os status disponíveis para novos cadastros.
UPDATE public.motocicletas
SET disponibilidade = 'Disponível para pedidos',
    updated_at = now()
WHERE disponibilidade = 'Sob Reserva';

UPDATE public.motocicletas AS moto
SET disponibilidade_cores = (
        SELECT jsonb_object_agg(
            color_entry.key,
            CASE
                WHEN color_entry.value = to_jsonb('Sob Reserva'::text)
                THEN to_jsonb('Disponível'::text)
                ELSE color_entry.value
            END
        )
        FROM jsonb_each(COALESCE(moto.disponibilidade_cores, '{}'::jsonb)) AS color_entry(key, value)
    ),
    updated_at = now()
WHERE EXISTS (
    SELECT 1
    FROM jsonb_each(COALESCE(moto.disponibilidade_cores, '{}'::jsonb)) AS color_entry(key, value)
    WHERE color_entry.value = to_jsonb('Sob Reserva'::text)
);

UPDATE public.pedidos
SET status = 'Disponível para pedidos',
    updated_at = now()
WHERE status = 'Sob Reserva';

-- Dados públicos de recebimento via PIX; alterações somente pela API administrativa.
CREATE TABLE IF NOT EXISTS public.checkout_pix (
    id SMALLINT PRIMARY KEY CHECK (id = 1),
    pix_key TEXT NOT NULL DEFAULT '',
    pix_bank TEXT NOT NULL DEFAULT '',
    pix_beneficiary TEXT NOT NULL DEFAULT '',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.checkout_pix ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.checkout_pix FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.checkout_pix TO service_role;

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

-- 4. UNIDADES INDIVIDUAIS (CONTROLE INTERNO DE COMPRA, VENDA E ENTREGA)
CREATE TABLE IF NOT EXISTS public.unidades_motos (
    id UUID PRIMARY KEY,
    modelo_id VARCHAR(100) REFERENCES public.motocicletas(id) ON DELETE SET NULL,
    modelo VARCHAR(150) NOT NULL,
    cor VARCHAR(80) NOT NULL DEFAULT '',
    ano VARCHAR(20) NOT NULL DEFAULT '',
    chassi VARCHAR(40) NOT NULL UNIQUE,
    chassi_ultimos5 VARCHAR(5) GENERATED ALWAYS AS (RIGHT(chassi, 5)) STORED,
    renavam VARCHAR(20) NOT NULL DEFAULT '',
    placa VARCHAR(10) NOT NULL DEFAULT '',
    status VARCHAR(20) NOT NULL DEFAULT 'Comprada'
        CHECK (status IN ('Comprada', 'Recebida', 'Disponível', 'Vendida', 'Entregue')),
    pedido_codigo VARCHAR(20) NOT NULL DEFAULT '',
    entrega_anterior JSONB,
    numero_nota VARCHAR(80) NOT NULL DEFAULT '',
    comprador VARCHAR(200) NOT NULL DEFAULT '',
    concessionaria VARCHAR(200) NOT NULL DEFAULT '',
    cidade_compra VARCHAR(120) NOT NULL DEFAULT '',
    uf_compra VARCHAR(2) NOT NULL DEFAULT '',
    viagem_numero VARCHAR(40) NOT NULL DEFAULT '',
    viagem_data DATE,
    codigo_documento_tipo VARCHAR(10) NOT NULL DEFAULT 'NF-e',
    codigo_documento TEXT NOT NULL DEFAULT '',
    data_faturamento DATE,
    data_recebimento DATE,
    cliente VARCHAR(200) NOT NULL DEFAULT '',
    loja VARCHAR(200) NOT NULL DEFAULT '',
    cidade_destino VARCHAR(120) NOT NULL DEFAULT '',
    data_venda DATE,
    data_entrega DATE,
    nota_fiscal_path TEXT NOT NULL DEFAULT '',
    crlv_path TEXT NOT NULL DEFAULT '',
    historico JSONB NOT NULL DEFAULT '[]'::JSONB,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS renavam VARCHAR(20) NOT NULL DEFAULT '';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS pedido_codigo VARCHAR(20) NOT NULL DEFAULT '';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS entrega_anterior JSONB;

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS uf_compra VARCHAR(2) NOT NULL DEFAULT '';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS codigo_documento_tipo VARCHAR(10) NOT NULL DEFAULT 'NF-e';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS codigo_documento TEXT NOT NULL DEFAULT '';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS viagem_numero VARCHAR(40) NOT NULL DEFAULT '';

ALTER TABLE public.unidades_motos
ADD COLUMN IF NOT EXISTS viagem_data DATE;

-- Valores de cliente final ficam em tabela privada; não há política para anon/authenticated.
CREATE TABLE IF NOT EXISTS public.precos_motos (
    modelo_id VARCHAR(100) PRIMARY KEY REFERENCES public.motocicletas(id) ON DELETE CASCADE,
    preco_cliente_final NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (preco_cliente_final >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.precos_motos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.precos_motos FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.precos_motos TO service_role;

CREATE INDEX IF NOT EXISTS idx_unidades_motos_status ON public.unidades_motos(status);
CREATE INDEX IF NOT EXISTS idx_unidades_motos_pedido_codigo ON public.unidades_motos(pedido_codigo) WHERE pedido_codigo <> '';
CREATE INDEX IF NOT EXISTS idx_unidades_motos_placa ON public.unidades_motos(placa);
CREATE UNIQUE INDEX IF NOT EXISTS idx_unidades_motos_placa_unica ON public.unidades_motos(placa) WHERE placa <> '';
CREATE UNIQUE INDEX IF NOT EXISTS idx_unidades_motos_renavam_unico ON public.unidades_motos(renavam) WHERE renavam <> '';
CREATE INDEX IF NOT EXISTS idx_unidades_motos_chassi_ultimos ON public.unidades_motos(chassi_ultimos5);

ALTER TABLE public.unidades_motos ENABLE ROW LEVEL SECURITY;

-- A tabela de unidades não possui políticas para anon: somente a API server-side
-- com a service role pode ler ou alterar dados internos.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('documentos-motos', 'documentos-motos', false, 10485760, ARRAY['application/pdf', 'image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
    public = false,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Upload de documentos de motos" ON storage.objects;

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
ALTER TABLE public.configuracoes_app ENABLE ROW LEVEL SECURITY;

-- Limpar políticas antigas se já existirem
DROP POLICY IF EXISTS "Catálogo público para consulta" ON public.motocicletas;
DROP POLICY IF EXISTS "Admin gerencia motocicletas" ON public.motocicletas;
DROP POLICY IF EXISTS "Permissao motocicletas" ON public.motocicletas;
DROP POLICY IF EXISTS "Lojistas podem enviar pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Admin gerencia pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Permissao pedidos" ON public.pedidos;
DROP POLICY IF EXISTS "Inserção de itens do pedido" ON public.itens_pedido;
DROP POLICY IF EXISTS "Permissao itens_pedido" ON public.itens_pedido;
DROP POLICY IF EXISTS "Permissao configuracoes_app" ON public.configuracoes_app;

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

CREATE POLICY "Permissao configuracoes_app"
ON public.configuracoes_app FOR ALL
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

NOTIFY pgrst, 'reload schema';
