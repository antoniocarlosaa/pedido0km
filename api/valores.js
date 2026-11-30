const crypto = require("node:crypto");
const adminFailures = new Map();

function send(res, status, body) {
  res.status(status).json(body);
}

function getConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("A integração segura de valores não está configurada no servidor.");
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
    for (const [ip, times] of adminFailures) {
      const active = times.filter(time => time > now - 60_000);
      if (active.length) adminFailures.set(ip, active);
      else adminFailures.delete(ip);
    }
    if (adminFailures.size >= 5000) return false;
  }
  if (recentFailures.length >= 15 || !expected || typeof supplied !== "string") return false;
  const expectedBuffer = Buffer.from(expected);
  const suppliedBuffer = Buffer.from(supplied);
  const valid = expectedBuffer.length === suppliedBuffer.length
    && crypto.timingSafeEqual(expectedBuffer, suppliedBuffer);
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

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (!isAdmin(req)) return send(res, 401, { error: "Acesso administrativo não autorizado." });
    const config = getConfig();

    if (req.method === "GET") {
      const prices = await databaseRequest("precos_motos?select=modelo_id,preco_cliente_final", config);
      return send(res, 200, { valores: prices });
    }

    if (req.method === "POST") {
      const modelId = req.body && req.body.modeloId;
      const price = Number(req.body && req.body.precoClienteFinal);
      if (typeof modelId !== "string" || !modelId.trim() || modelId.length > 100
        || !Number.isFinite(price) || price < 0) {
        return send(res, 400, { error: "Modelo ou preço para cliente final inválido." });
      }

      await databaseRequest("precos_motos?on_conflict=modelo_id", config, {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          modelo_id: modelId,
          preco_cliente_final: price,
          updated_at: new Date().toISOString()
        })
      });
      return send(res, 200, { ok: true });
    }

    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Método não permitido." });
  } catch (error) {
    console.error("API de valores internos:", error);
    return send(res, 500, { error: error.message || "Erro interno ao processar a solicitação." });
  }
};
