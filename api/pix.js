const crypto = require("node:crypto");

const adminFailures = new Map();

function send(res, status, body) {
  res.status(status).json(body);
}

function getConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    const error = new Error("A sincronização segura dos dados PIX não está configurada no servidor.");
    error.status = 503;
    throw error;
  }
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
    for (const [ip, failures] of adminFailures) {
      const active = failures.filter(time => time > now - 60_000);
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
    if (req.method === "GET") {
      const config = getConfig();
      const rows = await databaseRequest(
        "checkout_pix?select=pix_key,pix_bank,pix_beneficiary&id=eq.1&limit=1",
        config
      );
      const pix = rows && rows[0] ? rows[0] : {};
      return send(res, 200, {
        pixKey: pix.pix_key || "",
        pixBank: pix.pix_bank || "",
        pixBeneficiary: pix.pix_beneficiary || ""
      });
    }

    if (req.method === "POST") {
      if (!isAdmin(req)) return send(res, 401, { error: "Acesso administrativo não autorizado." });
      const config = getConfig();
      const body = req.body || {};
      const pixKey = typeof body.pixKey === "string" ? body.pixKey.trim() : null;
      const pixBank = typeof body.pixBank === "string" ? body.pixBank.trim() : null;
      const pixBeneficiary = typeof body.pixBeneficiary === "string" ? body.pixBeneficiary.trim() : null;
      const values = [pixKey, pixBank, pixBeneficiary];

      if (values.some(value => value === null)
        || pixKey.length > 200
        || pixBank.length > 120
        || pixBeneficiary.length > 200
        || (values.some(Boolean) && !values.every(Boolean))) {
        return send(res, 400, { error: "Preencha corretamente a chave PIX, o banco e o nome do favorecido." });
      }

      await databaseRequest("checkout_pix?on_conflict=id", config, {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify({
          id: 1,
          pix_key: pixKey,
          pix_bank: pixBank,
          pix_beneficiary: pixBeneficiary,
          updated_at: new Date().toISOString()
        })
      });
      return send(res, 200, { ok: true });
    }

    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Método não permitido." });
  } catch (error) {
    console.error("API de dados PIX:", error);
    return send(res, error.status || 500, { error: error.message || "Erro interno ao processar a solicitação." });
  }
};
