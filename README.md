# 🏍️ Catálogo Digital B2B de Motos 0 KM para Lojistas

Sistema completo de catálogo comercial e montagem de pedidos de atacado voltado para revendedores e lojistas de motocicletas 0 km.

Desenvolvido com identidade visual própria, **fundo predominantemente branco**, alta velocidade de carregamento, galeria de até **6 fotos por modelo**, **valores editáveis em duas partes** (*Preço para Faturar* e *Preço Faturado*), ficha técnica completa, busca em tempo real, carrinho dinâmico com cálculo de total e envio direto para WhatsApp e Painel Administrativo.

---

## 🌟 Principais Recursos

### 1. Vitrine Direta e Limpa de Modelos 0 KM
- **Fundo predominantemente branco**, limpo, moderno e com detalhes em cinza e vermelho esportivo.
- **Visual direto sem categorias complexas:** todos os modelos ficam visíveis imediatamente na tela principal com aproveitamento total de espaço.
- **Cards compactos e padronizados:** foto principal em destaque, marca, modelo, ano/modelo, cilindrada, disponibilidade em estoque e botões de ação rápida.
- **Busca instantânea:** pesquise em tempo real por modelo, cilindrada ou marca.
- **Filtros e ordenação:** por status de estoque (*Pronta Entrega*, *Poucas Unidades*, *Sob Encomenda*) e ordenação por destaques, menor/maior preço ou cilindrada.

---

### 2. Galeria de Fotos Interativa (Até 6 Fotos)
- Cada modelo suporta até **6 fotos em alta resolução**.
- **Navegação visual ágil:** miniaturas numeradas de 1 a 6 com transição instantânea de ângulo (frente, lateral, painel, motor, traseira, detalhes).
- No painel administrativo, permite **colar links de fotos** ou **fazer upload de imagens do seu computador** diretamente.

---

### 3. Valores Editáveis em Duas Partes
Atendendo exatamente à necessidade de revenda e faturamento B2B:
1. **Preço para Faturar:** Custo base da distribuidora / faturamento de fábrica.
2. **Preço Faturado:** Preço de venda ao lojista / valor de atacado por unidade.
- **Cálculo de margem automático:** exibe o diferencial comercial e margem estimada.
- Ambos os valores são 100% editáveis no Painel Administrativo com atualização instantânea no catálogo.

---

### 4. Ficha Técnica e Cores Disponíveis
- Especificações técnicas organizadas em grade limpa:
  - Tipo de Motor e Cilindrada
  - Potência Máxima
  - Transmissão / Câmbio
  - Sistema de Partida
  - Capacidade do Tanque
  - Sistema de Freios (CBS / ABS)
  - Peso Seco e Combustível
- Seleção de cores disponíveis de fábrica com pré-visualização.

---

### 5. Carrinho B2B ("Meu Pedido")
- Drawer lateral que abre sem sair da página.
- Permite aumentar, diminuir e remover modelos com cálculo automático de unidades e valor total estimado.
- Persistência automática (`localStorage`): se a página for recarregada, os itens do pedido continuam salvos.

---

### 6. Finalização do Pedido & Envio Comercial
- Identificação rápida do lojista:
  - **Nome Fantasia da Loja**
  - **Nome do Responsável**
  - **CNPJ da Empresa** (com máscara automática `00.000.000/0000-00`)
  - **Telefone / WhatsApp Comercial** (com máscara `(00) 00000-0000`)
  - **Cidade e UF**
  - **Observações Comerciais** (preferência de cores, prazos, etc.)
- Ao clicar em **Enviar Pedido Comercial**:
  - Gera um número de identificação exclusivo (ex: `#PED-58219`).
  - Salva o pedido no banco de dados local e Supabase (se configurado).
  - Abre automaticamente o WhatsApp comercial com mensagem organizada contendo todos os modelos, quantidades, valores e dados da loja.
  - Disponibiliza botão para **Imprimir / Gerar PDF** da proposta comercial em folha A4 oficial.

---

### 7. Painel Administrativo Completo
Acesse clicando em **"Painel Lojista / Admin"** no topo ou no rodapé.
- **Senha Padrão Inicial:** `admin123` (pode ser alterada na aba de Configurações).
- **Aba Modelos de Motos:**
  - Cadastrar nova motocicleta 0 KM (sem complicação de categorias).
  - Editar qualquer modelo existente.
  - Inserir até 6 fotos (URL ou upload local).
  - Alterar *Preço para Faturar* e *Preço Faturado*.
  - Definir disponibilidade (Pronta Entrega, Poucas Unidades, Sob Encomenda, Esgotado).
  - Destacar modelo como "Condição Especial / Promoção".
  - Excluir modelos.
- **Aba Pedidos Recebidos:**
  - Visualizar todas as solicitações enviadas pelos revendedores.
  - Filtrar por status: *Recebido*, *Em análise*, *Aprovado*, *Separando pedido*, *Faturado*, *Enviado*, *Cancelado*.
  - Contato em 1 clique direto no WhatsApp do lojista solicitante.
  - Alteração de status com salvamento imediato.
- **Aba Ajustes & Backup:**
  - Conexão direta com **Supabase Cloud** (basta colar a URL do Projeto e a Chave Anon).
  - Configurar número de WhatsApp comercial que receberá os pedidos.
  - Alterar o nome da distribuidora / título do catálogo.
  - Trocar a senha do administrador.
  - Exportar Backup completo em JSON.
  - Importar dados via JSON.
  - Restaurar modelos originais de fábrica em 1 clique.

---

## 🛠️ Como Subir para o Git, Supabase e Vercel

O projeto está 100% pronto com `.gitignore`, `vercel.json` e `supabase_schema.sql`.

### 1. Subir para o GitHub / Git
Abra o seu terminal na pasta do projeto e execute:
```bash
git init
git add .
git commit -m "feat: Catalogo B2B Motos 0KM pronto para producao"
git branch -M main
git remote add origin SEU_LINK_DO_REPOSITORIO_GIT.git
git push -u origin main
```

### 2. Configurar o Supabase
1. No [supabase.com](https://supabase.com), crie um novo projeto.
2. Acesse a aba **SQL Editor** no menu esquerdo.
3. Cole o conteúdo do arquivo `supabase_schema.sql` e clique em **Run**.
4. Acesse **Project Settings > API**:
   - Copie a **Project URL** (ex: `https://xyz.supabase.co`).
   - Copie a **anon public key** (`eyJ...`).
5. No catálogo (pelo navegador), abra o **Painel Admin > Ajustes & Backup**, cole essas duas chaves e clique em **Salvar Configurações**.
6. O status mudará imediatamente para **"Conectado à Nuvem (Supabase)"**!

### 3. Deploy na Vercel
1. Acesse [vercel.com](https://vercel.com) e clique em **"Add New > Project"**.
2. Conecte sua conta do GitHub e importe o repositório que acabou de criar.
3. Clique em **Deploy**.
4. Em menos de 30 segundos seu catálogo estará no ar com HTTPS gratuito e velocidade ultra-rápida.
