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
        // Testar busca e sincronização em segundo plano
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

  // Sincronização geral na inicialização
  async syncOnStartup() {
    if (!this.isReady()) return;
    await this.syncMotos();
    await this.syncOrders();
    await this.syncConfig();
  },

  // Sincronização das Motocicletas
  async syncMotos() {
    if (!this.isReady()) return;
    try {
      const { data, error } = await this.client
        .from("motocicletas")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("Erro ao buscar motos do Supabase:", error);
        return;
      }

      if (data && data.length > 0) {
        const cloudMotos = data.map(m => ({
          id: m.id,
          nome: m.nome,
          marca: m.marca || "Honda",
          categoria: m.categoria || "0KM",
          ano: m.ano || "2025/2025",
          cilindrada: m.cilindrada || "",
          precoParaFaturar: Number(m.preco_para_faturar) || 0,
          precoFaturado: Number(m.preco_faturado) || 0,
          disponibilidade: m.disponibilidade || "Pronta Entrega",
          destaque: !!m.destaque,
          tag: m.tag || "",
          cores: m.cores || ["Padrão"],
          disponibilidadeCores: m.disponibilidade_cores || {},
          specs: m.specs || {},
          photos: m.photos || []
        }));

        state.motos = cloudMotos;
        Storage.saveMotos(cloudMotos);
        if (typeof renderCatalog === "function") renderCatalog();
        if (typeof renderAdminMotosTable === "function") renderAdminMotosTable();
        if (typeof renderAdminValores === "function") renderAdminValores();
        console.log(`Sincronizados ${cloudMotos.length} modelos do Supabase.`);
      } else if ((!data || data.length === 0) && state.motos && state.motos.length > 0) {
        // Se a tabela do Supabase estiver vazia, popula automaticamente com as motos padrão locais
        console.log("Supabase sem modelos cadastrados. Enviando catálogo padrão para a nuvem...");
        for (const moto of state.motos) {
          await this.saveMoto(moto);
        }
      }
    } catch (err) {
      console.warn("Não foi possível sincronizar modelos com Supabase:", err);
    }
  },

  // Sincronização dos Pedidos
  async syncOrders() {
    if (!this.isReady()) return true;
    try {
      const baseOrderFields = `
          id,
          codigo_pedido,
          tipo_cliente,
          status,
          loja_nome,
          responsavel_nome,
          vendedor_nome,
          cnpj,
          endereco_loja,
          telefone_whatsapp,
          cidade,
          uf,
          observacoes,
          data_pedido,
          pagamento_momento,
          pagamento_faturamento,
          pagamento_status,
          entrega_status,
          loja_origem,
          data_recebimento,
          data_entrega_prevista,
          data_entregue,
          chassi_ultimos5,
          placa_moto,
          unidades_entregas,
          itens_extras_dia,
          entrega_observacoes,
          total_unidades,
          total_valor,
          created_at,
          itens_pedido (*)
        `;
      let selectFields = baseOrderFields.replace("tipo_cliente,", "tipo_cliente,\n          tipo_registro,");
      let { data, error } = await this.client
        .from("pedidos")
        .select(selectFields)
        .order("created_at", { ascending: false });

      for (let attempt = 0; error && attempt < 2; attempt++) {
        const message = String(error.message || "");
        if (message.includes("vendedor_nome") && selectFields.includes("vendedor_nome")) {
          console.warn("A coluna vendedor_nome não existe. Execute a migração atualizada do schema para sincronizar vendedores.");
          selectFields = selectFields.replace("vendedor_nome,\n", "");
        } else if (message.includes("tipo_registro") && selectFields.includes("tipo_registro")) {
          console.warn("A coluna tipo_registro não existe. Execute o schema atualizado para habilitar vendas diretas.");
          selectFields = selectFields.replace("tipo_registro,\n", "");
        } else {
          break;
        }
        const fallback = await this.client
          .from("pedidos")
          .select(selectFields)
          .order("created_at", { ascending: false });
        data = fallback.data;
        error = fallback.error;
      }

      if (error) {
        console.warn("Erro ao buscar pedidos do Supabase:", error);
        return false;
      }

      if (data) {
        const cloudOrders = data.map(p => ({
          id: p.codigo_pedido,
          db_id: p.id,
          data: p.created_at,
          dataPedido: p.data_pedido || (p.created_at ? p.created_at.slice(0, 10) : ""),
          status: p.status || "Recebido",
          tipoCliente: p.tipo_cliente || "lojista",
          tipoRegistro: p.tipo_registro || "pedido",
          vendedor: p.vendedor_nome || "",
          lojista: {
            nome: p.loja_nome || "",
            responsavel: p.responsavel_nome || "",
            cnpj: p.cnpj || "",
            endereco: p.endereco_loja || "",
            telefone: p.telefone_whatsapp || "",
            cidade: p.cidade || "",
            uf: p.uf || "",
            observacoes: p.observacoes || ""
          },
          pagamento: {
            momento: p.pagamento_momento || "Na entrega",
            faturamento: p.pagamento_faturamento || "Pra faturar",
            status: p.pagamento_status || "Pendente"
          },
          entrega: {
            status: p.entrega_status || "Aguardando entrega",
            lojaOrigem: p.loja_origem || "",
            dataRecebimento: p.data_recebimento || "",
            dataEntregaPrevista: p.data_entrega_prevista || "",
            dataEntregue: p.data_entregue || "",
            chassiUltimos5: p.chassi_ultimos5 || "",
            placa: p.placa_moto || "",
            unidades: Array.isArray(p.unidades_entregas) ? p.unidades_entregas : [],
            extrasDia: Array.isArray(p.itens_extras_dia) ? p.itens_extras_dia : [],
            observacoes: p.entrega_observacoes || ""
          },
          itens: (p.itens_pedido || []).map(it => ({
            id: it.motocicleta_id || "",
            nome: it.nome_modelo,
            cor: it.cor_escolhida,
            ano: it.ano_modelo,
            quantidade: it.quantidade,
            precoUnitario: Number(it.preco_unitario),
            precoParaFaturar: it.preco_para_faturar_unitario ? Number(it.preco_para_faturar_unitario) : null,
            subtotal: Number(it.subtotal),
            foto: it.foto_referencia
          })),
          totalUnits: p.total_unidades,
          totalValor: Number(p.total_valor)
        }));

        const cloudIds = new Set(cloudOrders.map(order => order.id));
        const localOrders = (state.orders || []).map(normalizeOrder);
        for (const localOrder of localOrders) {
          if (cloudIds.has(localOrder.id)) continue;
          const saved = await this.saveOrder(localOrder);
          if (saved) {
            cloudOrders.push(localOrder);
            cloudIds.add(localOrder.id);
          }
        }

        const mergedOrders = new Map(localOrders.map(order => [order.id, order]));
        cloudOrders.forEach(order => mergedOrders.set(order.id, order));
        state.orders = Array.from(mergedOrders.values()).sort((a, b) => String(b.data || "").localeCompare(String(a.data || "")));
        Storage.saveOrders(state.orders);
        if (typeof renderAdminPedidos === "function") renderAdminPedidos();
        if (typeof renderAdminEntregas === "function") renderAdminEntregas();
        if (typeof renderAdminRelatorios === "function") renderAdminRelatorios();
        console.log(`Sincronizados ${cloudOrders.length} pedidos do Supabase.`);
      }
      return true;
    } catch (err) {
      console.warn("Não foi possível sincronizar pedidos do Supabase:", err);
      return false;
    }
  },

  async syncConfig() {
    if (!this.isReady()) return;
    try {
      const { data, error } = await this.client
        .from("configuracoes_app")
        .select("config")
        .eq("id", "global")
        .maybeSingle();

      if (error) throw error;
      if (data?.config) {
        state.config = { ...state.config, ...data.config };
        Storage.saveConfig(state.config);
        if (typeof renderHomeTabelaTitulo === "function") renderHomeTabelaTitulo();
      } else {
        await this.saveConfig(state.config);
      }
    } catch (error) {
      console.warn("Não foi possível sincronizar configurações administrativas:", error);
    }
  },

  async saveConfig(config) {
    if (!this.isReady()) return null;
    const sharedConfig = {
      adminPinHash: config.adminPinHash || await hashAdminPin(config.adminPin || "admin123"),
      whatsappNumber: config.whatsappNumber || "5598988888888",
      catalogTitle: config.catalogTitle || "REI DAS MOTOS 0KM",
      tabelaTitulo: config.tabelaTitulo || ""
    };
    try {
      const { data, error } = await this.client
        .from("configuracoes_app")
        .upsert({ id: "global", config: sharedConfig, updated_at: new Date().toISOString() })
        .select();
      if (error) throw error;
      return data;
    } catch (error) {
      console.warn("Não foi possível salvar configurações na nuvem:", error);
      return null;
    }
  },

  // Salvar/Upsert de Motocicleta no Supabase
  async saveMoto(moto) {
    if (!this.isReady()) return null;
    const payload = {
      id: moto.id,
      nome: moto.nome,
      marca: moto.marca,
      categoria: moto.categoria || "0KM",
      ano: moto.ano,
      cilindrada: moto.cilindrada,
      preco_para_faturar: moto.precoParaFaturar,
      preco_faturado: moto.precoFaturado,
      disponibilidade: moto.disponibilidade,
      destaque: moto.destaque,
      tag: moto.tag || "",
      cores: moto.cores,
      disponibilidade_cores: moto.disponibilidadeCores || {},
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
      throw error;
    }

    console.log("Moto sincronizada no Supabase:", data);
    return data;
  },

  // Excluir Motocicleta no Supabase
  async deleteMoto(motoId) {
    if (!this.isReady()) return;
    try {
      await this.client
        .from("motocicletas")
        .delete()
        .eq("id", motoId);
      console.log(`Moto ${motoId} excluída do Supabase.`);
    } catch (e) {
      console.warn("Erro ao deletar moto no Supabase:", e);
    }
  },

  async uploadMotoPhotos(moto) {
    if (!this.isReady()) return moto.photos || [];

    const bucket = this.client.storage.from("motos-imagens");
    const uploadedPhotos = [];
    for (let index = 0; index < (moto.photos || []).length; index++) {
      const photo = moto.photos[index];
      if (typeof photo !== "string" || !photo.startsWith("data:image/")) {
        uploadedPhotos.push(photo);
        continue;
      }

      const response = await fetch(photo);
      const imageBlob = await response.blob();
      const extension = (imageBlob.type.split("/")[1] || "jpeg").replace("jpeg", "jpg");
      const path = `${moto.id}/foto-${index}.${extension}`;
      const { error } = await bucket.upload(path, imageBlob, {
        contentType: imageBlob.type || "image/jpeg",
        upsert: true
      });
      if (error) throw error;

      const { data } = bucket.getPublicUrl(path);
      uploadedPhotos.push(data.publicUrl);
    }
    return uploadedPhotos;
  },

  async uploadPrivateDocument(unitId, kind, file) {
    const response = await fetch(file.data);
    const blob = await response.blob();
    const uploadResponse = await fetch("/api/unidades?upload=1", {
      method: "POST",
      headers: {
        "Content-Type": file.type,
        "x-admin-pin": state.adminPin,
        "x-unit-id": unitId,
        "x-document-kind": kind
      },
      body: blob
    });
    if (!uploadResponse.ok) {
      const result = await uploadResponse.json().catch(() => ({}));
      throw new Error(result.error || `Falha no envio do documento (${uploadResponse.status}).`);
    }
    const result = await uploadResponse.json();
    return result.path;
  },

  // Monta payload do pedido para o Supabase
  _buildOrderPayload(order) {
    const pag = order.pagamento || {};
    const ent = order.entrega || {};
    return {
      codigo_pedido: order.id,
      tipo_cliente: order.tipoCliente || "lojista",
      ...(order.tipoRegistro === "venda_direta" ? { tipo_registro: "venda_direta" } : {}),
      status: order.status || "Recebido",
      loja_nome: order.lojista?.nome || "",
      responsavel_nome: order.lojista?.responsavel || "",
      vendedor_nome: order.vendedor || "",
      cnpj: order.lojista?.cnpj || "",
      endereco_loja: order.lojista?.endereco || "",
      telefone_whatsapp: order.lojista?.telefone || "",
      cidade: order.lojista?.cidade || "",
      uf: order.lojista?.uf || "",
      observacoes: order.lojista?.observacoes || "",
      data_pedido: order.dataPedido || (order.data ? order.data.slice(0, 10) : new Date().toISOString().slice(0, 10)),
      pagamento_momento: pag.momento || "Na entrega",
      pagamento_faturamento: pag.faturamento || "Pra faturar",
      pagamento_status: pag.status || "Pendente",
      entrega_status: ent.status || "Aguardando entrega",
      loja_origem: ent.lojaOrigem || "",
      data_recebimento: ent.dataRecebimento || null,
      data_entrega_prevista: ent.dataEntregaPrevista || null,
      data_entregue: ent.dataEntregue || null,
      chassi_ultimos5: ent.chassiUltimos5 || "",
      placa_moto: ent.placa || "",
      unidades_entregas: Array.isArray(ent.unidades) ? ent.unidades : [],
      itens_extras_dia: Array.isArray(ent.extrasDia) ? ent.extrasDia : [],
      entrega_observacoes: ent.observacoes || "",
      total_unidades: order.totalUnits || 0,
      total_valor: order.totalValor || 0,
      updated_at: new Date().toISOString()
    };
  },

  _buildItemsPayload(pedidoUuid, itens) {
    const knownMotoIds = new Set((typeof state !== "undefined" && Array.isArray(state.motos)) ? state.motos.map(m => m.id) : []);
    return (itens || []).map(it => ({
      pedido_id: pedidoUuid,
      motocicleta_id: (it.id && knownMotoIds.has(it.id)) ? it.id : null,
      nome_modelo: it.nome,
      cor_escolhida: it.cor || "Padrão",
      ano_modelo: it.ano || "2025",
      quantidade: it.quantidade,
      preco_unitario: it.precoUnitario || 0,
      preco_para_faturar_unitario: it.precoParaFaturar || null,
      subtotal: (it.quantidade || 1) * (it.precoUnitario || 0),
      foto_referencia: it.foto || ""
    }));
  },

  // Registrar Pedido no Supabase
  async saveOrder(order) {
    if (!this.isReady()) return null;
    try {
      const orderPayload = {
        ...this._buildOrderPayload(order),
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
      if (insertedPedidoId) {
        order.db_id = insertedPedidoId;
      }

      // 2. Inserir itens do pedido
      if (insertedPedidoId && order.itens && order.itens.length > 0) {
        const itemsPayload = this._buildItemsPayload(insertedPedidoId, order.itens);
        const { error: itemsErr } = await this.client
          .from("itens_pedido")
          .insert(itemsPayload);
        if (itemsErr) {
          console.error("Erro ao salvar itens do pedido:", itemsErr);
        }
      }

      console.log("Pedido salvo com sucesso no Supabase!");
      return orderData;
    } catch (e) {
      console.warn("Erro ao registrar pedido no Supabase:", e);
      return null;
    }
  },

  // Atualizar Pedido Completo (Dados, Pagamento, Entrega e Itens) no Supabase
  async updateOrder(order, replaceItems = false) {
    if (!this.isReady()) return null;
    try {
      const payload = this._buildOrderPayload(order);
      delete payload.codigo_pedido;

      const { data, error } = await this.client
        .from("pedidos")
        .update(payload)
        .eq("codigo_pedido", order.id)
        .select();

      if (error) {
        console.error("Erro ao atualizar pedido no Supabase:", error);
        return null;
      }

      const pedidoUuid = order.db_id || data?.[0]?.id;
      if (replaceItems && pedidoUuid && Array.isArray(order.itens)) {
        await this.client
          .from("itens_pedido")
          .delete()
          .eq("pedido_id", pedidoUuid);

        if (order.itens.length > 0) {
          const itemsPayload = this._buildItemsPayload(pedidoUuid, order.itens);
          await this.client.from("itens_pedido").insert(itemsPayload);
        }
      }

      console.log(`Pedido #${order.id} atualizado no Supabase!`);
      return data;
    } catch (e) {
      console.warn("Erro ao atualizar pedido no Supabase:", e);
      return null;
    }
  },

  // Excluir Pedido no Supabase
  async deleteOrder(codigoPedido) {
    if (!this.isReady()) return;
    try {
      await this.client
        .from("pedidos")
        .delete()
        .eq("codigo_pedido", codigoPedido);
      console.log(`Pedido #${codigoPedido} excluído do Supabase.`);
    } catch (e) {
      console.warn("Erro ao excluir pedido no Supabase:", e);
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
