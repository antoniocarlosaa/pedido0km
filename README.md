# 🏍️ Catálogo Digital B2B de Motos 0 KM para Lojistas

Sistema completo de catálogo comercial e montagem de pedidos de atacado voltado para revendedores e lojistas de motocicletas 0 km.

Desenvolvido com identidade visual própria, **fundo predominantemente branco**, alta velocidade de carregamento, galeria de até **6 fotos por modelo**, valores de faturamento e atacado, preço interno para cliente final, ficha técnica completa, busca em tempo real, carrinho dinâmico com cálculo de total e envio direto para WhatsApp e Painel Administrativo.

---

## 🌟 Principais Recursos

### 1. Vitrine Direta e Limpa de Modelos 0 KM
- **Fundo predominantemente branco**, limpo, moderno e com detalhes em cinza e vermelho esportivo.
- **Visual direto sem categorias complexas:** todos os modelos ficam visíveis imediatamente na tela principal com aproveitamento total de espaço.
- **Cards compactos e padronizados:** foto principal em destaque, marca, modelo, ano/modelo, cilindrada, disponibilidade em estoque e botões de ação rápida.
- **Busca instantânea:** pesquise em tempo real por modelo, cilindrada ou marca.
- **Filtros e ordenação:** por status de estoque (*Pronta Entrega*, *Disponível para pedidos*, *Sob Reserva*, *Poucas Unidades*, *Sob Encomenda*) e ordenação por destaques, menor/maior preço ou cilindrada.

---

### 2. Galeria de Fotos Interativa (Até 6 Fotos)
- Cada modelo suporta até **6 fotos em alta resolução**.
- **Navegação visual ágil:** miniaturas numeradas de 1 a 6 com transição instantânea de ângulo (frente, lateral, painel, motor, traseira, detalhes).
- No painel administrativo, permite **colar links de fotos** ou **fazer upload de imagens do seu computador** diretamente.
- A cor deve ser escolhida explicitamente antes de adicionar a moto ao pedido; o atalho do catálogo abre a seleção de cores e não adiciona automaticamente a primeira opção.

---

### 3. Preços para Faturamento, Lojista e Cliente Final
Atendendo exatamente à necessidade de revenda e faturamento B2B:
1. **Preço para Faturar:** Custo base da distribuidora / faturamento de fábrica.
2. **Preço Faturado:** Preço de venda ao lojista / valor de atacado por unidade.
3. **Preço para Cliente Final:** Valor interno, disponível apenas na aba **Valores** do painel e usado como referência em pedidos manuais de consumidor.
- O preço para cliente final é guardado em tabela sem acesso público e só pode ser lido/alterado pela API administrativa protegida.
- Os dois preços B2B continuam disponíveis no catálogo; o preço para cliente final nunca é renderizado na vitrine pública.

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
- O cadastro permite definir a disponibilidade de cada cor: **Disponível** (pronta entrega), **Disponível para pedidos** (sob encomenda), **Sob Reserva**, **Esgotado** ou **Indisponível**. Cores reservadas, esgotadas ou indisponíveis ficam bloqueadas para novos pedidos.

---

### 5. Carrinho B2B ("Meu Pedido")
- Drawer lateral que abre sem sair da página.
- Acesso rápido ao pedido também por um botão fixo no rodapé em celulares.
- Permite informar diretamente a quantidade desejada, aumentar, diminuir e remover modelos, facilitando pedidos com várias unidades do mesmo veículo.
- Persistência automática (`localStorage`): se a página for recarregada, os itens do pedido continuam salvos.

---

### 6. Finalização do Pedido & Envio Comercial
- Identificação rápida do lojista:
  - **Nome Fantasia da Loja**
  - **Nome do Responsável**
  - **CPF ou CNPJ** (opcional, com máscara automática)
  - **Telefone / WhatsApp Comercial** (com máscara `(00) 00000-0000`)
  - **Cidade e UF**
  - **Endereço da Loja**
  - **Observações Comerciais** (preferência de cores, prazos, etc.)
- Escolha entre pagamento imediato via PIX ou pagamento na entrega. A chave PIX, banco e favorecido são cadastrados em **Painel Admin > Ajustes** e exibidos no checkout para pagamento imediato.
- Na tela **Meu Pedido Comercial**, o cliente escolhe pagamento e faturamento antes de avançar. Pagamento na entrega sempre usa o preço faturado; pagamento imediato com faturamento "Pra faturar" usa o preço para faturar.
- Se não conseguir concluir o checkout, o cliente pode salvar o pedido para análise administrativa. Ele aparece no painel com status **Em análise** para a equipe completar e finalizar.
- O checkout informa que, se o faturamento for feito no nome do cliente, ele deve enviar o documento pelo WhatsApp comercial.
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
  - Escolher uma tag para a vitrine: **Lançamento**, **Muito Procurada**, **Mais Vendida** ou **Promoção**.
  - Alterar *Preço para Faturar* e *Preço Faturado*.
  - O preço para cliente final é interno e pode ser consultado na aba **Valores**; ele não é enviado ao catálogo público.
  - Definir disponibilidade (Pronta Entrega, Disponível para pedidos, Sob Reserva, Poucas Unidades, Sob Encomenda, Esgotado).
  - Destacar modelo como "Condição Especial / Promoção".
  - Excluir modelos.
- **Aba Pedidos Recebidos:**
  - Pedidos manuais distinguem **Cliente final** de **Lojista**, aplicam o preço de referência correspondente e permitem ajustar o valor negociado por unidade.
  - Pedidos ficam na aba **Pedidos**. A **Venda Direta** é registrada na aba **Vendas**, onde se escolhe o chassi/placa e se acompanha a situação até confirmar a entrega.
  - O cadastro administrativo de cada pedido e venda direta exige o nome do vendedor responsável, disponível na busca e nos relatórios.
  - A aba mostra a quantidade de pedidos pendentes (todos, exceto *Faturado*, *Enviado* e *Cancelado*).
  - Visualizar todas as solicitações enviadas pelos revendedores.
  - Pedidos sem unidade compatível ficam como *Aguardando chassi*; ao vincular todas as unidades compradas, passam para *Em trânsito*. Pedidos cancelados permanecem identificados e os entregues saem da lista ativa.
  - Filtrar por status: *Recebido*, *Em análise*, *Aprovado*, *Sob Reserva*, *Disponível para pedidos*, *Separando pedido*, *Aguardando chassi*, *Faturado*, *Em trânsito*, *Enviado*, *Cancelado*.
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
  - A aba **Valores** alterna as cores das linhas, realça aumentos no preço faturado e gera um único PDF com os preços para faturar e faturados, em colunas separadas.
  - Campos digitáveis são convertidos para maiúsculas. Senhas, URLs, chaves e códigos lidos por QR/barcode preservam maiúsculas e minúsculas.

### 8. Compras, Vendas, Estoque e Documentos
- Aba administrativa **Compras** para cadastrar uma viagem com várias motos de uma só vez: informe o número e a data da viagem, adicione cada moto com modelo, cor, ano, chassi, placa e Renavam, e compartilhe os dados da nota e da loja entre elas. O CRLV pode ser anexado individualmente a cada moto. Na lista, cada viagem aparece em um único card com todas as suas motos; cada unidade continua tendo seu próprio registro para controle de estoque, venda e entrega.
- Cada compra pode ser editada ou excluída enquanto não estiver vinculada a um pedido/venda; registros vendidos, entregues ou já associados a pedidos ficam protegidos.
- Modelos também aceitam os status gerais **Esgotado** e **Indisponível**, além da disponibilidade específica por cor.
- A aba **Vendas** mostra pedidos aguardando chassi ou em trânsito e vendas diretas, com status de entrega **Aguardando entrega**, **Adiado** ou **Comprou mais no dia**. As cores em pedidos e vendas são seleções das cores registradas nas compras, nunca texto livre; se ainda não houver uma compra correspondente, a cor fica para ser definida pelo veículo que entrar no estoque. Em pedidos, é possível selecionar/reservar o chassi ou placa durante o cadastro ou depois em Vendas. Na venda direta, a unidade do estoque deve ser escolhida no cadastro e fica reservada até confirmar a entrega. A mesma unidade não pode ser atribuída a dois registros. Ao marcar como **Entregue**, as unidades selecionadas são baixadas do estoque de Compras e o registro sai das listas ativas para a aba **Entregues**. A quantidade disponível para venda aparece nos indicadores de Compras.
- O cadastro pode preencher dados pelo XML da NF-e e ler QR Codes/códigos de barras com a câmera em navegadores compatíveis. Confira os dados lidos antes de salvar.
- Anexos de NF e CRLV em PDF ou imagem, código lido, histórico de movimentações e status: **Comprada, Recebida, Disponível, Vendida e Entregue**.
- Relatórios incluem lista de entregas com data, modelo, placa, cliente/loja e código do pedido, além de exportação CSV.
- Indicadores de estoque/documentos e pedidos recebidos. O cadastro detalhado fica fora do catálogo público.
- No painel administrativo, a consulta por placa ou chassi filtra a unidade e apresenta origem, viagem, datas, cliente/loja de destino, entrega e histórico. Documentos anexados podem ser abertos com links temporários protegidos.
- Consulta pública por placa, chassi completo ou pelos últimos 5 caracteres do chassi. Ela não retorna comprador, loja, valores ou outros dados comerciais; os documentos são servidos por links assinados com validade de 5 minutos.
- Os backups JSON incluem também os registros locais das unidades. No modo local, anexos ficam no armazenamento local do navegador; para compartilhar os dados entre usuários, configure o backend em nuvem.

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
3. Cole o conteúdo do arquivo `supabase_schema.sql` e clique em **Run**. Ao atualizar um projeto existente, execute o arquivo novamente para criar a tabela de configurações compartilhadas.
4. Acesse **Project Settings > API**:
   - Copie a **Project URL** (ex: `https://xyz.supabase.co`).
   - Copie a **anon public key** (`eyJ...`).
5. No catálogo (pelo navegador), abra o **Painel Admin > Ajustes & Backup**, cole essas duas chaves e clique em **Salvar Configurações**.
6. O status mudará imediatamente para **"Conectado à Nuvem (Supabase)"**!
7. Abra o catálogo no aparelho que contém os dados antigos e aguarde a sincronização com a internet; pedidos locais ausentes serão enviados ao Supabase para que os outros aparelhos os carreguem.

As compras por viagem guardam loja, data, número da nota e código lido separadamente para cada veículo. A leitura pela câmera requer HTTPS, permissão para usar a câmera e um navegador compatível com `BarcodeDetector`; também é possível digitar o código manualmente.

Para habilitar o controle seguro das unidades, as reservas automáticas de estoque e a consulta de documentos em produção:
1. Execute novamente o `supabase_schema.sql` no SQL Editor para criar/atualizar as tabelas e colunas, incluindo `disponibilidade_cores` e `tag` em `motocicletas`, `tipo_registro` e `endereco_loja` em `pedidos`, a tabela `checkout_pix` protegida para acesso somente pelo servidor, `pedido_codigo`, `entrega_anterior`, `viagem_numero` e `viagem_data` em `unidades_motos`, a tabela privada `precos_motos` e o bucket `documentos-motos`. O script também converte registros atuais marcados como **Sob Reserva** para **Disponível para pedidos**; nas cores, converte para **Disponível**.
2. No projeto Vercel, configure as variáveis de ambiente `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` e `ADMIN_PIN`. Use a URL do mesmo projeto, uma senha forte e exclusiva em `ADMIN_PIN`, e a chave **service_role** apenas como variável secreta do servidor. A consulta pública de documentos e o controle de unidades dependem dessas variáveis, da tabela `unidades_motos` e do bucket privado `documentos-motos`; salvar somente a URL e a chave anon nos ajustes do catálogo não habilita essas APIs. A API `/api/pix` usa as variáveis para sincronizar os dados de pagamento e mostrá-los aos clientes em outros dispositivos.
3. Faça um novo deploy. A chave `SUPABASE_SERVICE_ROLE_KEY` nunca deve ser colada no site nem no campo da chave anon.

Se o login mostrar `PGRST204` informando que não encontrou `viagem_data` em `unidades_motos`, atualize somente essas colunas no SQL Editor e solicite a atualização do cache do PostgREST:
```sql
ALTER TABLE public.unidades_motos
    ADD COLUMN IF NOT EXISTS viagem_numero VARCHAR(40) NOT NULL DEFAULT '';
ALTER TABLE public.unidades_motos
    ADD COLUMN IF NOT EXISTS viagem_data DATE;
NOTIFY pgrst, 'reload schema';
```
Após executar com sucesso, aguarde alguns segundos e entre novamente no painel. O `supabase_schema.sql` também envia essa notificação ao final da execução.

Para salvar e consultar o vendedor em pedidos e vendas, execute esta migração no SQL Editor se o banco já estava configurado:
```sql
ALTER TABLE public.pedidos
    ADD COLUMN IF NOT EXISTS vendedor_nome VARCHAR(150) NOT NULL DEFAULT '';
NOTIFY pgrst, 'reload schema';
```
O schema completo também inclui essa coluna e a migração.

No primeiro acesso administrativo, altere a senha local em **Ajustes** para o mesmo valor forte de `ADMIN_PIN`. Essa senha local é usada para entrar na interface; a API também confere o segredo no servidor antes de ler ou gravar os dados internos.

Os endpoints `/api/unidades`, `/api/valores` e `/api/pix` funcionam como Vercel Functions. A leitura pública de `/api/pix` retorna somente a chave, o banco e o favorecido; a gravação exige a senha administrativa validada no servidor. Sem as variáveis, os dados PIX ficam salvos apenas no navegador atual e não são compartilhados com os clientes.

### 3. Deploy na Vercel
1. Acesse [vercel.com](https://vercel.com) e clique em **"Add New > Project"**.
2. Conecte sua conta do GitHub e importe o repositório que acabou de criar.
3. Clique em **Deploy**.
4. Em menos de 30 segundos seu catálogo estará no ar com HTTPS gratuito e velocidade ultra-rápida.
