/**
 * ============================================================================
 * CONECTOR SUPABASE CLOUD (SINCRONIZAÇÃO EM NUVEM)
 * Permite que o catálogo sincronize motos e pedidos diretamente com o Supabase
 * ============================================================================
 */

const SupabaseDB = {
  client: null,

  // Inicializa o cliente do Supabase se as credenciais estiverem salvas
  init() {
    const config = Storage.getConfig();
    const url = config.supabaseUrl;
    const key = config.supabaseKey;

    const badge = document.getElementById("supabaseStatusBadge");

    if (url && key && window.supabase) {
      try {
        this.client = window.supabase.createClient(url, key);
        if (badge) {
          badge.textContent = "Conectado à Nuvem (Supabase)";
          badge.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200";
        }
        console.log("Supabase inicializado com sucesso.");
        // Testar busca em segundo plano
        this.syncOnStartup();
        return true;
      } catch (e) {
        console.warn("Erro ao inicializar Supabase:", e);
        if (badge) {
          badge.textContent = "Erro na Conexão Supabase";
          badge.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700 border border-red-200";
        }
        return false;
      }
    } else {
      this.client = null;
      if (badge) {
        badge.textContent = "Modo Local Ativo";
        badge.className = "text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600";
      }
      return false;
    }
  },

  isReady() {
    return !!this.client;
  },

  // Sincronização inicial na abertura do app
  async syncOnStartup() {
    if (!this.isReady()) return;
    try {
      const { data, error } = await this.client
        .from("motocicletas")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        // Mapeia colunas do Supabase para formato interno se necessário
        const cloudMotos = data.map(m => ({
          id: m.id,
          nome: m.nome,
          marca: m.marca || "Honda",
          ano: m.ano || "2025/2025",
          cilindrada: m.cilindrada || "",
          precoParaFaturar: Number(m.preco_para_faturar) || 0,
          precoFaturado: Number(m.preco_faturado) || 0,
          disponibilidade: m.disponibilidade || "Pronta Entrega",
          destaque: !!m.destaque,
          cores: m.cores || ["Padrão"],
          specs: m.specs || {},
          photos: m.photos || []
        }));

        state.motos = cloudMotos;
        Storage.saveMotos(cloudMotos);
        renderCatalog();
        console.log(`Sincronizados ${cloudMotos.length} modelos do Supabase.`);
      }
    } catch (err) {
      console.warn("Não foi possível sincronizar modelos com Supabase:", err);
    }
  },

  // Salvar/Upsert de Motocicleta no Supabase
  async saveMoto(moto) {
    if (!this.isReady()) return null;
    try {
      const payload = {
        id: moto.id,
        nome: moto.nome,
        marca: moto.marca,
        ano: moto.ano,
        cilindrada: moto.cilindrada,
        preco_para_faturar: moto.precoParaFaturar,
        preco_faturado: moto.precoFaturado,
        disponibilidade: moto.disponibilidade,
        destaque: moto.destaque,
        cores: moto.cores,
        specs: moto.specs,
        photos: moto.photos,
        updated_at: new Date().toISOString()
      };

      const { data, error } = await this.client
        .from("motocicletas")
        .upsert(payload, { onConflict: "id" })
        .select();

      if (error) {
        console.error("Erro ao salvar moto no Supabase:", error);
      } else {
        console.log("Moto sincronizada no Supabase:", data);
      }
      return data;
    } catch (e) {
      console.warn("Erro ao enviar moto para Supabase:", e);
      return null;
    }
  },

  // Excluir Motocicleta no Supabase
  async deleteMoto(motoId) {
    if (!this.isReady()) return;
    try {
      await this.client
        .from("motocicletas")
        .delete()
        .eq("id", motoId);
    } catch (e) {
      console.warn("Erro ao deletar moto no Supabase:", e);
    }
  },

  // Registrar Pedido no Supabase
  async saveOrder(order) {
    if (!this.isReady()) return null;
    try {
      // 1. Inserir cabeçalho do pedido
      const orderPayload = {
        codigo_pedido: order.id,
        status: order.status || "Recebido",
        loja_nome: order.lojista.nome,
        responsavel_nome: order.lojista.responsavel,
        cnpj: order.lojista.cnpj,
        telefone_whatsapp: order.lojista.telefone,
        cidade: order.lojista.cidade,
        uf: order.lojista.uf,
        observacoes: order.lojista.observacoes || "",
        total_unidades: order.totalUnits,
        total_valor: order.totalValor,
        created_at: order.data || new Date().toISOString()
      };

      const { data: orderData, error: orderErr } = await this.client
        .from("pedidos")
        .insert([orderPayload])
        .select();

      if (orderErr) {
        console.error("Erro ao salvar pedido no Supabase:", orderErr);
        return null;
      }

      const insertedPedidoId = orderData[0]?.id;

      // 2. Inserir itens do pedido
      if (insertedPedidoId && order.itens && order.itens.length > 0) {
        const itemsPayload = order.itens.map(it => ({
          pedido_id: insertedPedidoId,
          nome_modelo: it.nome,
          cor_escolhida: it.cor || "Padrão",
          ano_modelo: it.ano || "2025",
          quantidade: it.quantidade,
          preco_unitario: it.precoUnitario,
          preco_para_faturar_unitario: it.precoParaFaturar || null,
          subtotal: it.quantidade * it.precoUnitario,
          foto_referencia: it.foto || ""
        }));

        await this.client
          .from("itens_pedido")
          .insert(itemsPayload);
      }

      console.log("Pedido salvo com sucesso no Supabase!");
      return orderData;
    } catch (e) {
      console.warn("Erro ao registrar pedido no Supabase:", e);
      return null;
    }
  },

  // Atualizar Status do Pedido no Supabase
  async updateOrderStatus(codigoPedido, newStatus) {
    if (!this.isReady()) return;
    try {
      await this.client
        .from("pedidos")
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq("codigo_pedido", codigoPedido);
      console.log(`Status do pedido #${codigoPedido} atualizado no Supabase.`);
    } catch (e) {
      console.warn("Erro ao atualizar status no Supabase:", e);
    }
  }
};
