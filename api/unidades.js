const crypto = require("node:crypto");

const PRIVATE_BUCKET = "documentos-motos";
const ALLOWED_STATUSES = new Set(["Comprada", "Recebida", "Disponível", "Vendida", "Entregue"]);
const lookupAttempts = new Map();
const adminFailures = new Map();

function send(res, status, body) {
  res.status(status).json(body);
}

function pruneAttempts(store, cutoff) {
  for (const [ip, times] of store) {
    const active = times.filter(time => time > cutoff);
    if (active.length) store.set(ip, active);
    else store.delete(ip);
  }
}

function getConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY nas variáveis de ambiente do servidor.");
  return { url: url.replace(/\/$/, ""), key };
}

function isAdmin(req) {
  const expected = process.env.ADMIN_PIN || "";
  const supplied = req.headers["x-admin-pin"] || "";
  const forwardedFor = req.headers["x-forwarded-for"];
  const clientIp = (typeof forwardedFor === "string" ? forwardedFor.split(",")[0] : "unknown").trim();
  const now = Date.now();
  const recentFailures = (adminFailures.get(clientIp) || []).filter(time => time > now - 60_000);
  if (!adminFailures.has(clientIp) && adminFailures.size >= 5000) {
    pruneAttempts(adminFailures, now - 60_000);
    if (adminFailures.size >= 5000) return false;
  }
  if (recentFailures.length >= 15 || !expected || typeof supplied !== "string") return false;
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  const valid = expectedBuffer.length === suppliedBuffer.length && crypto.timingSafeEqual(expectedBuffer, suppliedBuffer);
  if (valid) {
    adminFailures.delete(clientIp);
    return true;
  }
  recentFailures.push(now);
  adminFailures.set(clientIp, recentFailures);
  return false;
}

async function databaseRequest(path, config, options = {}) {
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  if (!response.ok) {
    throw new Error(`Falha na operação do banco (${response.status}): ${body.slice(0, 400)}`);
  }
  return body ? JSON.parse(body) : null;
}

async function createSignedDocumentUrl(config, path) {
  if (!path) return null;
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`${config.url}/storage/v1/object/sign/${PRIVATE_BUCKET}/${encodedPath}`, {
    method: "POST",
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ expiresIn: 300 })
  });
  if (!response.ok) throw new Error(`Não foi possível gerar acesso temporário ao documento (${response.status}).`);
  const data = await response.json();
  const signedUrl = data.signedURL || data.signedUrl;
  if (!signedUrl) throw new Error("O armazenamento não retornou um link temporário.");
  if (signedUrl.startsWith("http")) return signedUrl;
  return signedUrl.startsWith("/storage/v1/")
    ? `${config.url}${signedUrl}`
    : `${config.url}/storage/v1${signedUrl}`;
}

function allowDocumentLookup(req) {
  const forwardedFor = req.headers["x-forwarded-for"];
  const clientIp = (typeof forwardedFor === "string" ? forwardedFor.split(",")[0] : "unknown").trim();
  const now = Date.now();
  const windowStart = now - 60_000;
  if (!lookupAttempts.has(clientIp) && lookupAttempts.size >= 5000) {
    pruneAttempts(lookupAttempts, windowStart);
    if (lookupAttempts.size >= 5000) return false;
  }
  const recentAttempts = (lookupAttempts.get(clientIp) || []).filter(time => time > windowStart);
  if (recentAttempts.length >= 30) return false;
  recentAttempts.push(now);
  lookupAttempts.set(clientIp, recentAttempts);
  return true;
}

async function uploadPrivateDocument(req, res, config) {
  if (!isAdmin(req)) return send(res, 401, { error: "Acesso administrativo não autorizado." });
  const unitId = String(req.headers["x-unit-id"] || "");
  const kind = String(req.headers["x-document-kind"] || "");
  const mimeType = String(req.headers["content-type"] || "").toLowerCase();
  const typeExtensions = {
    "application/pdf": "pdf",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp"
  };
  if (!/^[0-9a-f-]{36}$/i.test(unitId) || !["nota", "crlv"].includes(kind) || !typeExtensions[mimeType]) {
    return send(res, 400, { error: "Dados do documento inválidos." });
  }

  const maxBytes = 3 * 1024 * 1024;
  let contents;
  if (Buffer.isBuffer(req.body)) {
    contents = req.body;
  } else if (typeof req.body === "string") {
    contents = Buffer.from(req.body);
  } else {
    const chunks = [];
    let totalBytes = 0;
    for await (const chunk of req) {
      totalBytes += chunk.length;
      if (totalBytes > maxBytes) return send(res, 413, { error: "Cada documento deve ter até 3 MB." });
      chunks.push(chunk);
    }
    contents = Buffer.concat(chunks);
  }
  if (!contents.length || contents.length > maxBytes) return send(res, 413, { error: "Documento vazio ou maior que 3 MB." });

  const path = `${unitId}/${kind}-${crypto.randomUUID()}.${typeExtensions[mimeType]}`;
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`${config.url}/storage/v1/object/${PRIVATE_BUCKET}/${encodedPath}`, {
    method: "POST",
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": mimeType,
      "x-upsert": "false"
    },
    body: contents
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`O armazenamento recusou o documento (${response.status}): ${details.slice(0, 300)}`);
  }
  return send(res, 201, { path });
}

async function searchDocuments(req, res, config) {
  if (!allowDocumentLookup(req)) return send(res, 429, { error: "Muitas consultas. Aguarde um minuto e tente novamente." });
  const raw = String(req.query.consulta || "").trim().toUpperCase();
  const normalized = raw.replace(/[^A-Z0-9]/g, "");
  const platePattern = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;
  let filter;
  if (platePattern.test(normalized)) {
    filter = `placa=eq.${encodeURIComponent(normalized)}`;
  } else if (/^[A-Z0-9]{5}$/.test(normalized)) {
    filter = `chassi_ultimos5=eq.${encodeURIComponent(normalized)}`;
  } else if (/^[A-Z0-9]{6,40}$/.test(normalized)) {
    filter = `chassi=eq.${encodeURIComponent(normalized)}`;
  } else {
    return send(res, 400, { error: "Informe uma placa válida, o chassi completo ou exatamente os últimos 5 caracteres do chassi." });
  }
  const rows = await databaseRequest(
    `unidades_motos?select=modelo,cor,ano,nota_fiscal_path,crlv_path&${filter}&limit=2`,
    config
  );
  if (!rows || rows.length !== 1) return send(res, 404, { error: "Nenhuma unidade única encontrada." });

  const unit = rows[0];
  if (!unit.nota_fiscal_path && !unit.crlv_path) return send(res, 404, { error: "Documentos não cadastrados." });
  const [notaFiscal, crlv] = await Promise.all([
    createSignedDocumentUrl(config, unit.nota_fiscal_path),
    createSignedDocumentUrl(config, unit.crlv_path)
  ]);
  return send(res, 200, {
    moto: { modelo: unit.modelo, cor: unit.cor, ano: unit.ano },
    documentos: { notaFiscal, crlv }
  });
}

async function getAdminDocument(req, res, config) {
  if (!isAdmin(req)) return send(res, 401, { error: "Acesso administrativo não autorizado." });
  const id = String(req.query.documento || "");
  const kind = String(req.query.tipo || "");
  if (!/^[0-9a-f-]{36}$/i.test(id) || !["nota", "crlv"].includes(kind)) {
    return send(res, 400, { error: "Identificador ou tipo de documento inválido." });
  }
  const column = kind === "nota" ? "nota_fiscal_path" : "crlv_path";
  const rows = await databaseRequest(
    `unidades_motos?select=${column}&id=eq.${encodeURIComponent(id)}&limit=1`,
    config
  );
  if (!rows || rows.length !== 1 || !rows[0][column]) {
    return send(res, 404, { error: "Documento não cadastrado para esta unidade." });
  }
  const url = await createSignedDocumentUrl(config, rows[0][column]);
  return send(res, 200, { url });
}

function toDatabaseRow(unit) {
  if (!unit || typeof unit !== "object") throw new Error("Dados da unidade inválidos.");
  if (!unit.id || !/^[0-9a-f-]{36}$/i.test(unit.id)) throw new Error("Identificador de unidade inválido.");
  const chassi = typeof unit.chassi === "string" ? unit.chassi.replace(/[^A-Z0-9]/gi, "").toUpperCase() : "";
  const renavam = typeof unit.renavam === "string" ? unit.renavam.replace(/\D/g, "") : "";
  const placa = typeof unit.placa === "string" ? unit.placa.replace(/[^A-Z0-9]/gi, "").toUpperCase() : "";
  const codigoDocumento = typeof unit.codigoDocumento === "string" ? unit.codigoDocumento.trim() : "";
  const codigoDocumentoTipo = typeof unit.codigoDocumentoTipo === "string" ? unit.codigoDocumentoTipo : "NF-e";
  const ufCompra = typeof unit.ufCompra === "string" ? unit.ufCompra.trim().toUpperCase() : "";
  const viagemNumero = typeof unit.viagemNumero === "string" ? unit.viagemNumero.trim() : "";
  const viagemData = typeof unit.viagemData === "string" ? unit.viagemData : "";
  const pedidoCodigo = typeof unit.pedidoCodigo === "string" ? unit.pedidoCodigo.trim() : "";
  if (typeof unit.modelo !== "string" || !unit.modelo.trim() || chassi.length < 5 || !unit.status || !ALLOWED_STATUSES.has(unit.status)) {
    throw new Error("Preencha modelo, chassi e status válidos.");
  }
  if (chassi.length > 40 || renavam.length > 20 || placa.length > 10 || pedidoCodigo.length > 20 || codigoDocumento.length > 2000 || viagemNumero.length > 40) {
    throw new Error("Chassi, Renavam, placa, viagem, código do pedido ou código do documento excede o limite permitido.");
  }
  const parsedViagemData = viagemData ? new Date(`${viagemData}T00:00:00.000Z`) : null;
  if ((viagemNumero && !viagemData)
    || (viagemData && (!/^\d{4}-\d{2}-\d{2}$/.test(viagemData)
      || Number.isNaN(parsedViagemData.getTime())
      || parsedViagemData.toISOString().slice(0, 10) !== viagemData))) {
    throw new Error("Informe um número e uma data válidos para a viagem.");
  }
  if (!["NF-e", "CRLV"].includes(codigoDocumentoTipo) || (ufCompra && !/^[A-Z]{2}$/.test(ufCompra))) {
    throw new Error("Tipo de código ou UF da loja inválidos.");
  }
  if (unit.status === "Vendida" && (!unit.dataVenda || (!unit.cliente && !unit.loja))) {
    throw new Error("Informe a data da venda e o cliente ou a loja.");
  }
  if (unit.status === "Entregue" && !unit.dataEntrega) throw new Error("Informe a data da entrega.");
  for (const path of [unit.notaFiscalPath, unit.crlvPath]) {
    if (path && (typeof path !== "string" || !path.startsWith(`${unit.id}/`) || path.includes(".."))) {
      throw new Error("Caminho de documento inválido.");
    }
  }
  return {
    id: unit.id,
    modelo_id: unit.modeloId || null,
    modelo: unit.modelo,
    cor: unit.cor || "",
    ano: unit.ano || "",
    chassi,
    renavam,
    placa,
    status: unit.status,
    pedido_codigo: pedidoCodigo,
    entrega_anterior: unit.entregaAnterior && typeof unit.entregaAnterior === "object" ? unit.entregaAnterior : null,
    numero_nota: unit.numeroNota || "",
    comprador: unit.comprador || "",
    concessionaria: unit.concessionaria || "",
    cidade_compra: unit.cidadeCompra || "",
    uf_compra: ufCompra,
    viagem_numero: viagemNumero,
    viagem_data: viagemData || null,
    codigo_documento_tipo: codigoDocumentoTipo,
    codigo_documento: codigoDocumento,
    data_faturamento: unit.dataFaturamento || null,
    data_recebimento: unit.dataRecebimento || null,
    cliente: unit.cliente || "",
    loja: unit.loja || "",
    cidade_destino: unit.cidadeDestino || "",
    data_venda: unit.dataVenda || null,
    data_entrega: unit.dataEntrega || null,
    ...(unit.createdAt ? { created_at: unit.createdAt } : {}),
    nota_fiscal_path: unit.notaFiscalPath || "",
    crlv_path: unit.crlvPath || "",
    historico: Array.isArray(unit.historico) ? unit.historico.slice(-100) : [],
    updated_at: new Date().toISOString()
  };
}

function fromDatabaseRow(row) {
  return {
    id: row.id,
    modeloId: row.modelo_id,
    modelo: row.modelo,
    cor: row.cor,
    ano: row.ano,
    chassi: row.chassi,
    renavam: row.renavam || "",
    placa: row.placa,
    status: row.status,
    pedidoCodigo: row.pedido_codigo || "",
    entregaAnterior: row.entrega_anterior || null,
    numeroNota: row.numero_nota,
    comprador: row.comprador,
    concessionaria: row.concessionaria,
    cidadeCompra: row.cidade_compra,
    ufCompra: row.uf_compra || "",
    viagemNumero: row.viagem_numero || "",
    viagemData: row.viagem_data || "",
    codigoDocumentoTipo: row.codigo_documento_tipo || "NF-e",
    codigoDocumento: row.codigo_documento || "",
    dataFaturamento: row.data_faturamento,
    dataRecebimento: row.data_recebimento,
    cliente: row.cliente,
    loja: row.loja,
    cidadeDestino: row.cidade_destino,
    dataVenda: row.data_venda,
    dataEntrega: row.data_entrega,
    createdAt: row.created_at || "",
    notaFiscalPath: row.nota_fiscal_path,
    crlvPath: row.crlv_path,
    historico: row.historico || []
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    const config = getConfig();

    if (req.method === "GET" && req.query.consulta) {
      return await searchDocuments(req, res, config);
    }
    if (req.method === "GET" && req.query.documento) {
      return await getAdminDocument(req, res, config);
    }
    if (req.method === "POST" && req.query.upload === "1") {
      return await uploadPrivateDocument(req, res, config);
    }

    if (!isAdmin(req)) return send(res, 401, { error: "Acesso administrativo não autorizado." });

    if (req.method === "GET") {
      const rows = await databaseRequest("unidades_motos?select=*&order=created_at.desc", config);
      return send(res, 200, { unidades: rows.map(fromDatabaseRow) });
    }

    if (req.method === "POST") {
      const submittedUnits = req.body && Array.isArray(req.body.unidades)
        ? req.body.unidades
        : [req.body && req.body.unidade];
      if (!submittedUnits.length || submittedUnits.length > 500 || submittedUnits.some(unit => !unit)) {
        return send(res, 400, { error: "Informe entre 1 e 500 unidades válidas." });
      }
      const rows = submittedUnits.map(toDatabaseRow);
      if (new Set(rows.map(row => row.id)).size !== rows.length) {
        return send(res, 400, { error: "A lista contém unidades duplicadas." });
      }
      await databaseRequest("unidades_motos?on_conflict=id", config, {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(rows)
      });
      return send(res, 200, { ok: true });
    }

    if (req.method === "DELETE") {
      const id = String(req.query.id || "");
      if (!/^[0-9a-f-]{36}$/i.test(id)) return send(res, 400, { error: "Identificador inválido." });
      const units = await databaseRequest(
        `unidades_motos?select=id,status,pedido_codigo&id=eq.${encodeURIComponent(id)}&limit=1`,
        config
      );
      if (!units.length) return send(res, 404, { error: "Moto não encontrada." });
      const unit = units[0];
      const orders = await databaseRequest("pedidos?select=unidades_entregas", config);
      const linkedToOrder = orders.some(order =>
        Array.isArray(order.unidades_entregas) && order.unidades_entregas.some(delivery => delivery.unitId === id)
      );
      if (!["Comprada", "Recebida", "Disponível"].includes(unit.status) || unit.pedido_codigo || linkedToOrder) {
        return send(res, 409, { error: "Só é possível excluir motos ainda não vendidas, entregues ou vinculadas a pedidos." });
      }
      await databaseRequest(`unidades_motos?id=eq.${encodeURIComponent(id)}`, config, { method: "DELETE" });
      return send(res, 200, { ok: true });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return send(res, 405, { error: "Método não permitido." });
  } catch (error) {
    console.error("API de unidades:", error);
    const configurationMissing = error.message && error.message.startsWith("Configure SUPABASE_URL");
    return send(res, configurationMissing ? 503 : 500, {
      error: error.message || "Erro interno ao processar a solicitação."
    });
  }
};
