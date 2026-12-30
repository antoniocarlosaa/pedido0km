/**
 * ============================================================================
 * CATÁLOGO DIGITAL DE MOTOS 0 KM PARA LOJISTAS (B2B)
 * Sistema de navegação, pedido de atacado e gestão administrativa
 * ============================================================================
 */

// ============================================================================
// DADOS INICIAIS (MOTOS 0 KM COM ATÉ 6 FOTOS E VALORES EM DUAS PARTES)
// ============================================================================
const DEFAULT_MOTOS = [
  {
    id: "moto-cg-160-titan-2025",
    nome: "CG 160 Titan",
    marca: "Honda",
    categoria: "Street",
    ano: "2025/2025",
    cilindrada: "162.7 cc",
    precoParaFaturar: 16890.00,
    precoFaturado: 19490.00,
    disponibilidade: "Pronta Entrega",
    destaque: true,
    cores: ["Vermelho Metálico", "Azul Perolizado", "Prata Fosco"],
    specs: {
      motor: "OHC, Monocilíndrico 4T, arrefecido a ar",
      potencia: "14,9 cv a 8.000 rpm (Gasolina) / 15,1 cv (Etanol)",
      transmissao: "5 velocidades",
      partida: "Elétrica",
      tanque: "16,1 litros",
      freios: "CBS (Disco dianteiro 240mm / Tambor traseiro 130mm)",
      peso: "117 kg",
      combustivel: "FlexOne (Gasolina / Etanol)"
    },
    photos: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-cb-300f-twister-2025",
    nome: "CB 300F Twister ABS",
    marca: "Honda",
    categoria: "Street",
    ano: "2025/2025",
    cilindrada: "293.5 cc",
    precoParaFaturar: 22400.00,
    precoFaturado: 25900.00,
    disponibilidade: "Pronta Entrega",
    destaque: true,
    cores: ["Vermelho", "Dourado Metálico", "Cinza Fosco"],
    specs: {
      motor: "OHC, 4 válvulas, Monocilíndrico 4T",
      potencia: "24,5 cv a 7.500 rpm (Gas) / 24,7 cv (Etanol)",
      transmissao: "6 velocidades c/ Embreagem Deslizante e Assistida",
      partida: "Elétrica",
      tanque: "14,1 litros",
      freios: "ABS de duplo canal com discos em ambas as rodas",
      peso: "139 kg",
      combustivel: "FlexOne"
    },
    photos: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-pcx-160-abs-2025",
    nome: "PCX 160 ABS",
    marca: "Honda",
    categoria: "Scooter",
    ano: "2025/2025",
    cilindrada: "156.9 cc",
    precoParaFaturar: 18500.00,
    precoFaturado: 20900.00,
    disponibilidade: "Pronta Entrega",
    destaque: true,
    cores: ["Branco Perolizado", "Azul Metálico", "Cinza Fosco"],
    specs: {
      motor: "eSP+, 4 válvulas, 4T arrefecimento líquido",
      potencia: "16,0 cv a 8.500 rpm",
      transmissao: "Automática contínua V-Matic (CVT)",
      partida: "Elétrica (Sistema Idling Stop)",
      tanque: "8,0 litros + Bagageiro 30L",
      freios: "ABS dianteiro / Disco traseiro com HSTC (Controle Tração)",
      peso: "126 kg",
      combustivel: "Gasolina"
    },
    photos: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-nxr-160-bros-2025",
    nome: "NXR 160 Bros ESDD",
    marca: "Honda",
    categoria: "Trail",
    ano: "2025/2025",
    cilindrada: "162.7 cc",
    precoParaFaturar: 19200.00,
    precoFaturado: 21990.00,
    disponibilidade: "Poucas Unidades",
    destaque: false,
    cores: ["Vermelho", "Preto Fosco c/ Faixas", "Branco"],
    specs: {
      motor: "OHC, Monocilíndrico 4T 162.7cc",
      potencia: "14,5 cv a 8.500 rpm (Gas) / 14,7 cv (Etanol)",
      transmissao: "5 velocidades",
      partida: "Elétrica",
      tanque: "12,0 litros",
      freios: "CBS com disco dianteiro e traseiro",
      peso: "122 kg",
      combustivel: "FlexOne"
    },
    photos: [
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-xre-300-sahara-2025",
    nome: "XRE 300 Sahara ABS",
    marca: "Honda",
    categoria: "Trail",
    ano: "2025/2025",
    cilindrada: "293.5 cc",
    precoParaFaturar: 27800.00,
    precoFaturado: 31490.00,
    disponibilidade: "Sob Encomenda",
    destaque: true,
    cores: ["Cinza Metálico", "Vermelho Rally", "Bege Aventura"],
    specs: {
      motor: "OHC, 4V, arrefecimento a ar com radiador de óleo",
      potencia: "24,8 cv a 7.500 rpm (Gas) / 25,2 cv (Etanol)",
      transmissao: "6 marchas com embreagem assistida e deslizante",
      partida: "Elétrica",
      tanque: "13,8 litros",
      freios: "ABS com discos dianteiro e traseiro",
      peso: "147 kg",
      combustivel: "FlexOne"
    },
    photos: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-pop-110i-es-2025",
    nome: "Pop 110i ES",
    marca: "Honda",
    categoria: "Ciclomotores",
    ano: "2025/2025",
    cilindrada: "109.1 cc",
    precoParaFaturar: 8990.00,
    precoFaturado: 10490.00,
    disponibilidade: "Pronta Entrega",
    destaque: true,
    cores: ["Vermelha", "Branca", "Preta"],
    specs: {
      motor: "OHC, Monocilíndrico 4T 109.1cc",
      potencia: "8,43 cv a 7.250 rpm",
      transmissao: "4 marchas (embreagem semiautomática)",
      partida: "Elétrica e Pedal",
      tanque: "4,2 litros",
      freios: "CBS com tambores 110mm",
      peso: "87 kg",
      combustivel: "Gasolina"
    },
    photos: [
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-elite-125-2025",
    nome: "Elite 125",
    marca: "Honda",
    categoria: "Scooter",
    ano: "2025/2025",
    cilindrada: "123.9 cc",
    precoParaFaturar: 12300.00,
    precoFaturado: 14290.00,
    disponibilidade: "Pronta Entrega",
    destaque: false,
    cores: ["Prata Metálico", "Vermelho", "Branco"],
    specs: {
      motor: "OHC 4 tempos, injeção eletrônica PGM-FI",
      potencia: "8,34 cv a 7.500 rpm",
      transmissao: "Automática CVT",
      partida: "Elétrica",
      tanque: "6,4 litros",
      freios: "CBS (Disco dianteiro / Tambor traseiro)",
      peso: "104 kg",
      combustivel: "Gasolina"
    },
    photos: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80"
    ]
  },
  {
    id: "moto-cb-500x-nx500-2025",
    nome: "CB 500X / NX500",
    marca: "Honda",
    categoria: "Sport",
    ano: "2025/2025",
    cilindrada: "471 cc",
    precoParaFaturar: 41500.00,
    precoFaturado: 46900.00,
    disponibilidade: "Poucas Unidades",
    destaque: true,
    cores: ["Vermelho Grand Prix", "Preto Fosco", "Branco Pérola"],
    specs: {
      motor: "Dois cilindros paralelos, DOHC 8V, 471cc",
      potencia: "50,4 cv a 8.500 rpm",
      transmissao: "6 velocidades c/ embreagem deslizante",
      partida: "Elétrica",
      tanque: "17,7 litros",
      freios: "ABS de dois canais, duplo disco dianteiro invertido",
      peso: "199 kg",
      combustivel: "Gasolina"
    },
    photos: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981420-bf82449a5b3a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558980664-3a031cf67ea8?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&w=1000&q=80"
    ]
  }
];

// Configuração padrão de fallback para o Supabase (pode ser preenchida aqui ou no Painel Admin)
const DEFAULT_SUPABASE_CONFIG = {
  url: "https://uaesmywrefkqlqdnubvl.supabase.co",
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVhZXNteXdyZWZrcWxxZG51YnZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU2MDQ0NzQsImV4cCI6MjExMTE4MDQ3NH0.GGhlRwGNCUBbdDLKu6geAHteq-Zwi7lxmBelrnasWq0"
};

// ============================================================================
// GERENCIADOR DE ESTADO LOCAL (LOCALSTORAGE)
// ============================================================================
const Storage = {
  getMotos() {
    const data = localStorage.getItem("b2b_catalogo_motos");
    if (!data) {
      localStorage.setItem("b2b_catalogo_motos", JSON.stringify(DEFAULT_MOTOS));
      return DEFAULT_MOTOS;
    }
    try {
      return JSON.parse(data);
    } catch (e) {
      return DEFAULT_MOTOS;
    }
  },
  saveMotos(motos) {
    localStorage.setItem("b2b_catalogo_motos", JSON.stringify(motos));
  },
  getCart() {
    const data = localStorage.getItem("b2b_catalogo_cart");
    return data ? JSON.parse(data) : [];
  },
  saveCart(cart) {
    localStorage.setItem("b2b_catalogo_cart", JSON.stringify(cart));
  },
  getOrders() {
    const data = localStorage.getItem("b2b_catalogo_orders");
    return data ? JSON.parse(data) : [];
  },
  saveOrders(orders) {
    localStorage.setItem("b2b_catalogo_orders", JSON.stringify(orders));
  },
  getUnidades() {
    const data = localStorage.getItem("b2b_catalogo_unidades");
    return data ? JSON.parse(data) : [];
  },
  saveUnidades(unidades) {
    localStorage.setItem("b2b_catalogo_unidades", JSON.stringify(unidades));
  },
  getRetailPrices() {
    const data = localStorage.getItem("b2b_catalogo_valores_internos");
    return data ? JSON.parse(data) : {};
  },
  saveRetailPrices(prices) {
    localStorage.setItem("b2b_catalogo_valores_internos", JSON.stringify(prices));
  },
  getConfig() {
    const data = localStorage.getItem("b2b_catalogo_config");
    let parsed = {};
    if (data) {
      try { parsed = JSON.parse(data); } catch (e) { parsed = {}; }
    }
    return {
      whatsappNumber: parsed.whatsappNumber || "5598988888888",
      catalogTitle: parsed.catalogTitle || "REI DAS MOTOS 0KM",
      tabelaTitulo: parsed.tabelaTitulo || "",
      pixKey: parsed.pixKey || "",
      pixBank: parsed.pixBank || "",
      pixBeneficiary: parsed.pixBeneficiary || "",
      adminPin: parsed.adminPin || "admin123",
      adminPinHash: parsed.adminPinHash || "",
      supabaseUrl: parsed.supabaseUrl || DEFAULT_SUPABASE_CONFIG.url || "",
      supabaseKey: parsed.supabaseKey || DEFAULT_SUPABASE_CONFIG.key || ""
    };
  },
  saveConfig(config) {
    localStorage.setItem("b2b_catalogo_config", JSON.stringify(config));
  }
};

// ============================================================================
// ESTADO GLOBAL DA APLICAÇÃO
// ============================================================================
let state = {
  motos: Storage.getMotos(),
  unidades: Storage.getUnidades(),
  retailPrices: {},
  retailPricesLoaded: false,
  cart: Storage.getCart(),
  orders: Storage.getOrders(),
  config: Storage.getConfig(),
  filters: {
    search: "",
    disponibilidade: "todos",
    sortBy: "destaques"
  },
  currentModalMoto: null,
  currentModalPhotoIndex: 0,
  currentModalColor: "",
  cardSelections: {}, // guarda { tipoCompra, cor } por moto no catálogo
  photoZoom: { motoId: null, photos: [], index: 0, zoomed: false },
  priceModeDetailed: true, // exibe tanto preço para faturar quanto faturado
  isAdminLoggedIn: false,
  adminPin: "",
  pixConfigLoading: true,
  pixConfigLoadError: "",
  editingMotoPhotoList: [] // armazena as até 6 fotos durante o modal de edição
};
let inventorySyncPromise = Promise.resolve();
let inventorySyncFailureMessage = "";
let documentScannerStream = null;
let documentScannerFrame = 0;
let documentScannerBusy = false;
let documentScannerTargetRow = null;

// Formatação Monetária BRL
const formatMoney = (val) => {
  return Number(val || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};

function parsePriceInput(value) {
  let normalized = String(value || "").trim().replace(/[^\d,.-]/g, "");
  if (!normalized) return NaN;

  if (normalized.includes(",")) {
    normalized = normalized.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(normalized)) {
    normalized = normalized.replace(/\./g, "");
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function formatPriceInput(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed)
    ? parsed.toLocaleString("pt-BR", { maximumFractionDigits: 2 })
    : "";
}

function uppercaseText(value) {
  return String(value || "").trim().toLocaleUpperCase("pt-BR");
}

// Badge de disponibilidade
const getAvailabilityBadge = (status) => {
  switch (status) {
    case "Pronta Entrega":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Pronta Entrega
      </span>`;
    case "Poucas Unidades":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
        <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Poucas Unidades
      </span>`;
    case "Sob Reserva":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-orange-50 text-orange-800 border border-orange-200">
        <span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Sob Reserva
      </span>`;
    case "Disponível para pedidos":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Disponível para pedidos
      </span>`;
    case "Sob Encomenda":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
        <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Sob Encomenda
      </span>`;
    case "Esgotado":
    case "Indisponível":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
        <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span> ${status}
      </span>`;
    default:
      return `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">${status}</span>`;
  }
};

const COLOR_AVAILABILITY_STATUSES = ["Disponível", "Disponível para pedidos", "Sob Reserva", "Esgotado", "Indisponível"];
const ORDERABLE_COLOR_STATUSES = new Set(["Disponível", "Disponível para pedidos"]);
const ADVANCE_THRESHOLD = 35000;
const ADVANCE_RATE = 0.5;
const MOTO_TAG_STYLES = {
  "Lançamento": { icon: "sparkles", classes: "bg-[#111111] text-gold-300 border border-gold-500/60" },
  "Muito Procurada": { icon: "flame", classes: "bg-gold-500 text-[#111111]" },
  "Mais Vendida": { icon: "trending-up", classes: "bg-[#111111] text-white" },
  "Promoção": { icon: "tag", classes: "bg-gold-600 text-white" }
};

function getColorSwatchHex(colorName) {
  const c = String(colorName || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (c.includes("vermelh")) return "#dc2626";
  if (c.includes("preto") || c.includes("preta") || c.includes("grafite")) return "#171717";
  if (c.includes("branc")) return "#ffffff";
  if (c.includes("prata")) return "#cbd5e1";
  if (c.includes("cinza")) return "#6b7280";
  if (c.includes("azul")) return "#2563eb";
  if (c.includes("dourad") || c.includes("ouro")) return "#c59b27";
  if (c.includes("bege") || c.includes("areia") || c.includes("champagne")) return "#d6c5a3";
  if (c.includes("verde")) return "#16a34a";
  if (c.includes("roxo") || c.includes("roxa")) return "#7c3aed";
  if (c.includes("amarel")) return "#eab308";
  if (c.includes("laranj")) return "#ea580c";
  if (c.includes("marrom")) return "#78350f";
  return "#a3a3a3";
}

function getCardAvailableColors(moto) {
  const colors = Array.isArray(moto.cores) && moto.cores.length ? moto.cores : ["Padrão"];
  return colors.filter(cor => ORDERABLE_COLOR_STATUSES.has(getMotoColorAvailability(moto, cor)));
}

function getCardSelection(moto) {
  if (!state.cardSelections[moto.id]) {
    const availableColors = getCardAvailableColors(moto);
    state.cardSelections[moto.id] = {
      tipoCompra: "Pra faturar",
      cor: availableColors.length === 1 ? availableColors[0] : ""
    };
  }
  const sel = state.cardSelections[moto.id];
  if (sel.cor && !ORDERABLE_COLOR_STATUSES.has(getMotoColorAvailability(moto, sel.cor))) {
    sel.cor = "";
  }
  return sel;
}

function getUnitPriceByType(moto, tipoCompra) {
  return tipoCompra === "Já faturada"
    ? (Number(moto.precoFaturado) || 0)
    : (Number(moto.precoParaFaturar) || 0);
}

function getOrderAdvanceSummary(items) {
  let totalUnits = 0;
  let totalValor = 0;
  let immediateAmount = 0;
  let immediateCount = 0;
  let advanceAmount = 0;
  let advanceCount = 0;

  (items || []).forEach(item => {
    const qty = Number(item.quantidade) || 0;
    const unitPrice = Number(item.precoUnitario) || 0;
    const subtotal = qty * unitPrice;
    const tipoCompra = item.tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
    totalUnits += qty;
    totalValor += subtotal;

    if (unitPrice > ADVANCE_THRESHOLD) {
      if (tipoCompra === "Pra faturar") {
        immediateAmount += subtotal;
        immediateCount += qty;
      } else {
        advanceAmount += subtotal * ADVANCE_RATE;
        advanceCount += qty;
      }
    }
  });

  const suggestedNowAmount = immediateAmount + advanceAmount;

  return {
    totalUnits,
    totalValor,
    immediateAmount,
    immediateCount,
    advanceAmount,
    advanceCount,
    suggestedNowAmount,
    remainingAmount: Math.max(0, totalValor - suggestedNowAmount),
    hasImmediateNotice: immediateAmount > 0,
    hasAdvance50Notice: advanceAmount > 0,
    hasAdvanceRequired: immediateAmount > 0 || advanceAmount > 0
  };
}

function getMotoTag(moto) {
  if (moto.tag && Object.prototype.hasOwnProperty.call(MOTO_TAG_STYLES, moto.tag)) return moto.tag;
  return moto.destaque ? "Promoção" : "";
}

function renderMotoTag(tag, positionClasses = "") {
  const style = MOTO_TAG_STYLES[tag];
  if (!style) return "";
  return `<span class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${style.classes} ${positionClasses}">
    <i data-lucide="${style.icon}" class="h-2.5 w-2.5"></i>${escapeHtml(tag)}
  </span>`;
}

function normalizeMotoColor(color) {
  return String(color || "").trim().toLocaleUpperCase("pt-BR");
}

function getMotoColorAvailability(moto, color) {
  if (moto.disponibilidade === "Sob Reserva") return "Sob Reserva";
  const savedStatuses = Object.entries(moto.disponibilidadeCores || {});
  const savedStatus = savedStatuses.find(([savedColor]) => normalizeMotoColor(savedColor) === normalizeMotoColor(color));
  if (savedStatus && COLOR_AVAILABILITY_STATUSES.includes(savedStatus[1])) return savedStatus[1];
  if (["Esgotado", "Indisponível"].includes(moto.disponibilidade)) return "Indisponível";
  if (["Disponível para pedidos", "Sob Encomenda"].includes(moto.disponibilidade)) return "Disponível para pedidos";
  return "Disponível";
}

function hasAvailableMotoColor(moto) {
  if (moto.disponibilidade === "Sob Reserva") return false;
  return getCardAvailableColors(moto).length > 0;
}

function setCardPurchaseType(motoId, tipoCompra) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;
  const sel = getCardSelection(moto);
  sel.tipoCompra = tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
  renderCatalog();
}

function setCardColor(motoId, color) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;
  if (!ORDERABLE_COLOR_STATUSES.has(getMotoColorAvailability(moto, color))) return;
  const sel = getCardSelection(moto);
  sel.cor = color;
  renderCatalog();
}

function handleCardOrderAction(motoId, openCartAfter = false) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;
  if (!hasAvailableMotoColor(moto)) {
    showToast("Não há cores disponíveis para este modelo.");
    return;
  }

  const sel = getCardSelection(moto);
  if (!sel.cor) {
    const colorBox = document.getElementById(`cardColors-${motoId}`);
    const hintEl = document.getElementById(`cardHint-${motoId}`);
    if (colorBox) {
      colorBox.classList.remove("needs-selection");
      void colorBox.offsetWidth;
      colorBox.classList.add("needs-selection");
    }
    if (hintEl) {
      hintEl.textContent = "Escolha uma cor disponível acima para continuar.";
      hintEl.className = "text-[11px] font-bold text-gold-700 mt-1";
    }
    showToast("Escolha a cor desejada antes de pedir.");
    return;
  }

  const added = addToCart(moto, 1, sel.cor, sel.tipoCompra);
  if (added && openCartAfter) {
    openCart();
  }
}

// ============================================================================
// RENDERIZAÇÃO DA VITRINE DE MOTOS (ESTILO LIMPO DA REFERÊNCIA)
// ============================================================================
function renderCatalog() {
  const container = document.getElementById("motosGrid");
  const emptyState = document.getElementById("emptyCatalogState");
  const countText = document.getElementById("filteredCountText");
  if (!container || !emptyState || !countText) return;

  // Filtragem
  let list = state.motos.filter(moto => {
    if (state.filters.disponibilidade !== "todos") {
      const slug = String(moto.disponibilidade || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "_");
      if (slug !== state.filters.disponibilidade) return false;
    }
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      const matchName = (moto.nome || "").toLowerCase().includes(q);
      const matchBrand = (moto.marca || "").toLowerCase().includes(q);
      const matchCat = (moto.categoria || "").toLowerCase().includes(q);
      const matchCc = (moto.cilindrada || "").toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCat && !matchCc) return false;
    }
    return true;
  });

  // Ordenação
  list.sort((a, b) => {
    if (state.filters.sortBy === "destaques") {
      if (getMotoTag(a) && !getMotoTag(b)) return -1;
      if (!getMotoTag(a) && getMotoTag(b)) return 1;
      return 0;
    }
    if (state.filters.sortBy === "menor_preco") {
      return a.precoFaturado - b.precoFaturado;
    }
    if (state.filters.sortBy === "maior_preco") {
      return b.precoFaturado - a.precoFaturado;
    }
    if (state.filters.sortBy === "cilindrada") {
      const ccA = parseDisplacement(a.cilindrada) || 0;
      const ccB = parseDisplacement(b.cilindrada) || 0;
      return ccB - ccA;
    }
    if (state.filters.sortBy === "nome") {
      return a.nome.localeCompare(b.nome);
    }
    return 0;
  });

  countText.textContent = `${list.length} modelo${list.length !== 1 ? "s" : ""}`;

  if (list.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  container.innerHTML = list.map(moto => {
    const mainPhoto = (moto.photos && moto.photos.length > 0) ? moto.photos[0] : "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80";
    const colors = Array.isArray(moto.cores) && moto.cores.length ? moto.cores : ["Padrão"];
    const canOrder = hasAvailableMotoColor(moto);
    const sel = getCardSelection(moto);
    const activePrice = getUnitPriceByType(moto, sel.tipoCompra);
    const requiresAdvance = activePrice > ADVANCE_THRESHOLD;
    const anyPriceOver30k = (Number(moto.precoParaFaturar) > ADVANCE_THRESHOLD) || (Number(moto.precoFaturado) > ADVANCE_THRESHOLD);
    const tag = getMotoTag(moto);

    const statusDotColor = ["Pronta Entrega", "Disponível para pedidos"].includes(moto.disponibilidade)
      ? "bg-emerald-500"
      : ["Poucas Unidades", "Sob Encomenda", "Sob Reserva"].includes(moto.disponibilidade)
        ? "bg-gold-500"
        : "bg-neutral-400";

    const colorsHtml = colors.map(cor => {
      const status = getMotoColorAvailability(moto, cor);
      const available = ORDERABLE_COLOR_STATUSES.has(status);
      const isSelected = sel.cor === cor;
      const hex = getColorSwatchHex(cor);
      const isLightSwatch = hex.toLowerCase() === "#ffffff" || hex.toLowerCase() === "#cbd5e1" || hex.toLowerCase() === "#d6c5a3";
      const safeMotoId = escapeHtml(moto.id);
      const safeColor = escapeHtml(cor);
      const subtitle = status === "Disponível para pedidos" ? " (ped.)" : (!available ? ` (${status.toLowerCase()})` : "");

      return `<button
        type="button"
        ${available ? "" : "disabled"}
        data-card-color-moto="${safeMotoId}"
        data-card-color="${safeColor}"
        aria-pressed="${isSelected}"
        title="${safeColor} · ${escapeHtml(status)}"
        class="color-pill-btn inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${isSelected ? "selected" : ""} ${!available ? "line-through" : ""}"
      >
        <span class="w-2.5 h-2.5 rounded-full shrink-0 ${isLightSwatch ? "border border-neutral-300" : ""}" style="background-color:${hex}"></span>
        <span class="truncate max-w-[120px]">${safeColor}${escapeHtml(subtitle)}</span>
      </button>`;
    }).join("");

    return `
      <article class="moto-card p-4 flex flex-col justify-between">
        <div>
          <!-- CABEÇALHO DO CARD (ESTILO DA REFERÊNCIA: TÍTULO COMPLETO + SUBTÍTULO) -->
          <div class="mb-1">
            <h3 class="font-display font-extrabold text-[15px] sm:text-base text-[#111111] uppercase tracking-tight leading-snug line-clamp-1" title="${escapeHtml(moto.nome)}">
              ${escapeHtml(moto.nome)}
            </h3>
            <p class="text-[11px] text-neutral-500 flex items-center gap-1.5 mt-0.5 flex-nowrap overflow-hidden">
              <span class="truncate">${escapeHtml(moto.categoria || moto.marca || "0 KM")}</span>
              <span class="text-neutral-300 shrink-0">•</span>
              <span class="inline-flex items-center gap-1 font-medium text-neutral-600 whitespace-nowrap shrink-0">
                <span class="w-1.5 h-1.5 rounded-full ${statusDotColor}"></span>
                ${escapeHtml(moto.disponibilidade)}
              </span>
            </p>
          </div>

          <!-- IMAGEM CLICÁVEL E AMPLIADA NO FUNDO BRANCO -->
          <div
            role="button"
            tabindex="0"
            onclick="openPhotoZoom('${escapeHtml(moto.id)}', 0)"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPhotoZoom('${escapeHtml(moto.id)}', 0);}"
            aria-label="Ampliar foto de ${escapeHtml(moto.nome)}"
            class="relative group/img bg-white h-48 sm:h-52 my-2 flex items-center justify-center overflow-hidden rounded-xl cursor-zoom-in border border-transparent hover:border-gold-200 transition"
          >
            ${tag ? renderMotoTag(tag, "absolute top-1.5 right-1.5 z-10") : ""}
            <img
              src="${mainPhoto}"
              alt="${escapeHtml(moto.nome)}"
              referrerpolicy="no-referrer"
              class="max-h-full w-full object-contain transition-transform duration-300 group-hover/img:scale-105"
              loading="lazy"
              onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80'"
            >
            <span class="pointer-events-none absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#111111]/80 text-gold-300 text-[10px] font-bold opacity-90 group-hover/img:opacity-100 transition">
              <i data-lucide="zoom-in" class="w-3 h-3"></i>
              <span>${Array.isArray(moto.photos) && moto.photos.length > 1 ? `${moto.photos.length} fotos` : "Ampliar"}</span>
            </span>
          </div>

          <!-- PREÇOS EM DESTAQUE: PRA FATURAR & JÁ FATURADA -->
          <div class="grid grid-cols-2 gap-2 mt-2">
            <button
              type="button"
              data-card-type-moto="${escapeHtml(moto.id)}"
              data-card-type="Pra faturar"
              class="price-box-faturar text-left rounded-xl px-2.5 py-2 cursor-pointer ${sel.tipoCompra === "Pra faturar" ? "active-price" : "opacity-80 hover:opacity-100"}"
            >
              <span class="block text-[10px] font-extrabold uppercase tracking-wide text-gold-800">Pra faturar</span>
              <span class="block font-display text-[14px] sm:text-[15px] font-extrabold text-[#111111] mt-0.5 leading-tight">${formatMoney(moto.precoParaFaturar)}</span>
            </button>

            <button
              type="button"
              data-card-type-moto="${escapeHtml(moto.id)}"
              data-card-type="Já faturada"
              class="price-box-faturada text-left rounded-xl px-2.5 py-2 cursor-pointer ${sel.tipoCompra === "Já faturada" ? "active-price" : "opacity-85 hover:opacity-100"}"
            >
              <span class="block text-[10px] font-extrabold uppercase tracking-wide text-gold-300">Já faturada</span>
              <span class="block font-display text-[14px] sm:text-[15px] font-extrabold text-white mt-0.5 leading-tight">${formatMoney(moto.precoFaturado)}</span>
            </button>
          </div>

          <!-- AVISO ORIENTATIVO: ACIMA DE R$ 35 MIL -->
          ${anyPriceOver30k ? `
            <div class="mt-2 px-2.5 py-1.5 rounded-xl border text-[10.5px] leading-snug flex items-start gap-1.5 ${requiresAdvance ? "bg-[#111111] border-gold-500 text-gold-200 font-semibold" : "bg-gold-50 border-gold-200 text-gold-800"}">
              <i data-lucide="info" class="w-3.5 h-3.5 shrink-0 mt-0.5 ${requiresAdvance ? "text-gold-400" : "text-gold-600"}"></i>
              <span>${requiresAdvance
                ? (sel.tipoCompra === "Pra faturar"
                  ? `Aviso: acima de 35 mil pra faturar, <strong class="text-white">pagamento imediato</strong>`
                  : `Aviso: p/ pagar na entrega, adiantar <strong class="text-white">50% (${formatMoney(activePrice * ADVANCE_RATE)})</strong>`)
                : `Aviso: acima de 35 mil (imediato pra faturar ou 50% já faturada na entrega)`
              }</span>
            </div>
          ` : ""}

          <!-- ESCOLHA DO TIPO DE COMPRA -->
          <div class="mt-3">
            <span class="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">Tipo de compra</span>
            <div class="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                data-card-type-moto="${escapeHtml(moto.id)}"
                data-card-type="Pra faturar"
                class="purchase-type-btn rounded-full py-1.5 px-2 text-[11px] font-bold text-center ${sel.tipoCompra === "Pra faturar" ? "active-faturar" : ""}"
              >
                Pra faturar no nome
              </button>
              <button
                type="button"
                data-card-type-moto="${escapeHtml(moto.id)}"
                data-card-type="Já faturada"
                class="purchase-type-btn rounded-full py-1.5 px-2 text-[11px] font-bold text-center ${sel.tipoCompra === "Já faturada" ? "active-faturada" : ""}"
              >
                Já faturada
              </button>
            </div>
          </div>

          <!-- CORES DISPONÍVEIS -->
          <div class="mt-3">
            <span class="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">Cores disponíveis</span>
            <div id="cardColors-${escapeHtml(moto.id)}" class="flex flex-wrap gap-1.5 p-0.5 border border-transparent transition">
              ${colorsHtml}
            </div>
            <p id="cardHint-${escapeHtml(moto.id)}" class="text-[11px] mt-1 ${sel.cor ? "text-neutral-500" : "text-neutral-400"}" aria-live="polite">
              ${!canOrder
                ? "Indisponível no momento."
                : sel.cor
                  ? `Cor: <strong class="text-[#111111]">${escapeHtml(sel.cor)}</strong>`
                  : "Selecione uma cor"}
            </p>
          </div>
        </div>

        <!-- BOTÕES DE AÇÃO EM PILL (ESTILO EXATO DA REFERÊNCIA) -->
        <div class="mt-3.5 space-y-2">
          <button
            type="button"
            onclick="handleCardOrderAction('${escapeHtml(moto.id)}', true)"
            ${canOrder ? "" : "disabled"}
            class="w-full py-2.5 px-4 btn-pill-primary text-xs sm:text-[13px] font-bold flex items-center justify-center gap-1.5"
          >
            <i data-lucide="${canOrder ? "shopping-bag" : "ban"}" class="w-3.5 h-3.5 ${canOrder ? "text-gold-400" : ""}"></i>
            <span>${canOrder ? "Fazer pedido" : "Indisponível"}</span>
          </button>

          <button
            type="button"
            onclick="handleCardOrderAction('${escapeHtml(moto.id)}', false)"
            ${canOrder ? "" : "disabled"}
            class="w-full py-2 px-4 btn-pill-gold text-xs font-bold flex items-center justify-center gap-1.5"
          >
            <i data-lucide="plus" class="w-3.5 h-3.5 text-gold-600"></i>
            <span>Acrescentar veículo</span>
          </button>
        </div>
      </article>
    `;
  }).join("");

  container.querySelectorAll("[data-card-type-moto]").forEach(btn => {
    btn.addEventListener("click", () => {
      setCardPurchaseType(btn.dataset.cardTypeMoto, btn.dataset.cardType);
    });
  });

  container.querySelectorAll("[data-card-color-moto]:not(:disabled)").forEach(btn => {
    btn.addEventListener("click", () => {
      setCardColor(btn.dataset.cardColorMoto, btn.dataset.cardColor);
    });
  });

  lucide.createIcons();
}

function renderCatalogColorAvailability() {
  return "";
}

// ============================================================================
// TÍTULO MENSAL DA TABELA NA HOME (CONFIGURÁVEL PELO ADMIN)
// ============================================================================
function renderHomeTabelaTitulo() {
  const banner = document.getElementById("homeTabelaTituloBanner");
  const textEl = document.getElementById("homeTabelaTituloText");
  if (!banner || !textEl) return;
  const titulo = String(state.config?.tabelaTitulo || "").trim();
  if (!titulo) {
    banner.classList.add("hidden");
    textEl.textContent = "";
    return;
  }
  textEl.textContent = titulo;
  banner.classList.remove("hidden");
}

// ============================================================================
// LIGHTBOX / ZOOM DE FOTOS DA MOTO (LEVE, SEM ESPECIFICAÇÕES)
// ============================================================================
function openPhotoZoom(motoId, startIndex = 0) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;
  const fallbackPhoto = "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80";
  const photos = (Array.isArray(moto.photos) && moto.photos.filter(Boolean).length > 0)
    ? moto.photos.filter(Boolean)
    : [fallbackPhoto];

  state.photoZoom = {
    motoId: moto.id,
    photos,
    index: Math.max(0, Math.min(startIndex, photos.length - 1)),
    zoomed: false
  };

  const titleEl = document.getElementById("photoZoomTitle");
  if (titleEl) titleEl.textContent = moto.nome;

  updatePhotoZoomView();

  const modal = document.getElementById("modalFotoZoom");
  if (modal) {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  }
  lucide.createIcons();
}

function updatePhotoZoomView() {
  const { photos, index, zoomed } = state.photoZoom;
  if (!photos || photos.length === 0) return;

  const img = document.getElementById("photoZoomImg");
  const counter = document.getElementById("photoZoomCounter");
  const prevBtn = document.getElementById("btnPhotoZoomPrev");
  const nextBtn = document.getElementById("btnPhotoZoomNext");
  const thumbs = document.getElementById("photoZoomThumbs");
  const zoomTxt = document.getElementById("txtPhotoZoomToggle");

  if (img) {
    img.src = photos[index];
    img.style.transform = zoomed ? "scale(1.85)" : "scale(1)";
    img.style.transformOrigin = "center center";
    img.classList.toggle("cursor-zoom-out", zoomed);
    img.classList.toggle("cursor-zoom-in", !zoomed);
    img.classList.toggle("max-h-[68vh]", !zoomed);
    img.classList.toggle("max-h-none", zoomed);
  }
  if (counter) counter.textContent = `${index + 1} / ${photos.length}`;
  if (zoomTxt) zoomTxt.textContent = zoomed ? "Reduzir" : "Zoom";

  const hasMultiple = photos.length > 1;
  if (prevBtn) prevBtn.classList.toggle("hidden", !hasMultiple);
  if (nextBtn) nextBtn.classList.toggle("hidden", !hasMultiple);

  if (thumbs) {
    thumbs.classList.toggle("hidden", !hasMultiple);
    if (hasMultiple) {
      thumbs.innerHTML = photos.map((url, i) => `
        <button type="button" onclick="setPhotoZoomIndex(${i})"
          class="w-14 h-12 rounded-lg overflow-hidden border-2 shrink-0 bg-white p-0.5 transition ${i === index ? "border-gold-500 shadow-sm" : "border-neutral-200 opacity-70 hover:opacity-100"}"
          aria-label="Ver foto ${i + 1}">
          <img src="${url}" referrerpolicy="no-referrer" alt="Miniatura ${i + 1}" class="w-full h-full object-contain">
        </button>
      `).join("");
    }
  }
}

function stepPhotoZoom(delta) {
  const { photos, index } = state.photoZoom;
  if (!photos || photos.length <= 1) return;
  state.photoZoom.index = (index + delta + photos.length) % photos.length;
  state.photoZoom.zoomed = false;
  updatePhotoZoomView();
}

function setPhotoZoomIndex(index) {
  const { photos } = state.photoZoom;
  if (!photos || !photos[index]) return;
  state.photoZoom.index = index;
  state.photoZoom.zoomed = false;
  updatePhotoZoomView();
}

function togglePhotoZoomScale() {
  state.photoZoom.zoomed = !state.photoZoom.zoomed;
  updatePhotoZoomView();
}

function closePhotoZoom() {
  const modal = document.getElementById("modalFotoZoom");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
  state.photoZoom.zoomed = false;
}

// ============================================================================
// MODAL DE DETALHES DA MOTOCICLETA (ATÉ 6 FOTOS, CORES E ESPECIFICAÇÕES)
// ============================================================================
function openMotoDetails(motoId) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;

  state.currentModalMoto = moto;
  state.currentModalPhotoIndex = 0;
  state.currentModalColor = "";

  // Preenche dados básicos
  document.getElementById("modalMarcaBadge").textContent = moto.marca;
  document.getElementById("modalDisponibilidadeBadge").innerHTML = getAvailabilityBadge(moto.disponibilidade);
  
  document.getElementById("modalNomeModelo").textContent = moto.nome;
  document.getElementById("modalAnoVersao").textContent = `Ano/Modelo ${moto.ano} • Cilindrada: ${moto.cilindrada} • 0 KM com NF`;

  // Preços B2B exibidos no catálogo
  document.getElementById("modalPrecoParaFaturar").textContent = formatMoney(moto.precoParaFaturar);
  document.getElementById("modalPrecoFaturado").textContent = formatMoney(moto.precoFaturado);
  
  const margem = moto.precoFaturado - moto.precoParaFaturar;
  document.getElementById("modalMargemValor").textContent = `+ ${formatMoney(margem)}`;

  // Tag exibida na vitrine
  const promoTag = document.getElementById("modalPromoTag");
  const tag = getMotoTag(moto);
  promoTag.innerHTML = renderMotoTag(tag);
  if (tag) {
    promoTag.classList.remove("hidden");
  } else {
    promoTag.classList.add("hidden");
  }

  // Quantidade resetada para 1
  document.getElementById("modalInputQty").value = 1;

  // Galeria de Fotos (Até 6 Fotos)
  renderModalGallery();

  // Seletor de Cores
  renderModalColors();
  updateModalColorSelection();

  // Especificações Técnicas
  renderModalSpecs();

  // Exibir Modal
  const modal = document.getElementById("modalDetalhes");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");

  lucide.createIcons();
}

function closeMotoDetails() {
  const modal = document.getElementById("modalDetalhes");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
  state.currentModalMoto = null;
}

// Renderiza a galeria de até 6 fotos no modal
function renderModalGallery() {
  const moto = state.currentModalMoto;
  const photos = (moto.photos && moto.photos.length > 0) ? moto.photos : ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80"];
  
  document.getElementById("modalTotalPhotos").textContent = photos.length;
  updateModalMainImage(0);

  const thumbsContainer = document.getElementById("modalThumbnailsContainer");
  thumbsContainer.innerHTML = photos.map((url, idx) => `
    <button 
      onclick="updateModalMainImage(${idx})" 
      class="photo-thumb-btn aspect-square bg-slate-100 rounded-xl overflow-hidden p-1 flex items-center justify-center ${idx === 0 ? 'active' : ''}"
      id="modalThumb-${idx}"
    >
      <img src="${url}" alt="Foto ${idx + 1}" class="w-full h-full object-contain rounded-lg" onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=200&q=80'">
    </button>
  `).join("");
}

function updateModalMainImage(idx) {
  const moto = state.currentModalMoto;
  if (!moto || !moto.photos || !moto.photos[idx]) return;

  state.currentModalPhotoIndex = idx;
  const mainImg = document.getElementById("modalMainImage");
  mainImg.src = moto.photos[idx];
  document.getElementById("modalCurrentPhotoIndex").textContent = idx + 1;

  // Atualizar visual da miniatura ativa
  document.querySelectorAll(".photo-thumb-btn").forEach((btn, i) => {
    if (i === idx) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// Renderiza botões de cores que podem ser adicionadas ao pedido
function renderModalColors() {
  const moto = state.currentModalMoto;
  const container = document.getElementById("modalColorsContainer");
  const colors = Array.isArray(moto.cores) && moto.cores.length ? moto.cores : ["Padrão"];
  container.innerHTML = colors.map(cor => {
    const status = getMotoColorAvailability(moto, cor);
    const available = ORDERABLE_COLOR_STATUSES.has(status);
    return `<button type="button" ${available ? "" : "disabled"} aria-pressed="${state.currentModalColor === cor}"
      class="color-badge-btn text-xs px-3 py-1.5 rounded-lg border ${available ? "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100" : "border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed"} ${state.currentModalColor === cor ? "selected" : ""}"
      data-color="${escapeHtml(cor)}">
      ${escapeHtml(cor)} <span class="ml-1 text-[10px]">${escapeHtml(status)}</span>
    </button>`;
  }).join("");
  container.querySelectorAll(".color-badge-btn:not(:disabled)").forEach(button => {
    button.addEventListener("click", () => selectModalColor(button.dataset.color));
  });
}

function updateModalColorSelection() {
  const moto = state.currentModalMoto;
  const addButton = document.getElementById("modalBtnAddToCart");
  const hint = document.getElementById("modalColorSelectionHint");
  const selectedColor = state.currentModalColor;
  const canAdd = Boolean(
    moto && selectedColor && ORDERABLE_COLOR_STATUSES.has(getMotoColorAvailability(moto, selectedColor))
  );

  addButton.disabled = !canAdd;
  addButton.classList.toggle("opacity-50", !canAdd);
  addButton.classList.toggle("cursor-not-allowed", !canAdd);
  hint.textContent = !hasAvailableMotoColor(moto)
    ? "Não há cores disponíveis para pedido neste modelo."
    : canAdd
      ? `Cor selecionada: ${selectedColor}${getMotoColorAvailability(moto, selectedColor) === "Disponível para pedidos" ? " (sob encomenda)" : ""}`
      : "Selecione a cor desejada antes de adicionar ao pedido.";
}

function selectModalColor(cor) {
  if (!state.currentModalMoto || !ORDERABLE_COLOR_STATUSES.has(getMotoColorAvailability(state.currentModalMoto, cor))) return;
  state.currentModalColor = cor;
  document.querySelectorAll(".color-badge-btn").forEach(btn => {
    const selected = btn.getAttribute("data-color") === cor;
    btn.setAttribute("aria-pressed", String(selected));
    if (selected) {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
  updateModalColorSelection();
}

// Renderiza especificações técnicas
function renderModalSpecs() {
  const moto = state.currentModalMoto;
  const container = document.getElementById("modalSpecsContainer");
  const specs = moto.specs || {};

  const items = [
    { icon: "cpu", label: "Motor", value: specs.motor || "Monocilíndrico 4T" },
    { icon: "zap", label: "Potência", value: specs.potencia || "-" },
    { icon: "git-commit", label: "Transmissão", value: specs.transmissao || "-" },
    { icon: "power", label: "Partida", value: specs.partida || "Elétrica" },
    { icon: "fuel", label: "Tanque", value: specs.tanque || "-" },
    { icon: "disc", label: "Freios", value: specs.freios || "-" },
    { icon: "scale", label: "Peso Seco", value: specs.peso || "-" },
    { icon: "droplets", label: "Combustível", value: specs.combustivel || "Gasolina" },
  ];

  container.innerHTML = items.map(item => `
    <div class="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between">
      <div class="flex items-center gap-1.5 text-slate-500 mb-1">
        <i data-lucide="${item.icon}" class="w-3.5 h-3.5 text-red-500"></i>
        <span class="font-bold uppercase tracking-wider text-[10px]">${item.label}</span>
      </div>
      <span class="font-semibold text-slate-800 text-xs">${item.value}</span>
    </div>
  `).join("");
}

// ============================================================================
// CARRINHO DE PEDIDOS (MEU PEDIDO)
// ============================================================================
function updateCartBadge() {
  const totalUnits = state.cart.reduce((sum, item) => sum + item.quantidade, 0);
  const badge = document.getElementById("cartCountBadge");
  const drawerCount = document.getElementById("cartDrawerCount");
  const mobileBadge = document.getElementById("mobileCartCountBadge");
  
  if (badge) badge.textContent = totalUnits;
  if (drawerCount) drawerCount.textContent = totalUnits;
  if (mobileBadge) mobileBadge.textContent = totalUnits;
}

function openCart() {
  updateCheckoutPricing();
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.remove("hidden");
  document.body.classList.add("overflow-hidden");
  lucide.createIcons();
}

function closeCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.add("hidden");
  document.body.classList.remove("overflow-hidden");
}

function addToCart(moto, quantidade = 1, cor = "", tipoCompra = "Pra faturar") {
  if (!moto) return false;
  if (!cor) {
    showToast("Selecione a cor desejada antes de adicionar ao pedido.");
    return false;
  }
  const chosenColor = cor;
  const normalizedTipo = tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
  const colorStatus = getMotoColorAvailability(moto, chosenColor);
  if (!ORDERABLE_COLOR_STATUSES.has(colorStatus)) {
    showToast(`A cor ${chosenColor} está ${colorStatus.toLowerCase()} e não pode ser adicionada ao pedido.`);
    return false;
  }

  const precoParaFaturar = Number(moto.precoParaFaturar) || 0;
  const precoFaturado = Number(moto.precoFaturado) || 0;
  const precoUnitario = normalizedTipo === "Já faturada" ? precoFaturado : precoParaFaturar;

  const existingIndex = state.cart.findIndex(
    item => item.id === moto.id
      && item.cor === chosenColor
      && (item.tipoCompra || "Pra faturar") === normalizedTipo
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantidade += quantidade;
    state.cart[existingIndex].precoParaFaturar = precoParaFaturar;
    state.cart[existingIndex].precoFaturado = precoFaturado;
    state.cart[existingIndex].precoUnitario = precoUnitario;
  } else {
    state.cart.push({
      id: moto.id,
      nome: moto.nome,
      marca: moto.marca,
      ano: moto.ano,
      tipoCompra: normalizedTipo,
      precoUnitario: precoUnitario,
      precoParaFaturar: precoParaFaturar,
      precoFaturado: precoFaturado,
      quantidade: quantidade,
      cor: chosenColor,
      foto: (moto.photos && moto.photos.length > 0) ? moto.photos[0] : ""
    });
  }

  Storage.saveCart(state.cart);
  updateCartBadge();
  showToast(`${quantidade}x ${moto.nome} (${normalizedTipo}) no pedido!`);
  return true;
}

function setCartItemPurchaseType(index, tipoCompra) {
  const item = state.cart[index];
  if (!item) return;
  const normalizedTipo = tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
  const moto = state.motos.find(m => m.id === item.id);
  const precoParaFaturar = Number(moto?.precoParaFaturar ?? item.precoParaFaturar ?? item.precoUnitario) || 0;
  const precoFaturado = Number(moto?.precoFaturado ?? item.precoFaturado ?? item.precoUnitario) || 0;
  item.tipoCompra = normalizedTipo;
  item.precoParaFaturar = precoParaFaturar;
  item.precoFaturado = precoFaturado;
  item.precoUnitario = normalizedTipo === "Já faturada" ? precoFaturado : precoParaFaturar;

  Storage.saveCart(state.cart);
  updateCheckoutPricing();
}

function quickAddToCart(motoId) {
  handleCardOrderAction(motoId, true);
}

function changeCartQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantidade += delta;

  if (state.cart[index].quantidade <= 0) {
    state.cart.splice(index, 1);
  }

  Storage.saveCart(state.cart);
  updateCheckoutPricing();
  updateCartBadge();
}

function setCartQty(index, value) {
  if (!state.cart[index]) return;
  const quantity = Number(value);
  if (!Number.isInteger(quantity) || quantity < 1) {
    renderCartItems();
    return;
  }
  state.cart[index].quantidade = quantity;
  Storage.saveCart(state.cart);
  updateCheckoutPricing();
  updateCartBadge();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  Storage.saveCart(state.cart);
  updateCheckoutPricing();
  updateCartBadge();
  showToast("Veículo removido do pedido.");
}

function clearCart() {
  if (state.cart.length === 0) return;
  if (confirm("Deseja realmente esvaziar todos os veículos do seu pedido?")) {
    state.cart = [];
    Storage.saveCart(state.cart);
    updateCheckoutPricing();
    updateCartBadge();
    showToast("Pedido esvaziado.");
  }
}

function renderCartItems() {
  const container = document.getElementById("cartItemsContainer");
  const emptyState = document.getElementById("cartEmptyState");
  const footer = document.getElementById("cartFooter");
  if (!container || !emptyState || !footer) return;

  if (state.cart.length === 0) {
    container.innerHTML = "";
    container.classList.add("hidden");
    emptyState.classList.remove("hidden");
    footer.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");
  emptyState.classList.add("hidden");
  footer.classList.remove("hidden");

  const summary = getOrderAdvanceSummary(state.cart);

  container.innerHTML = state.cart.map((item, index) => {
    const subtotal = item.precoUnitario * item.quantidade;
    const tipoCompra = item.tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
    const isOver30k = Number(item.precoUnitario) > ADVANCE_THRESHOLD;
    const itemAdvance = isOver30k ? subtotal * ADVANCE_RATE : 0;

    return `
      <div class="p-3.5 bg-white border ${isOver30k ? "border-gold-400" : "border-neutral-200"} rounded-2xl space-y-2.5">
        <div class="flex gap-3 items-start">
          <div class="w-16 h-14 bg-white rounded-xl border border-neutral-200 p-1 flex items-center justify-center shrink-0 overflow-hidden">
            <img src="${item.foto}" alt="${escapeHtml(item.nome)}" class="w-full h-full object-contain">
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h4 class="text-xs font-extrabold text-[#111111] uppercase truncate">${escapeHtml(item.nome)}</h4>
                <div class="text-[11px] text-neutral-500 mt-0.5 flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full border border-neutral-300 inline-block" style="background-color:${getColorSwatchHex(item.cor)}"></span>
                  <span>Cor: <strong class="text-[#111111]">${escapeHtml(item.cor)}</strong></span>
                </div>
              </div>
              <button onclick="removeFromCart(${index})" class="text-neutral-400 hover:text-black transition p-1" aria-label="Remover veículo">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            <!-- Seletor rápido de tipo de compra no carrinho -->
            <div class="grid grid-cols-2 gap-1.5 mt-2">
              <button type="button" onclick="setCartItemPurchaseType(${index}, 'Pra faturar')"
                class="purchase-type-btn rounded-full py-1 px-2 text-[10px] font-bold ${tipoCompra === "Pra faturar" ? "active-faturar" : ""}">
                Pra faturar
              </button>
              <button type="button" onclick="setCartItemPurchaseType(${index}, 'Já faturada')"
                class="purchase-type-btn rounded-full py-1 px-2 text-[10px] font-bold ${tipoCompra === "Já faturada" ? "active-faturada" : ""}">
                Já faturada
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-neutral-100">
          <div class="flex items-center border border-neutral-300 rounded-full bg-white overflow-hidden">
            <button onclick="changeCartQty(${index}, -1)" class="px-2.5 py-1 text-neutral-700 hover:bg-neutral-100">
              <i data-lucide="minus" class="w-3 h-3"></i>
            </button>
            <input type="number" min="1" step="1" value="${item.quantidade}" aria-label="Quantidade de ${escapeHtml(item.nome)}" onchange="setCartQty(${index}, this.value)" class="w-10 py-1 text-center text-xs font-bold text-[#111111] focus:outline-none">
            <button onclick="changeCartQty(${index}, 1)" class="px-2.5 py-1 text-neutral-700 hover:bg-neutral-100">
              <i data-lucide="plus" class="w-3 h-3"></i>
            </button>
          </div>

          <div class="text-right">
            <span class="text-[10px] text-neutral-500 block">Unit: ${formatMoney(item.precoUnitario)}</span>
            <span class="text-xs font-extrabold text-[#111111] font-display">${formatMoney(subtotal)}</span>
          </div>
        </div>

        ${isOver30k ? `
          <div class="px-2.5 py-1.5 rounded-xl bg-gold-50 border border-gold-300 text-[10.5px] text-[#111111] flex items-center justify-between gap-2">
            <span class="font-bold text-gold-800 flex items-center gap-1">
              <i data-lucide="info" class="w-3 h-3 shrink-0"></i>
              ${tipoCompra === "Pra faturar"
                ? "Aviso: pagamento imediato (&gt; 35 mil)"
                : "Aviso: 50% se pagar na entrega"}
            </span>
            <span class="font-mono font-extrabold shrink-0">${formatMoney(tipoCompra === "Pra faturar" ? subtotal : itemAdvance)}</span>
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  document.getElementById("cartTotalUnits").textContent = `${summary.totalUnits} unidade${summary.totalUnits !== 1 ? "s" : ""}`;
  document.getElementById("cartTotalPrice").textContent = formatMoney(summary.totalValor);

  const advanceBox = document.getElementById("cartAdvanceBox");
  const immRow = document.getElementById("cartImmediateRow");
  const immAmt = document.getElementById("cartImmediateAmount");
  const adv50Row = document.getElementById("cartAdvance50Row");
  const advanceAmt = document.getElementById("cartAdvanceAmount");
  const remRow = document.getElementById("cartRemainingRow");
  const remainingAmt = document.getElementById("cartRemainingAmount");
  if (advanceBox && advanceAmt && remainingAmt) {
    advanceBox.classList.toggle("hidden", !summary.hasAdvanceRequired);
    if (immRow && immAmt) {
      immRow.classList.toggle("hidden", !summary.hasImmediateNotice);
      immAmt.textContent = formatMoney(summary.immediateAmount);
    }
    if (adv50Row) {
      adv50Row.classList.toggle("hidden", !summary.hasAdvance50Notice);
    }
    advanceAmt.textContent = formatMoney(summary.advanceAmount);
    if (remRow) {
      remRow.classList.toggle("hidden", !(summary.hasAdvanceRequired && summary.remainingAmount > 0));
    }
    remainingAmt.textContent = formatMoney(summary.remainingAmount);
  }

  lucide.createIcons();
}

// ============================================================================
// CHECKOUT E FINALIZAÇÃO DO PEDIDO (IDENTIFICAÇÃO DO LOJISTA)
// ============================================================================
function getCartBillingSummary(items) {
  const types = new Set((items || []).map(it => it.tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar"));
  if (types.size === 0) return { selectValue: "Pra faturar", label: "Pra faturar", priceLabel: "Preço para faturar" };
  if (types.size === 1) {
    const only = Array.from(types)[0];
    return only === "Já faturada"
      ? { selectValue: "Depois de faturado", label: "Já faturada", priceLabel: "Preço já faturado" }
      : { selectValue: "Pra faturar", label: "Pra faturar no nome", priceLabel: "Preço para faturar" };
  }
  return { selectValue: "Pra faturar", label: "Misto (por veículo)", priceLabel: "Definido em cada veículo" };
}

function updateCheckoutPricing() {
  const pagamentoEl = document.getElementById("lojaPagMomento");
  const faturamentoSelect = document.getElementById("lojaPagFaturamento");
  const priceRule = document.getElementById("checkoutPriceRule");
  if (!pagamentoEl || !faturamentoSelect) return;

  const pagamento = pagamentoEl.value;

  state.cart = state.cart.map(item => {
    const moto = state.motos.find(candidate => candidate.id === item.id);
    const precoParaFaturar = Number(moto?.precoParaFaturar ?? item.precoParaFaturar ?? item.precoUnitario) || 0;
    const precoFaturado = Number(moto?.precoFaturado ?? item.precoFaturado ?? item.precoUnitario) || 0;
    const tipoCompra = item.tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar";
    const precoUnitario = tipoCompra === "Já faturada" ? precoFaturado : precoParaFaturar;
    return { ...item, tipoCompra, precoParaFaturar, precoFaturado, precoUnitario };
  });

  const billingSummary = getCartBillingSummary(state.cart);
  faturamentoSelect.value = billingSummary.selectValue;

  Storage.saveCart(state.cart);
  renderCartItems();

  const summary = getOrderAdvanceSummary(state.cart);
  document.getElementById("checkoutSummaryUnits").textContent = `${summary.totalUnits} veículo(s)`;
  document.getElementById("checkoutSummaryTotal").textContent = formatMoney(summary.totalValor);
  document.getElementById("checkoutPaymentChoice").textContent = getPaymentMomentLabel(pagamento);
  document.getElementById("checkoutFaturamentoChoice").textContent = billingSummary.label;
  document.getElementById("checkoutAppliedPriceChoice").textContent = billingSummary.priceLabel;

  const chkAdvBox = document.getElementById("checkoutAdvanceBox");
  const chkImmRow = document.getElementById("checkoutImmediateRow");
  const chkImmAmt = document.getElementById("checkoutImmediateAmount");
  const chkAdv50Row = document.getElementById("checkoutAdvance50Row");
  const chkAdvAmt = document.getElementById("checkoutAdvanceAmount");
  const chkRemRow = document.getElementById("checkoutRemainingRow");
  const chkRemAmt = document.getElementById("checkoutRemainingAmount");
  if (chkAdvBox && chkAdvAmt && chkRemRow && chkRemAmt) {
    chkAdvBox.classList.toggle("hidden", !summary.hasAdvanceRequired);
    if (chkImmRow && chkImmAmt) {
      chkImmRow.classList.toggle("hidden", !summary.hasImmediateNotice);
      chkImmAmt.textContent = formatMoney(summary.immediateAmount);
    }
    if (chkAdv50Row) {
      chkAdv50Row.classList.toggle("hidden", !summary.hasAdvance50Notice);
    }
    chkAdvAmt.textContent = formatMoney(summary.advanceAmount);
    chkRemRow.classList.toggle("hidden", !(summary.hasAdvanceRequired && summary.remainingAmount > 0));
    chkRemAmt.textContent = formatMoney(summary.remainingAmount);
  }

  if (priceRule) {
    if (summary.hasImmediateNotice && summary.hasAdvance50Notice) {
      priceRule.textContent = `Aviso (> 35 mil): pra faturar pagamento imediato (${formatMoney(summary.immediateAmount)}) e já faturada na entrega adiantar 50% (${formatMoney(summary.advanceAmount)}).`;
    } else if (summary.hasImmediateNotice) {
      priceRule.textContent = `Aviso (> 35 mil): veículo pra faturar requer pagamento imediato (${formatMoney(summary.immediateAmount)}).`;
    } else if (summary.hasAdvance50Notice) {
      priceRule.textContent = `Aviso (> 35 mil): se escolher pagar na entrega, adiantar 50% (${formatMoney(summary.advanceAmount)}).`;
    } else {
      priceRule.textContent = "Você pode alternar entre \"Pra faturar\" e \"Já faturada\" em cada veículo acima.";
    }
  }
}

function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Adicione ao menos uma moto ao pedido primeiro.");
    return;
  }
  closeCart();

  updateCheckoutPricing();
  updateCheckoutPaymentInfo();
  const modal = document.getElementById("modalCheckout");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  lucide.createIcons();
}

function closeCheckout() {
  const modal = document.getElementById("modalCheckout");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

function updateCheckoutPaymentInfo() {
  const isImmediate = document.getElementById("lojaPagMomento").value === "Adiantado";
  const summary = getOrderAdvanceSummary(state.cart);
  const pixInfo = document.getElementById("checkoutPixInfo");
  const pixMissing = document.getElementById("checkoutPixMissing");
  const submitButton = document.getElementById("btnSubmitOrder");
  const hasPixDetails = Boolean(
    state.config.pixKey && state.config.pixBank && state.config.pixBeneficiary
  );

  const showPixDetails = (isImmediate || summary.hasAdvanceRequired) && hasPixDetails && !state.pixConfigLoading;
  const pixUnavailable = !hasPixDetails || state.pixConfigLoading;
  pixInfo.classList.toggle("hidden", !showPixDetails);
  pixMissing.classList.toggle("hidden", !isImmediate || !pixUnavailable);
  pixMissing.textContent = state.pixConfigLoading
    ? "Carregando os dados de PIX da loja..."
    : state.pixConfigLoadError
      ? "Não foi possível carregar os dados de PIX. Escolha pagar na entrega ou entre em contato com a loja."
    : "Os dados de PIX ainda não foram cadastrados. Escolha pagar na entrega ou entre em contato com a loja.";
  submitButton.disabled = isImmediate && pixUnavailable;
  submitButton.classList.toggle("opacity-50", submitButton.disabled);
  submitButton.classList.toggle("cursor-not-allowed", submitButton.disabled);

  if (showPixDetails) {
    document.getElementById("checkoutPixKey").textContent = state.config.pixKey;
    document.getElementById("checkoutPixBank").textContent = state.config.pixBank;
    document.getElementById("checkoutPixBeneficiary").textContent = state.config.pixBeneficiary;
  }
}

// Submissão do Pedido Comercial
function handleOrderSubmit(e, saveForReview = false) {
  if (e) e.preventDefault();

  if (state.cart.length === 0) {
    alert("Adicione ao menos uma moto ao pedido antes de continuar.");
    return;
  }

  const lojaNome = document.getElementById("lojaNome").value.trim();
  const lojaResponsavel = document.getElementById("lojaResponsavel").value.trim();
  const lojaCNPJ = document.getElementById("lojaCNPJ").value.trim();
  const lojaEndereco = document.getElementById("lojaEndereco").value.trim();
  const lojaTelefone = document.getElementById("lojaTelefone").value.trim();
  const lojaCidade = document.getElementById("lojaCidade").value.trim();
  const lojaUF = document.getElementById("lojaUF").value.trim().toUpperCase();
  const lojaObservacoes = document.getElementById("lojaObservacoes").value.trim();
  const pagMomentoEl = document.getElementById("lojaPagMomento");
  const pagFaturamentoEl = document.getElementById("lojaPagFaturamento");
  const pagMomento = pagMomentoEl ? pagMomentoEl.value : "Na entrega";
  const pagFaturamento = pagFaturamentoEl ? pagFaturamentoEl.value : "Pra faturar";

  if (!saveForReview && (!lojaNome || !lojaResponsavel || !lojaTelefone || !lojaCidade || !lojaUF || !lojaEndereco)) {
    alert("Por favor, preencha todos os campos obrigatórios (*).");
    return;
  }
  if (!saveForReview && pagMomento === "Adiantado" && (state.pixConfigLoading || !state.config.pixKey || !state.config.pixBank || !state.config.pixBeneficiary)) {
    alert(state.pixConfigLoading
      ? "Aguarde o carregamento dos dados para pagamento via PIX."
      : "Os dados para pagamento via PIX ainda não foram cadastrados. Escolha pagar na entrega ou entre em contato com a loja.");
    return;
  }

  // Gera número do pedido
  const orderId = "PED-" + Math.floor(10000 + Math.random() * 90000);
  const summary = getOrderAdvanceSummary(state.cart);
  const billingSummary = getCartBillingSummary(state.cart);
  const totalUnits = summary.totalUnits;
  const totalValor = summary.totalValor;
  const todayISO = getTodayISO();

  const itemsBreakdown = state.cart.map(it =>
    `${it.quantidade}x ${it.nome} (${it.cor || "Padrão"} - ${it.tipoCompra || "Pra faturar"})`
  ).join(" | ");
  const autoObsParts = [];
  if (billingSummary.label === "Misto (por veículo)") {
    autoObsParts.push(`Itens por tipo: ${itemsBreakdown}`);
  }
  if (summary.hasImmediateNotice) {
    autoObsParts.push(`Aviso pra faturar > R$ 35 mil (pagamento imediato): ${formatMoney(summary.immediateAmount)}`);
  }
  if (summary.hasAdvance50Notice) {
    autoObsParts.push(`Aviso já faturada > R$ 35 mil (se na entrega, adiantar 50%): ${formatMoney(summary.advanceAmount)}`);
  }
  const finalObservacoes = [lojaObservacoes, ...autoObsParts].filter(Boolean).join(" | ");

  const newOrder = normalizeOrder({
    id: orderId,
    data: new Date().toISOString(),
    dataPedido: todayISO,
    status: saveForReview ? "Em análise" : "Recebido",
    lojista: {
      nome: lojaNome,
      responsavel: lojaResponsavel,
      cnpj: lojaCNPJ,
      endereco: lojaEndereco,
      telefone: lojaTelefone,
      cidade: lojaCidade,
      uf: lojaUF,
      observacoes: finalObservacoes
    },
    pagamento: {
      momento: pagMomento,
      faturamento: billingSummary.selectValue || pagFaturamento,
      status: "Pendente"
    },
    entrega: {
      status: "Aguardando entrega",
      lojaOrigem: "",
      dataRecebimento: "",
      dataEntregaPrevista: "",
      dataEntregue: "",
      chassiUltimos5: "",
      placa: "",
      unidades: [],
      extrasDia: [],
      observacoes: ""
    },
    itens: JSON.parse(JSON.stringify(state.cart)),
    totalUnits: totalUnits,
    totalValor: totalValor
  });

  // Salva na lista de pedidos administrativa
  state.orders.unshift(newOrder);
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") {
    SupabaseDB.saveOrder(newOrder);
  }

  // Fecha Checkout
  closeCheckout();

  // Limpa o carrinho
  state.cart = [];
  Storage.saveCart(state.cart);
  updateCartBadge();

  // Abre Modal de Sucesso
  openSuccessModal(newOrder, saveForReview);
}

// Modal de Confirmação com WhatsApp formatado e Botão de Impressão
function openSuccessModal(order, savedForReview = false) {
  const summary = getOrderAdvanceSummary(order.itens);
  document.getElementById("successOrderId").textContent = `#${order.id}`;
  document.getElementById("successLojaNome").textContent = `${order.lojista.nome} (${order.lojista.responsavel})`;
  document.getElementById("successQtdMotos").textContent = `${order.totalUnits} veículo(s)`;
  document.getElementById("successTotal").textContent = formatMoney(order.totalValor);
  const successAdvRow = document.getElementById("successAdvanceRow");
  const successAdvLabel = document.getElementById("successAdvanceLabel");
  const successAdvVal = document.getElementById("successAdvanceValue");
  if (successAdvRow && successAdvVal) {
    successAdvRow.classList.toggle("hidden", !summary.hasAdvanceRequired);
    if (successAdvLabel) {
      successAdvLabel.textContent = summary.hasImmediateNotice && summary.hasAdvance50Notice
        ? "Aviso > 35 mil (imediato + 50%):"
        : summary.hasImmediateNotice
          ? "Aviso pra faturar > 35 mil (imediato):"
          : "Aviso já faturada > 35 mil (50%):";
    }
    successAdvVal.textContent = formatMoney(summary.suggestedNowAmount);
  }
  document.getElementById("successStatusLabel").textContent = savedForReview
    ? "Pedido salvo para análise administrativa"
    : "Solicitação Enviada com Sucesso";
  document.getElementById("successTitle").textContent = savedForReview
    ? "Pedido salvo!"
    : "Pedido Registrado!";
  document.getElementById("successDescription").textContent = savedForReview
    ? "A equipe administrativa poderá revisar e finalizar este pedido internamente."
    : "O número de identificação do seu pedido comercial é:";
  document.getElementById("btnSuccessWhatsApp").classList.toggle("hidden", savedForReview);

  // Formata a Mensagem do WhatsApp
  let msg = `🏍️ *PEDIDO 0 KM - LOJISTA*\n`;
  msg += `📋 *Pedido:* #${order.id}\n`;
  msg += `📅 *Data:* ${new Date().toLocaleDateString('pt-BR')}\n\n`;
  msg += `🏢 *DADOS DO LOJISTA:*\n`;
  msg += `• *Loja:* ${order.lojista.nome}\n`;
  msg += `• *Responsável:* ${order.lojista.responsavel}\n`;
  msg += `• *CPF/CNPJ:* ${order.lojista.cnpj || "Não informado"}\n`;
  msg += `• *Endereço:* ${order.lojista.endereco}\n`;
  msg += `• *Contato:* ${order.lojista.telefone}\n`;
  msg += `• *Cidade/UF:* ${order.lojista.cidade} - ${order.lojista.uf}\n\n`;
  msg += `💳 *Pagamento:* ${getPaymentMomentLabel(order.pagamento.momento)}\n`;
  if (order.pagamento.momento === "Adiantado" && state.config.pixKey) {
    msg += `• *PIX:* ${state.config.pixKey} · ${state.config.pixBank} · ${state.config.pixBeneficiary}\n`;
  }
  msg += `\n📦 *VEÍCULOS SOLICITADOS:*\n`;
  order.itens.forEach((it, idx) => {
    const tipo = it.tipoCompra === "Já faturada" ? "Já faturada" : "Pra faturar no nome";
    const sub = it.quantidade * it.precoUnitario;
    msg += `${idx + 1}. *${it.nome}* | Cor: *${it.cor || "Padrão"}*\n`;
    msg += `   Tipo: *${tipo}*\n`;
    msg += `   Qtd: ${it.quantidade} un. x ${formatMoney(it.precoUnitario)} = *${formatMoney(sub)}*\n`;
    if (Number(it.precoUnitario) > ADVANCE_THRESHOLD) {
      msg += tipo === "Já faturada"
        ? `   ℹ️ Aviso (> 35 mil): se pagar na entrega, adiantar 50% (*${formatMoney(sub * ADVANCE_RATE)}*)\n`
        : `   ℹ️ Aviso (> 35 mil pra faturar): *pagamento imediato* (*${formatMoney(sub)}*)\n`;
    }
  });

  msg += `\n💰 *VALOR TOTAL:* ${formatMoney(order.totalValor)} (${order.totalUnits} veículo(s))\n`;
  if (summary.hasImmediateNotice) {
    msg += `ℹ️ *Aviso pra faturar (> R$ 35 mil):* pagamento imediato de *${formatMoney(summary.immediateAmount)}*\n`;
  }
  if (summary.hasAdvance50Notice) {
    msg += `ℹ️ *Aviso já faturada (> R$ 35 mil):* se pagar na entrega, adiantar 50% (*${formatMoney(summary.advanceAmount)}*)\n`;
  }
  if (summary.hasAdvanceRequired && summary.remainingAmount > 0) {
    msg += `• *Saldo restante estimado:* ${formatMoney(summary.remainingAmount)}\n`;
  }
  if (order.lojista.observacoes) {
    msg += `📝 *Obs:* ${order.lojista.observacoes}\n`;
  }
  msg += `\n_Aguardamos confirmação do pedido e disponibilidade._`;

  const cleanPhone = (state.config.whatsappNumber || "5598988888888").replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  document.getElementById("btnSuccessWhatsApp").href = whatsappUrl;

  const modal = document.getElementById("modalOrderSuccess");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  lucide.createIcons();
}

function closeSuccessModal() {
  const modal = document.getElementById("modalOrderSuccess");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

// ============================================================================
// PAINEL ADMINISTRATIVO (COMPLETO)
// ============================================================================
function openAdminAuth() {
  if (state.isAdminLoggedIn) {
    openAdminPanel();
    return;
  }
  const modal = document.getElementById("modalAdminAuth");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.classList.add("overflow-hidden");
  lucide.createIcons();
}

function closeAdminAuth() {
  const modal = document.getElementById("modalAdminAuth");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
}

async function hashAdminPin(pin) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pin));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function handleAdminLogin(e) {
  e.preventDefault();
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    await SupabaseDB.syncConfig();
  }
  const inputPin = document.getElementById("adminPasswordInput").value.trim();
  const validPin = state.config.adminPin || "admin123";
  const isValid = state.config.adminPinHash
    ? await hashAdminPin(inputPin) === state.config.adminPinHash
    : inputPin === validPin;

  if (isValid) {
    state.isAdminLoggedIn = true;
    state.adminPin = inputPin;
    closeAdminAuth();
    openAdminPanel();
    showToast("Acesso administrativo liberado!");
  } else {
    alert("Senha incorreta. Confira a senha administrativa compartilhada.");
  }
}

function openAdminPanel() {
  const drawer = document.getElementById("adminPanelDrawer");
  drawer.classList.remove("hidden");
  drawer.classList.add("flex");
  document.body.classList.add("overflow-hidden");

  // Garante normalização de pedidos legados
  state.orders = (state.orders || []).map(normalizeOrder);

  // Renderiza todas as visões do painel
  renderAdminMotosTable();
  renderAdminUnidades();
  renderAdminPedidos();
  renderAdminEntregas();
  renderAdminRelatorios();
  loadAdminConfig();
  switchAdminTab("motos");
  lucide.createIcons();
  loadAdminRetailPrices().catch(error => {
    console.error("Erro ao carregar valores internos:", error);
    showToast(error.message || "Não foi possível carregar os valores internos.");
  });
  inventorySyncFailureMessage = "";
  inventorySyncPromise = refreshOrdersAndInventory().catch(error => {
    console.error("Erro ao atualizar estoque e reservas:", error);
    inventorySyncFailureMessage = error.message || "Não foi possível atualizar o estoque.";
    showToast(error.message || "Não foi possível atualizar o estoque.");
    return false;
  });
}

function closeAdminPanel() {
  const drawer = document.getElementById("adminPanelDrawer");
  drawer.classList.add("hidden");
  drawer.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
  state.isAdminLoggedIn = false;
  state.adminPin = "";
  state.retailPrices = {};
  state.retailPricesLoaded = false;
  document.getElementById("adminValoresTableBody").innerHTML = "";
  document.getElementById("editMotoPrecoClienteFinal").value = "";
  renderCatalog(); // Atualiza a vitrine se houve alterações
}

function switchAdminTab(tab) {
  const tabs = {
    motos: { sec: "adminSectionMotos", btn: "adminTabMotos" },
    valores: { sec: "adminSectionValores", btn: "adminTabValores" },
    unidades: { sec: "adminSectionUnidades", btn: "adminTabUnidades" },
    pedidos: { sec: "adminSectionPedidos", btn: "adminTabPedidos" },
    entregas: { sec: "adminSectionEntregas", btn: "adminTabEntregas" },
    entregues: { sec: "adminSectionEntregues", btn: "adminTabEntregues" },
    relatorios: { sec: "adminSectionRelatorios", btn: "adminTabRelatorios" },
    config: { sec: "adminSectionConfig", btn: "adminTabConfig" }
  };

  Object.values(tabs).forEach(({ sec, btn }) => {
    const secEl = document.getElementById(sec);
    const btnEl = document.getElementById(btn);
    if (secEl) secEl.classList.add("hidden");
    if (btnEl) btnEl.classList.remove("active");
  });

  const current = tabs[tab] || tabs.motos;
  const curSec = document.getElementById(current.sec);
  const curBtn = document.getElementById(current.btn);
  if (curSec) curSec.classList.remove("hidden");
  if (curBtn) curBtn.classList.add("active");

  if (tab === "pedidos") renderAdminPedidos();
  if (tab === "valores") renderAdminValores();
  if (tab === "unidades") renderAdminUnidades();
  if (tab === "entregas") renderAdminEntregas();
  if (tab === "entregues") renderAdminEntregues();
  if (tab === "relatorios") renderAdminRelatorios();

  lucide.createIcons();
}

function unitStatusCount(status) {
  return state.unidades.filter(unit => unit.status === status).length;
}

const RESERVABLE_UNIT_STATUSES = new Set(["Comprada", "Recebida", "Disponível"]);

function isReservableUnit(unit) {
  return RESERVABLE_UNIT_STATUSES.has(unit.status);
}

function isUnitAssignedToOrder(unit, orderId) {
  return unit.pedidoCodigo === orderId
    && (isReservableUnit(unit) || unit.status === "Vendida" || (unit.status === "Entregue" && unit.entregaAnterior));
}

function normalizeInventoryText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function canUseInventoryApi() {
  return window.location.protocol === "https:" || window.location.protocol === "http:";
}

async function saveCloudUnits(units) {
  if (!units.length || !canUseInventoryApi() || typeof SupabaseDB === "undefined" || !SupabaseDB.isReady()) return;
  const response = await fetch("/api/unidades", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-pin": state.adminPin },
    body: JSON.stringify({ unidades: units })
  });
  if (!response.ok) throw new Error(await responseErrorMessage(response));
}

async function loadAdminRetailPrices() {
  const requestedPin = state.adminPin;
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    const response = await fetch("/api/valores", {
      headers: { "x-admin-pin": requestedPin }
    });
    if (!response.ok) throw new Error(await responseErrorMessage(response));
    const result = await response.json();
    if (!state.isAdminLoggedIn || state.adminPin !== requestedPin) return;
    state.retailPrices = Object.fromEntries((result.valores || []).map(row => [
      row.modelo_id,
      Number(row.preco_cliente_final) || 0
    ]));
  } else {
    if (!state.isAdminLoggedIn || state.adminPin !== requestedPin) return;
    state.retailPrices = Storage.getRetailPrices();
  }
  state.retailPricesLoaded = true;
  renderAdminValores();
}

async function saveAdminRetailPrice(modelId, price) {
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    const requestedPin = state.adminPin;
    const response = await fetch("/api/valores", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-pin": requestedPin
      },
      body: JSON.stringify({ modeloId: modelId, precoClienteFinal: price })
    });
    if (!response.ok) throw new Error(await responseErrorMessage(response));
    if (!state.isAdminLoggedIn || state.adminPin !== requestedPin) return;
  } else {
    state.retailPrices[modelId] = price;
    Storage.saveRetailPrices(state.retailPrices);
  }
  state.retailPrices[modelId] = price;
  renderAdminValores();
}

function renderAdminValores() {
  const tbody = document.getElementById("adminValoresTableBody");
  if (!tbody) return;
  if (!state.retailPricesLoaded && typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    tbody.innerHTML = `<tr><td colspan="6" class="p-5 text-center text-slate-500">Carregando valores internos...</td></tr>`;
    return;
  }
  tbody.innerHTML = state.motos.map((moto, index) => {
    const price = Number(state.retailPrices[moto.id]) || 0;
    const difference = (Number(moto.precoFaturado) || 0) - (Number(moto.precoParaFaturar) || 0);
    const hasIncrease = difference > 0;
    const differenceBadge = hasIncrease
      ? `<span class="inline-flex whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-800">AUMENTO +${formatMoney(difference)}</span>`
      : difference < 0
        ? `<span class="inline-flex whitespace-nowrap rounded-full border border-sky-200 bg-sky-50 px-2 py-1 text-[10px] font-bold text-sky-800">REDUÇÃO ${formatMoney(difference)}</span>`
        : `<span class="inline-flex whitespace-nowrap rounded-full border border-slate-200 bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">SEM ALTERAÇÃO</span>`;
    return `
      <tr class="${index % 2 === 0 ? "bg-white" : "bg-slate-50"} hover:bg-red-50/50">
        <td class="py-3 px-4 font-bold text-slate-900">${escapeHtml(moto.nome)}</td>
        <td class="py-3 px-4 font-mono text-slate-700">${formatMoney(moto.precoParaFaturar)}</td>
        <td class="py-3 px-4 font-mono ${hasIncrease ? "bg-amber-50 font-bold text-amber-900" : "text-slate-700"}">${formatMoney(moto.precoFaturado)}</td>
        <td class="py-3 px-4">${differenceBadge}</td>
        <td class="py-3 px-4 font-mono font-bold text-emerald-700">${price > 0 ? formatMoney(price) : "Não cadastrado"}</td>
        <td class="py-3 px-4 text-right">
          <button onclick="openEditMotoModal('${escapeHtml(moto.id)}')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-700">Editar valores</button>
        </td>
      </tr>
    `;
  }).join("");
}

function printAdminValues() {
  if (!state.motos.length) {
    showToast("Não há veículos cadastrados para gerar a lista.");
    return;
  }

  const tbody = document.getElementById("adminValoresPdfBody");
  tbody.innerHTML = state.motos.map(moto => `
    <tr>
      <td>${escapeHtml(moto.marca || "")}</td>
      <td class="font-bold">${escapeHtml(moto.nome || "")}</td>
      <td>${escapeHtml(moto.ano || "")}</td>
      <td class="text-right">${formatMoney(moto.precoParaFaturar)}</td>
      <td class="text-right font-bold">${formatMoney(moto.precoFaturado)}</td>
    </tr>
  `).join("");
  document.getElementById("adminValoresPdfTitle").textContent = "Lista de veículos — preços para faturar e faturados";
  document.getElementById("adminValoresPdfMeta").textContent =
    `${state.motos.length} modelo(s) · Gerado em ${formatDateBR(getTodayISO())}`;

  const previousTitle = document.title;
  const restorePrintView = () => {
    document.body.classList.remove("printing-values");
    document.title = previousTitle;
    window.removeEventListener("afterprint", restorePrintView);
  };
  document.title = "Lista de veículos - preços para faturar e faturados";
  document.body.classList.add("printing-values");
  window.addEventListener("afterprint", restorePrintView);
  window.print();
  setTimeout(restorePrintView, 1000);
}

function renderAdminUnidades() {
  const badge = document.getElementById("adminTotalUnidadesBadge");
  const list = document.getElementById("adminUnidadesLista");
  const kpis = document.getElementById("adminUnidadesKpis");
  if (!list || !kpis) return;

  if (badge) badge.textContent = state.unidades.length;
  const metrics = [
    ["Motos cadastradas", state.unidades.length, "text-slate-900"],
    ["Disponíveis para venda", state.unidades.filter(unit => isReservableUnit(unit) && !unit.pedidoCodigo).length, "text-emerald-700"],
    ["Reservadas", state.unidades.filter(unit => unit.pedidoCodigo && unit.status !== "Entregue").length, "text-amber-700"],
    ["Compradas", unitStatusCount("Comprada"), "text-slate-900"],
    ["Recebidas", unitStatusCount("Recebida"), "text-blue-700"],
    ["Vendidas", unitStatusCount("Vendida"), "text-amber-700"],
    ["Entregues", unitStatusCount("Entregue"), "text-violet-700"],
    ["Documentos pendentes", state.unidades.filter(unit =>
      (!unit.notaFiscalPath && !unit.notaFiscalLocal) || (!unit.crlvPath && !unit.crlvLocal)
    ).length, "text-red-700"]
  ];
  kpis.innerHTML = metrics.map(([label, count, color]) => `
    <button type="button" data-unit-kpi="${escapeHtml(label)}" class="bg-white p-3 rounded-xl border border-slate-200 text-left hover:border-red-300 hover:bg-red-50/40 transition">
      <span class="block text-[10px] uppercase font-bold text-slate-500">${label}</span>
      <span class="text-xl font-black ${color}">${count}</span>
    </button>`).join("");

  const search = (document.getElementById("adminBuscaUnidade")?.value || "").trim().toLowerCase();
  const status = document.getElementById("adminFiltroUnidadeStatus")?.value || "todos";
  const sortBy = document.getElementById("adminOrdenacaoUnidade")?.value || "cilindrada_desc";
  const filtered = state.unidades.filter(unit => {
    const model = getModelForUnit(unit);
    const text = [unit.modelo, model?.cilindrada, unit.chassi, unit.renavam, unit.placa, unit.loja, unit.cliente, unit.concessionaria, unit.cidadeCompra, unit.ufCompra, unit.pedidoCodigo, unit.viagemNumero, unit.viagemData].join(" ").toLowerCase();
    const statusMatches = status === "todos"
      || (status === "disponiveis" && isReservableUnit(unit) && !unit.pedidoCodigo)
      || (status === "reservadas" && unit.pedidoCodigo && unit.status !== "Entregue")
      || (status === "documentos_pendentes" && (
        (!unit.notaFiscalPath && !unit.notaFiscalLocal)
        || (!unit.crlvPath && !unit.crlvLocal)
      ))
      || (!["disponiveis", "reservadas", "documentos_pendentes"].includes(status) && unit.status === status);
    return (!search || text.includes(search)) && statusMatches;
  });
  filtered.sort((a, b) => {
    if (sortBy === "modelo") {
      return (a.modelo || "").localeCompare(b.modelo || "", "pt-BR");
    }
    if (sortBy === "recentes") {
      const dateA = a.dataRecebimento || a.dataFaturamento || a.createdAt || "";
      const dateB = b.dataRecebimento || b.dataFaturamento || b.createdAt || "";
      return dateB.localeCompare(dateA) || (a.modelo || "").localeCompare(b.modelo || "", "pt-BR");
    }

    const ccA = parseDisplacement(getModelForUnit(a)?.cilindrada);
    const ccB = parseDisplacement(getModelForUnit(b)?.cilindrada);
    if (ccA === null && ccB !== null) return 1;
    if (ccA !== null && ccB === null) return -1;
    if (ccA !== null && ccB !== null && ccA !== ccB) {
      return sortBy === "cilindrada_asc" ? ccA - ccB : ccB - ccA;
    }
    return (a.modelo || "").localeCompare(b.modelo || "", "pt-BR");
  });
  if (!filtered.length) {
    list.innerHTML = `<div class="bg-white p-6 text-center rounded-2xl border border-slate-200 text-sm text-slate-500">${state.unidades.length ? "Nenhuma moto corresponde aos filtros." : "Nenhuma compra cadastrada. Use “Cadastrar compra” para registrar a primeira moto."}</div>`;
    return;
  }
  const tripGroups = new Map();
  for (const unit of filtered) {
    const tripNumber = normalizeInventoryText(unit.viagemNumero);
    const tripKey = tripNumber
      ? `viagem|||${tripNumber}`
      : unit.viagemData
        ? `data|||${unit.viagemData}`
        : `unidade|||${unit.id}`;
    if (!tripGroups.has(tripKey)) tripGroups.set(tripKey, []);
    tripGroups.get(tripKey).push(unit);
  }
  list.innerHTML = Array.from(tripGroups.values()).map(units => {
    const firstUnit = units[0];
    const tripDates = Array.from(new Set(units.map(unit => unit.viagemData).filter(Boolean))).sort();
    const tripDateLabel = tripDates.length > 1
      ? `Datas cadastradas: ${tripDates.map(formatDateBR).join(", ")}`
      : `Data da viagem: ${formatDateBR(tripDates[0] || "")}`;
    const tripTitle = firstUnit.viagemNumero
      ? `Viagem ${escapeHtml(firstUnit.viagemNumero)}`
      : "Viagem não informada";
    const unitCards = units.map(unit => {
    const model = getModelForUnit(unit);
    const historyItems = (unit.historico || []).slice().reverse();
    const canDelete = canDeleteUnit(unit);
    const history = historyItems.length
      ? `<details class="mt-2 text-[11px] text-slate-500"><summary class="cursor-pointer font-semibold">Histórico de movimentações (${historyItems.length})</summary><ul class="mt-1 pl-4 list-disc">${historyItems.map(item =>
      `<li><span class="font-semibold">${escapeHtml(item.status || "Movimentação")}</span> · ${escapeHtml(item.data || "")}${item.observacao ? ` — ${escapeHtml(item.observacao)}` : ""}</li>`
      ).join("")}</ul></details>`
      : `<p class="mt-2 text-[11px] text-slate-500">Sem movimentações registradas</p>`;
    return `<article class="bg-white p-4 rounded-2xl border border-slate-200">
      <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div class="min-w-0">
          <div class="flex items-center flex-wrap gap-2"><h4 class="font-bold text-slate-900">${escapeHtml(unit.modelo || "Moto")}</h4>
            <span class="text-[10px] px-2 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 font-bold">${escapeHtml(model?.cilindrada || "CC não informado")}</span>
            <span class="text-[10px] px-2 py-1 rounded-full bg-slate-100 font-bold">${escapeHtml(unit.status)}</span>
            ${unit.pedidoCodigo ? `<span class="text-[10px] px-2 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold">${unit.status === "Entregue" ? "Entregue no" : "Reservada para"} ${escapeHtml(unit.pedidoCodigo)}</span>` : ""}
          </div>
          <p class="text-xs text-slate-500 mt-1">${escapeHtml(unit.cor || "")} · ${escapeHtml(unit.ano || "")} · Renavam ${escapeHtml(unit.renavam || "—")} · Placa ${escapeHtml(unit.placa || "—")}</p>
          <p class="text-xs text-slate-600 mt-1 break-all">Chassi: ${escapeHtml(unit.chassi || "")}</p>
          <p class="text-xs text-slate-500 mt-1">NF ${escapeHtml(unit.numeroNota || "—")} · ${escapeHtml(unit.concessionaria || "Loja não informada")} · ${escapeHtml([unit.cidadeCompra, unit.ufCompra].filter(Boolean).join(" / "))}</p>
          <p class="text-xs text-slate-500 mt-1">Faturada em nome de: ${escapeHtml(unit.comprador || "—")} · Faturamento: ${formatDateBR(unit.dataFaturamento)} · Recebimento: ${formatDateBR(unit.dataRecebimento)}</p>
          ${unit.codigoDocumento ? `<p class="text-[11px] text-slate-500 mt-1 break-all">Código ${escapeHtml(unit.codigoDocumentoTipo || "documento")}: ${escapeHtml(unit.codigoDocumento)}</p>` : ""}
          <p class="text-xs text-slate-500 mt-1">Venda: ${escapeHtml(unit.cliente || "—")} ${unit.loja ? `(${escapeHtml(unit.loja)})` : ""} · Destino: ${escapeHtml(unit.cidadeDestino || "—")} · Venda: ${formatDateBR(unit.dataVenda)} · Entrega: ${formatDateBR(unit.dataEntrega)}</p>
          <div class="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
            ${unit.notaFiscalPath || unit.notaFiscalLocal ? `<button type="button" data-unit-id="${escapeHtml(unit.id)}" data-document-kind="nota" class="btnUnitDocument text-emerald-700 font-semibold hover:underline">Baixar NF</button>` : '<span class="text-red-600 font-semibold">NF pendente</span>'}
            ${unit.crlvPath || unit.crlvLocal ? `<button type="button" data-unit-id="${escapeHtml(unit.id)}" data-document-kind="crlv" class="btnUnitDocument text-emerald-700 font-semibold hover:underline">Baixar CRLV</button>` : '<span class="text-red-600 font-semibold">CRLV pendente</span>'}
          </div>
          ${history}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" data-unit-id="${escapeHtml(unit.id)}" class="btnEditUnidade px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold">Editar veículo</button>
          <button type="button" data-unit-id="${escapeHtml(unit.id)}" ${canDelete ? "" : "disabled"} title="${canDelete ? "Excluir veículo" : "Veículos vinculados a pedidos ou já vendidos/entregues não podem ser excluídos"}" aria-label="Excluir ${escapeHtml(unit.modelo || "veículo")}" class="btnDeleteUnidade px-2.5 py-2 inline-flex items-center gap-1.5 rounded-lg text-xs font-bold ${canDelete ? "bg-red-50 hover:bg-red-100 text-red-600" : "bg-slate-100 text-slate-400 cursor-not-allowed"}">
            <i data-lucide="trash-2" class="w-4 h-4"></i><span>Excluir</span>
          </button>
        </div>
      </div>
    </article>`;
  }).join("");
    return `<section class="rounded-2xl border border-red-200 bg-red-50/40 p-3 sm:p-4 space-y-3">
      <header class="flex flex-wrap items-center justify-between gap-2">
      <div><h3 class="font-bold text-slate-900">${tripTitle}</h3><p class="text-xs text-slate-500">${tripDateLabel}</p></div>
        <span class="rounded-full bg-white px-3 py-1 text-xs font-bold text-red-700 border border-red-100">${units.length} moto(s)</span>
      </header>
      <div class="space-y-2">${unitCards}</div>
    </section>`;
  }).join("");
  lucide.createIcons();
}

function canDeleteUnit(unit) {
  const allowedStatuses = ["Comprada", "Recebida", "Disponível"];
  const linkedToOrder = (state.orders || []).some(order =>
    (Array.isArray(order.entrega?.unidades) ? order.entrega.unidades : []).some(delivery => delivery.unitId === unit.id)
  );
  return allowedStatuses.includes(unit.status) && !unit.pedidoCodigo && !linkedToOrder;
}

async function deleteUnidade(unitId) {
  const unit = state.unidades.find(item => item.id === unitId);
  if (!unit) return;
  if (!canDeleteUnit(unit)) {
    showToast("Não é possível excluir uma moto vinculada a um pedido ou já vendida/entregue.");
    return;
  }
  if (!confirm(`Tem certeza que deseja excluir a moto ${unit.modelo || ""} (chassi final ${String(unit.chassi || "").slice(-5)})?`)) return;

  const remainingUnits = state.unidades.filter(item => item.id !== unitId);
  let deletedFromCloud = false;
  try {
    if (canUseInventoryApi() && typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
      const response = await fetch(`/api/unidades?id=${encodeURIComponent(unitId)}`, {
        method: "DELETE",
        headers: { "x-admin-pin": state.adminPin }
      });
      if (!response.ok) throw new Error(await responseErrorMessage(response));
      deletedFromCloud = true;
    }

    state.unidades = remainingUnits;
    try {
      Storage.saveUnidades(state.unidades);
    } catch (error) {
      renderAdminUnidades();
      console.error("Moto excluída, mas não foi possível atualizar o armazenamento local:", error);
      showToast(deletedFromCloud
        ? "Moto excluída da nuvem, mas o cache local não pôde ser atualizado."
        : "Moto removida da lista, mas o armazenamento local não pôde ser atualizado.");
      return;
    }
    renderAdminUnidades();
    try {
      await reconcileInventoryReservations();
    } catch (error) {
      console.error("Moto excluída, mas não foi possível atualizar as reservas:", error);
      showToast(`Moto excluída, mas as reservas não foram atualizadas: ${error.message || "erro inesperado."}`);
      return;
    }
    showToast("Moto excluída com sucesso.");
  } catch (error) {
    console.error("Erro ao excluir moto comprada:", error);
    showToast(`Não foi possível excluir a moto: ${error.message || "erro inesperado."}`);
  }
}

function openUnidadeModal(unitId = "") {
  const form = document.getElementById("formUnidadeMoto");
  form.reset();
  const unit = unitId ? state.unidades.find(item => item.id === unitId) : null;
  document.getElementById("modalUnidadeTitulo").textContent = unit ? "Editar compra" : "Cadastrar compra";
  document.getElementById("unidadeId").value = unit ? unit.id : "";
  const fields = {
    unidadeViagemNumero: unit?.viagemNumero || "",
    unidadeViagemData: unit?.viagemData || getTodayISO()
  };
  Object.entries(fields).forEach(([id, value]) => { document.getElementById(id).value = value; });
  const entries = document.getElementById("unidadeEntradasMotos");
  entries.innerHTML = "";
  addUnitEntry(unit);
  const addButton = document.getElementById("btnAdicionarMotoViagem");
  addButton.classList.toggle("hidden", !!unit);
  document.getElementById("btnAdicionarOutraMoto").classList.toggle("hidden", !!unit);
  document.getElementById("unidadeViagemNumero").required = !unit;
  document.getElementById("unidadeViagemData").required = !unit;
  const modal = document.getElementById("modalUnidadeMoto");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  lucide.createIcons();
}

function addUnitEntry(unit = null) {
  const container = document.getElementById("unidadeEntradasMotos");
  const index = container.children.length + 1;
  const row = document.createElement("article");
  row.className = "unit-entry rounded-xl border border-slate-200 bg-white p-3";
  row.innerHTML = `
    <div class="mb-3 flex items-center justify-between gap-2">
      <h4 class="text-xs font-bold text-slate-800">Moto ${index}</h4>
      ${index > 1 ? `<button type="button" class="btnRemoverMoto text-xs font-semibold text-red-600 hover:underline">Remover</button>` : ""}
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <label class="text-xs font-semibold text-slate-700">Modelo *
        <select data-unit-field="modelo" required class="unit-entry-model mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm"></select>
        <input data-unit-field="modeloManual" placeholder="Digite o modelo conforme a nota" class="unit-entry-model-manual hidden mt-2 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Cor cadastrada no modelo *
        <select data-unit-field="cor" required class="unit-entry-color mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm"></select>
        <input data-unit-field="corManual" placeholder="Informe a cor conforme a nota/XML" class="unit-entry-color-manual hidden mt-2 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Ano/modelo *
        <input data-unit-field="ano" required class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Chassi completo ou últimos 5 caracteres *
        <input data-unit-field="chassi" required minlength="5" maxlength="40" placeholder="17 caracteres ou os 5 últimos" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm uppercase">
      </label>
      <label class="text-xs font-semibold text-slate-700">Renavam
        <input data-unit-field="renavam" maxlength="20" inputmode="numeric" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Placa
        <input data-unit-field="placa" maxlength="10" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm uppercase">
      </label>
      <label class="text-xs font-semibold text-slate-700">Status *
        <select data-unit-field="status" required class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
          <option>Comprada</option><option>Recebida</option><option>Disponível</option><option>Vendida</option><option>Entregue</option>
        </select>
      </label>
      <label class="text-xs font-semibold text-slate-700">Tipo do código
        <select data-unit-field="codigoDocumentoTipo" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
          <option value="NF-e">Nota fiscal / NF-e</option>
          <option value="CRLV">QR Code do CRLV</option>
        </select>
      </label>
      <div class="sm:col-span-2 flex items-end gap-2">
        <label class="text-xs font-semibold text-slate-700 flex-1">Código de barras / QR
          <input data-unit-field="codigoDocumento" data-preserve-case maxlength="2000" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm font-mono">
        </label>
        <button type="button" data-unit-action="scan-document" class="shrink-0 px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg">Ler código</button>
      </div>
      <label class="text-xs font-semibold text-slate-700">Número da nota fiscal
        <input data-unit-field="numeroNota" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700 sm:col-span-2">CRLV desta moto (PDF ou imagem)
        <input data-unit-file="crlv" type="file" accept=".pdf,image/*" class="mt-1 block w-full text-xs">
      </label>
      <label class="text-xs font-semibold text-slate-700">Faturado em nome de
        <input data-unit-field="comprador" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Loja / concessionária
        <input data-unit-field="concessionaria" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Cidade da loja
        <input data-unit-field="cidadeCompra" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">UF da loja
        <input data-unit-field="ufCompra" maxlength="2" placeholder="UF" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm uppercase">
      </label>
      <label class="text-xs font-semibold text-slate-700">Data de faturamento da NF
        <input data-unit-field="dataFaturamento" type="date" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">Data de recebimento
        <input data-unit-field="dataRecebimento" type="date" class="mt-1 w-full px-3 py-2 border rounded-lg bg-slate-50 text-sm">
      </label>
      <label class="text-xs font-semibold text-slate-700">XML desta NF-e
        <input data-unit-file="xml" type="file" accept=".xml,text/xml,application/xml" class="mt-1 block w-full text-xs">
      </label>
      <p data-unit-nfe-status class="text-[11px] text-blue-800 sm:col-span-2">Importação do XML é local; confira os campos desta moto antes de salvar.</p>
      <label class="text-xs font-semibold text-slate-700 sm:col-span-2">Nota fiscal desta moto (PDF ou imagem)
        <input data-unit-file="nota" type="file" accept=".pdf,image/*" class="mt-1 block w-full text-xs">
      </label>
    </div>`;
  container.appendChild(row);
  const modelSelect = row.querySelector('[data-unit-field="modelo"]');
  modelSelect.innerHTML = `<option value="">Selecione o modelo</option>` + state.motos.map(moto =>
    `<option value="${escapeHtml(moto.id)}">${escapeHtml(moto.nome)}</option>`
  ).join("") + `<option value="__manual__">Outro modelo (digitar)</option>`;
  const manualModel = !unit?.modeloId && !!unit?.modelo;
  modelSelect.value = manualModel ? "__manual__" : (unit?.modeloId || "");
  row.querySelector('[data-unit-field="modeloManual"]').value = manualModel ? unit.modelo : "";
  row.querySelector('[data-unit-field="ano"]').value = unit?.ano || "";
  row.querySelector('[data-unit-field="chassi"]').value = unit?.chassi || "";
  row.querySelector('[data-unit-field="renavam"]').value = unit?.renavam || "";
  row.querySelector('[data-unit-field="placa"]').value = unit?.placa || "";
  row.querySelector('[data-unit-field="status"]').value = unit?.status || "Comprada";
  row.querySelector('[data-unit-field="numeroNota"]').value = unit?.numeroNota || "";
  row.querySelector('[data-unit-field="comprador"]').value = unit?.comprador || "";
  row.querySelector('[data-unit-field="concessionaria"]').value = unit?.concessionaria || "";
  row.querySelector('[data-unit-field="cidadeCompra"]').value = unit?.cidadeCompra || "";
  row.querySelector('[data-unit-field="ufCompra"]').value = unit?.ufCompra || "";
  row.querySelector('[data-unit-field="dataFaturamento"]').value = unit?.dataFaturamento || "";
  row.querySelector('[data-unit-field="dataRecebimento"]').value = unit?.dataRecebimento || "";
  row.querySelector('[data-unit-field="codigoDocumentoTipo"]').value = unit?.codigoDocumentoTipo || "NF-e";
  row.querySelector('[data-unit-field="codigoDocumento"]').value = unit?.codigoDocumento || "";
  toggleUnitEntryModel(row);
  populateUnitEntryColors(row, unit?.cor || "");
  return row;
}

function toggleUnitEntryModel(row) {
  const manual = row.querySelector('[data-unit-field="modelo"]').value === "__manual__";
  const input = row.querySelector('[data-unit-field="modeloManual"]');
  input.classList.toggle("hidden", !manual);
  input.required = manual;
}

function populateUnitEntryColors(row, selectedColor = "") {
  const modelId = row.querySelector('[data-unit-field="modelo"]').value;
  const model = state.motos.find(moto => moto.id === modelId);
  const select = row.querySelector('[data-unit-field="cor"]');
  const customInput = row.querySelector('[data-unit-field="corManual"]');
  const colors = Array.isArray(model?.cores) ? model.cores.filter(Boolean) : [];
  const matchingColor = colors.find(color => normalizeInventoryText(color) === normalizeInventoryText(selectedColor));

  select.innerHTML = `<option value="">Selecione a cor</option>${colors.map(color =>
    `<option value="${escapeHtml(color)}">${escapeHtml(color)}</option>`
  ).join("")}<option value="__custom__">Outra cor (informar)</option>`;
  select.value = matchingColor || !selectedColor ? (matchingColor || "") : "__custom__";
  customInput.value = select.value === "__custom__" ? selectedColor : "";
  customInput.classList.toggle("hidden", select.value !== "__custom__");
  customInput.required = select.value === "__custom__";
}

function toggleUnitEntryColor(row) {
  const custom = row.querySelector('[data-unit-field="cor"]').value === "__custom__";
  const input = row.querySelector('[data-unit-field="corManual"]');
  input.classList.toggle("hidden", !custom);
  input.required = custom;
  if (!custom) input.value = "";
}

function closeUnidadeModal() {
  const modal = document.getElementById("modalUnidadeMoto");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function findXmlElement(parent, localName) {
  return Array.from(parent.getElementsByTagName("*")).find(element => element.localName === localName) || null;
}

function getXmlText(parent, localName) {
  return (findXmlElement(parent, localName)?.textContent || "").trim();
}

function normalizeModelName(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]/g, "");
}

function handleNfeXmlImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  const entry = event.target.closest(".unit-entry");
  const statusElement = entry?.querySelector("[data-unit-nfe-status]");
  if (!entry || !statusElement) return;
  if (file.size > 5 * 1024 * 1024) {
    statusElement.textContent = "O XML da NF-e deve ter até 5 MB.";
    event.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => { statusElement.textContent = "Não foi possível ler o XML selecionado."; };
  reader.onload = () => {
    try {
      const documentXml = new DOMParser().parseFromString(String(reader.result || ""), "application/xml");
      if (documentXml.getElementsByTagName("parsererror").length) {
        throw new Error("O arquivo selecionado não contém um XML válido.");
      }

      const details = Array.from(documentXml.getElementsByTagName("*"))
        .filter(element => element.localName === "det");
      const detail = details.find(element => findXmlElement(element, "veicProd")) || details[0];
      const product = detail ? findXmlElement(detail, "prod") : null;
      const vehicle = product ? findXmlElement(product, "veicProd") : null;
      const modelName = product ? getXmlText(product, "xProd") : "";
      const chassis = vehicle ? getXmlText(vehicle, "chassi") : "";
      const renavam = vehicle
        ? (getXmlText(vehicle, "nRENAVAM") || getXmlText(vehicle, "nRenavam")
          || getXmlText(vehicle, "renavam") || getXmlText(vehicle, "RENAVAM"))
        : "";
      const color = vehicle ? (getXmlText(vehicle, "xCor") || getXmlText(vehicle, "cCor")) : "";
      const plate = vehicle ? (getXmlText(vehicle, "placa") || getXmlText(vehicle, "placaVeiculo")) : "";
      const yearMade = vehicle ? getXmlText(vehicle, "anoFab") : "";
      const yearModel = vehicle ? getXmlText(vehicle, "anoMod") : "";
      const invoiceInfo = findXmlElement(documentXml, "ide");
      const issuer = findXmlElement(documentXml, "emit");
      const issuerAddress = issuer ? findXmlElement(issuer, "enderEmit") : null;
      const invoiceDate = invoiceInfo
        ? (getXmlText(invoiceInfo, "dhEmi") || getXmlText(invoiceInfo, "dEmi")).slice(0, 10)
        : "";
      const nfeElement = findXmlElement(documentXml, "infNFe");
      const accessKey = getXmlText(documentXml, "chNFe") || (nfeElement?.getAttribute("Id") || "").replace(/^NFe/, "");
      const extracted = [];
      const field = name => entry.querySelector(`[data-unit-field="${name}"]`);

      if (modelName) {
        const normalized = normalizeModelName(modelName);
        const match = state.motos.find(moto => {
          const knownName = normalizeModelName(moto.nome);
          return normalized.includes(knownName) || knownName.includes(normalized);
        });
        if (match) {
          field("modelo").value = match.id;
          field("modeloManual").value = "";
        } else {
          field("modelo").value = "__manual__";
          field("modeloManual").value = modelName;
        }
        toggleUnitEntryModel(entry);
        populateUnitEntryColors(entry);
        extracted.push("modelo");
      }
      if (color) {
        populateUnitEntryColors(entry, color);
        extracted.push("cor");
      }
      if (chassis) {
        field("chassi").value = chassis;
        extracted.push("chassi");
      }
      if (renavam) {
        field("renavam").value = renavam.replace(/\D/g, "");
        extracted.push("Renavam");
      }
      if (plate) {
        field("placa").value = plate;
        extracted.push("placa");
      }
      if (yearMade || yearModel) {
        field("ano").value = [yearMade, yearModel].filter(Boolean).join("/");
        extracted.push("ano/modelo");
      }
      if (invoiceInfo && getXmlText(invoiceInfo, "nNF")) {
        field("numeroNota").value = getXmlText(invoiceInfo, "nNF");
        extracted.push("número da nota");
      }
      if (issuer && getXmlText(issuer, "xNome")) {
        field("concessionaria").value = getXmlText(issuer, "xNome");
        extracted.push("emitente");
      }
      if (issuerAddress && getXmlText(issuerAddress, "xMun")) {
        field("cidadeCompra").value = getXmlText(issuerAddress, "xMun");
        extracted.push("cidade");
      }
      if (issuerAddress && getXmlText(issuerAddress, "UF")) {
        field("ufCompra").value = getXmlText(issuerAddress, "UF").toUpperCase();
        extracted.push("UF");
      }
      if (invoiceDate && /^\d{4}-\d{2}-\d{2}$/.test(invoiceDate)) {
        field("dataFaturamento").value = invoiceDate;
        extracted.push("data");
      }
      if (accessKey) {
        field("codigoDocumento").value = accessKey;
        extracted.push("chave de acesso");
      }

      const status = extracted.length
        ? `Importado localmente: ${extracted.join(", ")}. Confira os dados antes de salvar.`
        : "Nenhum dado compatível foi encontrado no XML. Preencha os campos manualmente.";
      statusElement.textContent = status;
      showToast(extracted.length ? "Dados da NF-e preenchidos. Confira antes de salvar." : "Não foram encontrados dados para preencher.");
    } catch (error) {
      console.error("Erro ao interpretar XML da NF-e:", error);
      statusElement.textContent = error.message;
      showToast(error.message || "Não foi possível interpretar o XML da NF-e.");
    }
  };
  reader.readAsText(file);
}

async function openDocumentScanner(targetRow) {
  const modal = document.getElementById("modalLeitorCodigo");
  const video = document.getElementById("leitorCodigoVideo");
  const status = document.getElementById("leitorCodigoStatus");
  if (!targetRow) return;
  documentScannerTargetRow = targetRow;
  if (!navigator.mediaDevices?.getUserMedia || typeof window.BarcodeDetector !== "function") {
    showToast("Leitura por câmera indisponível neste navegador. Use o campo do código ou anexe o documento.");
    return;
  }

  try {
    const supportedFormats = await window.BarcodeDetector.getSupportedFormats();
    const formats = ["qr_code", "code_128", "code_39", "ean_13", "ean_8", "itf", "upc_a", "upc_e", "codabar", "data_matrix", "pdf417", "aztec"]
      .filter(format => supportedFormats.includes(format));
    if (!formats.length) throw new Error("Este navegador não oferece formatos de código compatíveis.");

    const detector = new window.BarcodeDetector({ formats });
    status.textContent = "Aponte a câmera para o QR Code ou código de barras.";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    documentScannerStream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: "environment" } }
    });
    video.srcObject = documentScannerStream;
    await video.play();

    const scanFrame = async () => {
      if (!documentScannerStream || documentScannerBusy) return;
      documentScannerBusy = true;
      try {
        const codes = await detector.detect(video);
        const value = codes.find(code => code.rawValue)?.rawValue;
        if (value) {
          const trimmedValue = value.trim();
          if (trimmedValue.length > 2000) {
            status.textContent = "O código é maior que o limite de armazenamento (2.000 caracteres).";
            documentScannerBusy = false;
            documentScannerFrame = requestAnimationFrame(scanFrame);
            return;
          }
          const codeField = documentScannerTargetRow?.querySelector('[data-unit-field="codigoDocumento"]');
          const codeType = documentScannerTargetRow?.querySelector('[data-unit-field="codigoDocumentoTipo"]')?.value;
          const invoiceNumber = documentScannerTargetRow?.querySelector('[data-unit-field="numeroNota"]');
          if (codeField) codeField.value = trimmedValue;
          if (codeType === "NF-e") {
            const accessKey = trimmedValue.match(/(?:^|[^\d])(\d{44})(?:[^\d]|$)/)?.[1] || "";
            if (accessKey && invoiceNumber && !invoiceNumber.value) {
              invoiceNumber.value = accessKey.slice(25, 34).replace(/^0+/, "") || "0";
            }
          }
          closeDocumentScanner();
          showToast("Código lido. Confira e salve os dados da compra.");
          return;
        }
      } catch (error) {
        console.warn("Leitura do código falhou:", error);
        status.textContent = "Não foi possível ler o código. Ajuste o foco e tente novamente.";
      }
      documentScannerBusy = false;
      documentScannerFrame = requestAnimationFrame(scanFrame);
    };
    documentScannerFrame = requestAnimationFrame(scanFrame);
  } catch (error) {
    closeDocumentScanner();
    console.error("Não foi possível iniciar a câmera:", error);
    showToast(error.message || "Não foi possível iniciar a câmera. Verifique a permissão do navegador.");
  }
}

function closeDocumentScanner() {
  if (documentScannerFrame) cancelAnimationFrame(documentScannerFrame);
  documentScannerFrame = 0;
  documentScannerBusy = false;
  if (documentScannerStream) {
    documentScannerStream.getTracks().forEach(track => track.stop());
    documentScannerStream = null;
  }
  const video = document.getElementById("leitorCodigoVideo");
  if (video) video.srcObject = null;
  const modal = document.getElementById("modalLeitorCodigo");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  documentScannerTargetRow = null;
}

function readDocumentFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    if (!(file.type === "application/pdf" || ["image/jpeg", "image/png", "image/webp"].includes(file.type))) {
      return reject(new Error("Anexe somente PDF ou imagem."));
    }
    const maxSize = canUseInventoryApi() && SupabaseDB?.isReady() ? 3 * 1024 * 1024 : 1024 * 1024;
    if (file.size > maxSize) {
      return reject(new Error(`Cada documento deve ter até ${maxSize / (1024 * 1024)} MB neste modo.`));
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler o documento selecionado."));
    reader.onload = () => resolve({ name: file.name, type: file.type, data: reader.result });
    reader.readAsDataURL(file);
  });
}

async function handleSaveUnidade(event) {
  event.preventDefault();
  if (!(await inventorySyncPromise)) {
    alert(inventorySyncFailureMessage || "Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const existingId = document.getElementById("unidadeId").value;
  const oldUnit = state.unidades.find(unit => unit.id === existingId);
  const entries = Array.from(document.querySelectorAll("#unidadeEntradasMotos .unit-entry"));
  if (!entries.length || entries.length > 500) {
    alert("Adicione entre 1 e 500 motos para esta viagem.");
    return;
  }
  const tripNumber = uppercaseText(document.getElementById("unidadeViagemNumero").value);
  const tripDate = document.getElementById("unidadeViagemData").value;
  if (!existingId && (!tripNumber || !tripDate)) {
    alert("Informe o número e a data da viagem desta compra.");
    return;
  }
  let unitSaved = false;
  try {
    const submittedChassis = new Map();
    const note = uppercaseText(document.getElementById("unidadeObservacao").value);
    const submittedUnits = [];
    for (let index = 0; index < entries.length; index++) {
      const row = entries[index];
      const old = oldUnit && index === 0 ? oldUnit : null;
      const value = field => row.querySelector(`[data-unit-field="${field}"]`).value;
      const selectedModelId = value("modelo");
      const selectedModel = state.motos.find(moto => moto.id === selectedModelId);
      const manualModel = selectedModelId === "__manual__" ? value("modeloManual").trim() : "";
      if (selectedModelId === "__manual__" && !manualModel) {
        alert(`Informe o modelo da moto ${index + 1}.`);
        return;
      }
      const chassi = value("chassi").replace(/[^A-Z0-9]/gi, "").toUpperCase();
      if (chassi.length < 5) {
        alert(`Informe o chassi completo ou pelo menos os últimos 5 caracteres da moto ${index + 1}.`);
        return;
      }
      const numeroNota = uppercaseText(value("numeroNota"));
      const submittedDuplicate = submittedChassis.get(chassi);
      const existingDuplicate = state.unidades.find(unit =>
        String(unit.chassi || "").replace(/[^A-Z0-9]/gi, "").toUpperCase() === chassi
        && unit.id !== old?.id
      );
      if (submittedDuplicate || existingDuplicate) {
        const duplicateDetails = existingDuplicate
          ? `Cadastro existente: chassi ${existingDuplicate.chassi || chassi}, NF ${existingDuplicate.numeroNota || "não informada"}.`
          : `Já informado na moto ${submittedDuplicate.index + 1}: chassi ${submittedDuplicate.chassi}, NF ${submittedDuplicate.numeroNota || "não informada"}.`;
        alert(`O chassi ${chassi} da moto ${index + 1} já está cadastrado.\nNF informada agora: ${numeroNota || "não informada"}.\n${duplicateDetails}`);
        return;
      }
      submittedChassis.set(chassi, { index, chassi, numeroNota });
      const unit = {
        ...(old || {}),
        id: old?.id || (window.crypto && crypto.randomUUID
          ? crypto.randomUUID()
          : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, character => {
            const random = Math.random() * 16 | 0;
            return (character === "x" ? random : (random & 0x3 | 0x8)).toString(16);
          })),
        modeloId: selectedModel ? selectedModel.id : "",
        modelo: uppercaseText(selectedModel?.nome || manualModel || old?.modelo || ""),
        cor: uppercaseText(value("cor") === "__custom__" ? value("corManual") : value("cor")),
        ano: uppercaseText(value("ano")),
        chassi,
        renavam: value("renavam").replace(/\D/g, ""),
        placa: value("placa").replace(/[^A-Z0-9]/gi, "").toUpperCase(),
        status: value("status"),
        pedidoCodigo: old?.pedidoCodigo || "",
        entregaAnterior: old?.entregaAnterior || null,
        createdAt: old?.createdAt || new Date().toISOString(),
        numeroNota,
        comprador: uppercaseText(value("comprador")),
        concessionaria: uppercaseText(value("concessionaria")),
        cidadeCompra: uppercaseText(value("cidadeCompra")),
        ufCompra: value("ufCompra").trim().toUpperCase(),
        codigoDocumentoTipo: value("codigoDocumentoTipo"),
        codigoDocumento: value("codigoDocumento").trim(),
        dataFaturamento: value("dataFaturamento"),
        dataRecebimento: value("dataRecebimento"),
        viagemNumero: tripNumber,
        viagemData: tripDate,
        notaFiscalPath: old?.notaFiscalPath || "",
        crlvPath: old?.crlvPath || "",
        notaFiscalLocal: old?.notaFiscalLocal || null,
        crlvLocal: old?.crlvLocal || null,
        historico: old?.historico || []
      };
      if (["Vendida", "Entregue"].includes(unit.status) && (!unit.dataVenda || (!unit.cliente && !unit.loja))) {
        alert(`Para registrar a moto ${index + 1} como vendida ou entregue, informe a data da venda e o cliente ou a loja.`);
        return;
      }
      if (unit.status === "Entregue" && !unit.dataEntrega) {
        alert(`Informe a data da entrega da moto ${index + 1}.`);
        return;
      }
      if (old?.pedidoCodigo && (
        old.status !== unit.status
        || old.modeloId !== unit.modeloId
        || normalizeInventoryText(old.modelo) !== normalizeInventoryText(unit.modelo)
        || normalizeInventoryText(old.cor) !== normalizeInventoryText(unit.cor)
        || old.chassi !== unit.chassi
      )) {
        alert(`Esta unidade está vinculada ao pedido ${old.pedidoCodigo}. Altere modelo, cor, chassi ou situação pela área de entregas do pedido.`);
        return;
      }
      const movementChanged = !old
        || old.status !== unit.status
        || old.numeroNota !== unit.numeroNota
        || old.comprador !== unit.comprador
        || old.concessionaria !== unit.concessionaria
        || old.cidadeCompra !== unit.cidadeCompra
        || old.ufCompra !== unit.ufCompra
        || old.codigoDocumento !== unit.codigoDocumento
        || old.dataFaturamento !== unit.dataFaturamento
        || old.dataRecebimento !== unit.dataRecebimento
        || old.dataVenda !== unit.dataVenda
        || old.dataEntrega !== unit.dataEntrega
        || old.viagemNumero !== unit.viagemNumero
        || old.viagemData !== unit.viagemData
        || old.cliente !== unit.cliente
        || old.loja !== unit.loja
        || note;
      if (movementChanged) {
        unit.historico.push({
          status: unit.status,
          data: new Date().toLocaleString("pt-BR"),
          observacao: note || (old ? "Dados da unidade atualizados" : "Cadastro inicial")
        });
      }
      unit.notaFiscalFile = await readDocumentFile(row.querySelector('[data-unit-file="nota"]').files[0]);
      unit.crlvFile = await readDocumentFile(row.querySelector('[data-unit-file="crlv"]').files[0]);
      submittedUnits.push(unit);
    }
    if (canUseInventoryApi() && typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
      for (const unit of submittedUnits) {
        if (unit.notaFiscalFile) unit.notaFiscalPath = await SupabaseDB.uploadPrivateDocument(unit.id, "nota", unit.notaFiscalFile);
        if (unit.crlvFile) unit.crlvPath = await SupabaseDB.uploadPrivateDocument(unit.id, "crlv", unit.crlvFile);
        delete unit.notaFiscalFile;
        delete unit.crlvFile;
      }
      await saveCloudUnits(submittedUnits);
    } else {
      for (const unit of submittedUnits) {
        if (unit.notaFiscalFile) unit.notaFiscalLocal = unit.notaFiscalFile;
        if (unit.crlvFile) unit.crlvLocal = unit.crlvFile;
        delete unit.notaFiscalFile;
        delete unit.crlvFile;
      }
    }
    state.unidades = [
      ...submittedUnits.filter(unit => !state.unidades.some(current => current.id === unit.id)),
      ...state.unidades.map(current => submittedUnits.find(unit => unit.id === current.id) || current)
    ];
    Storage.saveUnidades(state.unidades);
    unitSaved = true;
    closeUnidadeModal();
    renderAdminUnidades();
    await reconcileInventoryReservations();
    showToast(`${submittedUnits.length} moto(s) salva(s) na viagem.`);
  } catch (error) {
    console.error("Erro ao salvar unidade:", error);
    alert(unitSaved
      ? `Unidade salva, mas não foi possível atualizar as reservas dos pedidos. ${error.message || ""}`
      : (error.message || "Não foi possível salvar a unidade."));
  }
}

async function openAdminUnitDocument(unitId, kind) {
  const unit = state.unidades.find(item => item.id === unitId);
  if (!unit) return;
  const localDocument = kind === "nota" ? unit.notaFiscalLocal : unit.crlvLocal;
  if (localDocument?.data) {
    window.open(localDocument.data, "_blank", "noopener,noreferrer");
    return;
  }
  if (!SupabaseDB?.isReady()) {
    alert("O documento não está disponível neste navegador.");
    return;
  }

  const documentWindow = window.open("about:blank", "_blank");
  if (!documentWindow) {
    alert("Permita a abertura de uma nova janela para baixar o documento.");
    return;
  }
  try {
    const response = await fetch(`/api/unidades?documento=${encodeURIComponent(unitId)}&tipo=${encodeURIComponent(kind)}`, {
      headers: { "x-admin-pin": state.adminPin }
    });
    if (!response.ok) throw new Error(await responseErrorMessage(response));
    const result = await response.json();
    if (!result.url) throw new Error("O servidor não retornou o link temporário do documento.");
    documentWindow.location = result.url;
  } catch (error) {
    documentWindow.close();
    alert(error.message || "Não foi possível abrir o documento.");
  }
}

async function responseErrorMessage(response) {
  if (response.status === 401) {
    return "A senha do painel não coincide com ADMIN_PIN no Vercel. Configure a mesma senha nas variáveis do projeto e faça um novo deploy.";
  }
  let message = `Falha no servidor (${response.status}).`;
  try {
    const result = await response.json();
    if (result.error) message = result.error;
  } catch (_) {}
  return message;
}

async function loadCloudUnits() {
  if (!canUseInventoryApi() || !SupabaseDB?.isReady()) return;
  const requestedPin = state.adminPin;
  const response = await fetch("/api/unidades", { headers: { "x-admin-pin": requestedPin } });
  if (!response.ok) throw new Error(await responseErrorMessage(response));
  const result = await response.json();
  if (!state.isAdminLoggedIn || state.adminPin !== requestedPin) return;
  state.unidades = result.unidades || [];
  Storage.saveUnidades(state.unidades);
  renderAdminUnidades();
}

async function refreshOrdersAndInventory() {
  if (!state.isAdminLoggedIn) return;
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    const ordersSynced = await SupabaseDB.syncOrders();
    if (!ordersSynced) {
      throw new Error("Não foi possível sincronizar pedidos do Supabase. Execute o supabase_schema.sql atualizado no projeto conectado e tente novamente.");
    }
  }
  await loadCloudUnits();
  if (!state.isAdminLoggedIn) return;
  await reconcileInventoryReservations();
  return true;
}

async function handlePublicDocumentSearch(event) {
  event.preventDefault();
  const input = document.getElementById("consultaDocumentoIdentificador");
  const result = document.getElementById("consultaDocumentosResultado");
  const identifier = input.value.trim().toUpperCase();
  result.classList.remove("hidden");
  result.innerHTML = `<p class="text-xs text-slate-500">Consultando...</p>`;
  try {
    const response = await fetch(`/api/unidades?consulta=${encodeURIComponent(identifier)}`);
    if (response.status === 404) {
      result.innerHTML = `<p class="text-sm text-amber-700">Não encontramos documentos para esse identificador.</p>`;
      return;
    }
    if (response.status === 400) {
      result.innerHTML = `<p class="text-sm text-amber-700">${escapeHtml(await responseErrorMessage(response))}</p>`;
      return;
    }
    if (!response.ok) throw new Error(await responseErrorMessage(response));
    const { moto, documentos } = await response.json();
    result.innerHTML = `<div class="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
      <p class="font-bold text-sm text-slate-900">${escapeHtml(moto.modelo)} · ${escapeHtml(moto.ano)} · ${escapeHtml(moto.cor)}</p>
      <div class="mt-3 flex flex-wrap gap-2">
        ${documentos.notaFiscal ? `<a href="${escapeHtml(documentos.notaFiscal)}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800">Visualizar / baixar NF</a>` : ""}
        ${documentos.crlv ? `<a href="${escapeHtml(documentos.crlv)}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-800">Visualizar / baixar CRLV</a>` : ""}
      </div>
      <p class="mt-2 text-[10px] text-slate-500">Acesso temporário e limitado aos documentos desta consulta.</p>
    </div>`;
  } catch (error) {
    console.error("Consulta de documentos falhou:", error);
    const message = error.message || "";
    const configurationMissing = /SUPABASE_URL|SUPABASE_SERVICE_ROLE_KEY|integração segura de unidades/i.test(message);
    result.innerHTML = configurationMissing
      ? `<p class="text-sm text-red-700">Consulta indisponível. Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY nas variáveis do servidor Vercel, confirme o bucket privado documentos-motos e publique um novo deploy.</p>`
      : `<p class="text-sm text-red-700">Consulta indisponível. Tente novamente mais tarde ou contate o administrador.</p>`;
  }
}

// Renderiza tabela de motos (desktop/tablet) e cards (celular) no painel admin
function renderAdminMotosTable() {
  const tbody = document.getElementById("adminMotosTableBody");
  const mobileContainer = document.getElementById("adminMotosCardsMobile");
  const badge = document.getElementById("adminTotalMotosBadge");
  if (badge) badge.textContent = state.motos.length;

  if (tbody) {
    tbody.innerHTML = state.motos.map(moto => {
      const mainImg = (moto.photos && moto.photos.length > 0) ? moto.photos[0] : "";
      const totalPhotos = moto.photos ? moto.photos.length : 0;
      const margem = moto.precoFaturado - moto.precoParaFaturar;

      return `
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="py-3 px-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-slate-100 p-1 border border-slate-200 shrink-0 overflow-hidden flex items-center justify-center">
                <img src="${mainImg}" alt="${escapeHtml(moto.nome)}" class="w-full h-full object-contain">
              </div>
              <div>
                <span class="font-bold text-slate-900 block">${escapeHtml(moto.nome)}</span>
                <span class="text-[11px] text-slate-500">${escapeHtml(moto.marca)} • ${totalPhotos} fotos cadastradas</span>
              </div>
            </div>
          </td>
          <td class="py-3 px-4">
            <span class="font-bold text-slate-800">${escapeHtml(moto.ano)}</span>
            <span class="block text-[11px] text-slate-500 mt-0.5">${escapeHtml(moto.cilindrada)}</span>
          </td>
          <td class="py-3 px-4">
            <span class="font-mono font-semibold text-slate-800">${formatMoney(moto.precoParaFaturar)}</span>
            <span class="block text-[10px] text-slate-400">Custo base fábrica</span>
          </td>
          <td class="py-3 px-4">
            <span class="font-mono font-bold text-red-600">${formatMoney(moto.precoFaturado)}</span>
            <span class="block text-[10px] text-emerald-600 font-medium">Margem: +${formatMoney(margem)}</span>
          </td>
          <td class="py-3 px-4">
            <div class="space-y-1">
              ${getAvailabilityBadge(moto.disponibilidade)}
              ${renderMotoTag(getMotoTag(moto))}
            </div>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="flex items-center justify-end gap-1.5">
              <button onclick="openEditMotoModal('${moto.id}')" class="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition" title="Editar Modelo">
                <i data-lucide="edit-3" class="w-4 h-4"></i>
              </button>
              <button onclick="deleteMoto('${moto.id}')" class="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Excluir Modelo">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  if (mobileContainer) {
    mobileContainer.innerHTML = state.motos.map(moto => {
      const mainImg = (moto.photos && moto.photos.length > 0) ? moto.photos[0] : "";
      return `
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-3 shadow-xs">
          <div class="flex items-center gap-3">
            <div class="w-14 h-14 rounded-xl bg-slate-100 p-1 border border-slate-200 shrink-0 overflow-hidden flex items-center justify-center">
              <img src="${mainImg}" alt="${escapeHtml(moto.nome)}" class="w-full h-full object-contain">
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold text-sm text-slate-900 truncate">${escapeHtml(moto.nome)}</span>
                ${renderMotoTag(getMotoTag(moto))}
              </div>
              <p class="text-[11px] text-slate-500">${escapeHtml(moto.marca)} • ${escapeHtml(moto.ano)} • ${escapeHtml(moto.cilindrada)}</p>
              <div class="mt-1">${getAvailabilityBadge(moto.disponibilidade)}</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div>
              <span class="text-[10px] text-slate-400 block uppercase font-bold">P/ Faturar</span>
              <span class="font-mono font-bold text-slate-800">${formatMoney(moto.precoParaFaturar)}</span>
            </div>
            <div>
              <span class="text-[10px] text-slate-400 block uppercase font-bold">Faturado</span>
              <span class="font-mono font-bold text-red-600">${formatMoney(moto.precoFaturado)}</span>
            </div>
          </div>
          <div class="flex gap-2">
            <button onclick="openEditMotoModal('${moto.id}')" class="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i> Editar
            </button>
            <button onclick="deleteMoto('${moto.id}')" class="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold rounded-xl flex items-center justify-center">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  lucide.createIcons();
}

// Excluir motocicleta
function deleteMoto(motoId) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;

  if (confirm(`Tem certeza que deseja excluir o modelo "${moto.nome}" do catálogo?`)) {
    state.motos = state.motos.filter(m => m.id !== motoId);
    delete state.retailPrices[motoId];
    if (typeof SupabaseDB === "undefined" || !SupabaseDB.isReady()) {
      Storage.saveRetailPrices(state.retailPrices);
    }
    Storage.saveMotos(state.motos);
    if (typeof SupabaseDB !== "undefined") SupabaseDB.deleteMoto(motoId);
    renderAdminMotosTable();
    renderAdminValores();
    showToast("Modelo excluído com sucesso.");
  }
}

// ============================================================================
// CADASTRO / EDIÇÃO DE MOTO (COM ATÉ 6 FOTOS E VALORES EDITÁVEIS)
// ============================================================================
function openEditMotoModal(motoId = null) {
  const modal = document.getElementById("modalEditMoto");
  const form = document.getElementById("formEditMoto");
  form.reset();

  state.editingMotoPhotoList = [];
  const editingMoto = motoId ? state.motos.find(item => item.id === motoId) : null;

  if (motoId) {
    const moto = editingMoto;
    if (!moto) return;

    document.getElementById("modalEditMotoTitle").textContent = "Editar Motocicleta 0 KM";
    document.getElementById("editMotoId").value = moto.id;
    document.getElementById("editMotoNome").value = moto.nome;
    document.getElementById("editMotoMarca").value = moto.marca;
    document.getElementById("editMotoAno").value = moto.ano;
    document.getElementById("editMotoCilindrada").value = moto.cilindrada;
    document.getElementById("editMotoDisponibilidade").value = moto.disponibilidade;
    document.getElementById("editMotoPrecoParaFaturar").value = formatPriceInput(moto.precoParaFaturar);
    document.getElementById("editMotoPrecoFaturado").value = formatPriceInput(moto.precoFaturado);
    document.getElementById("editMotoPrecoClienteFinal").value = state.retailPrices[moto.id]
      ? formatPriceInput(state.retailPrices[moto.id])
      : "";
    document.getElementById("editMotoTag").value = getMotoTag(moto);
    document.getElementById("editMotoCores").value = moto.cores ? moto.cores.join(", ") : "";

    const specs = moto.specs || {};
    document.getElementById("editSpecMotor").value = specs.motor || "";
    document.getElementById("editSpecPotencia").value = specs.potencia || "";
    document.getElementById("editSpecTransmissao").value = specs.transmissao || "";
    document.getElementById("editSpecPartida").value = specs.partida || "";
    document.getElementById("editSpecTanque").value = specs.tanque || "";
    document.getElementById("editSpecFreios").value = specs.freios || "";

    state.editingMotoPhotoList = (moto.photos && moto.photos.length > 0) ? [...moto.photos] : [];
  } else {
    document.getElementById("modalEditMotoTitle").textContent = "Cadastrar Nova Motocicleta 0 KM";
    document.getElementById("editMotoId").value = "";
    document.getElementById("editMotoMarca").value = "Honda";
    document.getElementById("editMotoAno").value = "2025/2025";
    document.getElementById("editMotoDisponibilidade").value = "Pronta Entrega";
    document.getElementById("editMotoPrecoClienteFinal").value = "";
    document.getElementById("editMotoTag").value = "";
    state.editingMotoPhotoList = [];
  }

  renderMotoColorAvailability(editingMoto ? editingMoto.disponibilidadeCores : {});
  document.getElementById("editMotoCores").oninput = () => {
    const draftStatuses = Array.from(document.querySelectorAll("#editMotoColorAvailability [data-color-availability]"))
      .map(row => row.querySelector("select").value);
    renderMotoColorAvailability({}, draftStatuses);
  };

  // Preenche a grade de 6 slots de fotos
  renderPhotoInputs();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  lucide.createIcons();
}

function renderMotoColorAvailability(savedStatuses = {}, draftStatuses = []) {
  const container = document.getElementById("editMotoColorAvailability");
  if (!container) return;
  const colors = document.getElementById("editMotoCores").value
    .split(",")
    .map(color => color.trim())
    .filter(Boolean);

  if (!colors.length) {
    container.innerHTML = `<p class="text-[11px] text-slate-500">Cadastre as cores acima para definir a disponibilidade de cada uma.</p>`;
    return;
  }

  const savedEntries = Object.entries(savedStatuses || {});
  const motoStatus = document.getElementById("editMotoDisponibilidade").value;
  const defaultStatus = ["Esgotado", "Indisponível"].includes(motoStatus)
    ? "Indisponível"
    : motoStatus === "Sob Reserva"
      ? "Sob Reserva"
      : ["Disponível para pedidos", "Sob Encomenda"].includes(motoStatus)
        ? "Disponível para pedidos"
        : "Disponível";
  container.innerHTML = colors.map((color, index) => {
    const savedEntry = savedEntries.find(([savedColor]) => normalizeMotoColor(savedColor) === normalizeMotoColor(color));
    const savedStatus = savedEntry && COLOR_AVAILABILITY_STATUSES.includes(savedEntry[1]) ? savedEntry[1] : defaultStatus;
    const status = draftStatuses[index] || savedStatus;
    return `<label class="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2" data-color-availability>
      <span class="min-w-0 truncate text-xs font-semibold text-slate-700">${escapeHtml(color)}</span>
      <select aria-label="Disponibilidade da cor ${escapeHtml(color)}" class="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs">
        ${COLOR_AVAILABILITY_STATUSES.map(option => `<option value="${option}" ${status === option ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </label>`;
  }).join("");
}

function closeEditMotoModal() {
  const modal = document.getElementById("modalEditMoto");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// Renderiza os 6 slots de fotos com suporte a URL e Upload de Arquivo
function renderPhotoInputs() {
  const container = document.getElementById("photoInputsGrid");
  
  // Garante que temos um array com 6 posições
  const slots = [];
  for (let i = 0; i < 6; i++) {
    slots.push(state.editingMotoPhotoList[i] || "");
  }

  container.innerHTML = slots.map((photoUrl, i) => `
    <div class="p-3 bg-white border border-slate-200 rounded-xl flex flex-col justify-between space-y-2">
      <div class="flex items-center justify-between text-[11px] font-bold text-slate-600">
        <span>Foto ${i + 1} ${i === 0 ? '(Principal)' : ''}</span>
        ${photoUrl ? `
          <button type="button" onclick="removePhotoSlot(${i})" class="text-red-500 hover:text-red-700">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        ` : ''}
      </div>

      <!-- Preview da foto -->
      <div class="aspect-video bg-slate-50 border border-slate-100 rounded-lg overflow-hidden flex items-center justify-center relative group">
        ${photoUrl ? `
          <img src="${photoUrl}" alt="Preview Foto ${i + 1}" class="w-full h-full object-contain">
        ` : `
          <div class="text-center text-slate-400 p-2">
            <i data-lucide="image" class="w-5 h-5 mx-auto mb-1"></i>
            <span class="text-[10px] block">Sem imagem</span>
          </div>
        `}
      </div>

      <!-- URL Input -->
      <input 
        type="text" 
        data-preserve-case
        placeholder="Cole a URL da foto..." 
        value="${photoUrl}" 
        onchange="updatePhotoSlotUrl(${i}, this.value)"
        class="w-full px-2 py-1 text-[11px] bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:border-red-500"
      >

      <!-- Botão de Upload de Arquivo Local -->
      <label class="w-full py-1 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-semibold rounded-lg text-center cursor-pointer flex items-center justify-center gap-1 transition">
        <i data-lucide="upload" class="w-3 h-3"></i>
        <span>Carregar Imagem</span>
        <input type="file" accept="image/*" class="hidden" onchange="handlePhotoUpload(${i}, event)">
      </label>
    </div>
  `).join("");

  lucide.createIcons();
}

function updatePhotoSlotUrl(index, url) {
  state.editingMotoPhotoList[index] = url.trim();
  renderPhotoInputs();
}

function removePhotoSlot(index) {
  state.editingMotoPhotoList[index] = "";
  renderPhotoInputs();
}

async function handlePhotoUpload(index, event) {
  const file = event.target.files[0];
  if (!file) return;

  try {
    state.editingMotoPhotoList[index] = await compressMotoPhoto(file);
    renderPhotoInputs();
    showToast(`Foto ${index + 1} carregada!`);
  } catch (error) {
    console.error("Erro ao processar imagem da motocicleta:", error);
    showToast("Não foi possível processar essa imagem.");
  }
}

function compressMotoPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Não foi possível ler a imagem."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Formato de imagem inválido."));
      image.onload = () => {
        const source = String(reader.result || "");
        const maxDimension = 1600;
        const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          resolve(source);
          return;
        }

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", 0.78);
        resolve(compressed.length < source.length ? compressed : source);
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Salva a motocicleta (cria ou atualiza)
async function handleSaveMoto(e) {
  e.preventDefault();
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady() && !state.retailPricesLoaded) {
    showToast("Aguarde o carregamento dos valores internos antes de salvar.");
    return;
  }
  const motosBeforeSave = state.motos.slice();

  const id = document.getElementById("editMotoId").value;
  const nome = uppercaseText(document.getElementById("editMotoNome").value);
  const marca = uppercaseText(document.getElementById("editMotoMarca").value);
  const ano = uppercaseText(document.getElementById("editMotoAno").value);
  const cilindrada = uppercaseText(document.getElementById("editMotoCilindrada").value);
  const disponibilidade = document.getElementById("editMotoDisponibilidade").value;
  const precoParaFaturar = parsePriceInput(document.getElementById("editMotoPrecoParaFaturar").value);
  const precoFaturado = parsePriceInput(document.getElementById("editMotoPrecoFaturado").value);
  const retailPriceValue = document.getElementById("editMotoPrecoClienteFinal").value.trim();
  const precoClienteFinal = retailPriceValue ? parsePriceInput(retailPriceValue) : 0;
  if (!Number.isFinite(precoParaFaturar) || !Number.isFinite(precoFaturado)
    || !Number.isFinite(precoClienteFinal) || precoParaFaturar < 0 || precoFaturado < 0 || precoClienteFinal < 0) {
    alert("Informe preços válidos, por exemplo: 14.500 ou 14.500,50.");
    return;
  }
  const tag = document.getElementById("editMotoTag").value;
  const destaque = tag === "Promoção";
  const coresRaw = document.getElementById("editMotoCores").value;

  const cores = coresRaw ? coresRaw.split(",").map(uppercaseText).filter(Boolean) : ["Padrão"];
  const disponibilidadeCores = Object.fromEntries(
    Array.from(document.querySelectorAll("#editMotoColorAvailability [data-color-availability]"))
      .map(row => [uppercaseText(row.querySelector("span").textContent), row.querySelector("select").value])
  );

  // Filtra fotos preenchidas
  const finalPhotos = state.editingMotoPhotoList.filter(p => p && p.trim().length > 0);
  if (finalPhotos.length === 0) {
    finalPhotos.push("https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80");
  }

  const specs = {
    motor: uppercaseText(document.getElementById("editSpecMotor").value),
    potencia: uppercaseText(document.getElementById("editSpecPotencia").value),
    transmissao: uppercaseText(document.getElementById("editSpecTransmissao").value),
    partida: uppercaseText(document.getElementById("editSpecPartida").value),
    tanque: uppercaseText(document.getElementById("editSpecTanque").value),
    freios: uppercaseText(document.getElementById("editSpecFreios").value)
  };

  let savedMoto = null;

  if (id) {
    // Atualização
    const index = state.motos.findIndex(m => m.id === id);
    if (index > -1) {
      savedMoto = {
        ...state.motos[index],
        nome,
        marca,
        ano,
        cilindrada,
        disponibilidade,
        precoParaFaturar,
        precoFaturado,
        destaque,
        tag,
        cores,
        disponibilidadeCores,
        specs,
        photos: finalPhotos
      };
      state.motos[index] = savedMoto;
    }
  } else {
    // Nova motocicleta
    const newId = "moto-" + Date.now();
    savedMoto = {
      id: newId,
      nome,
      marca,
      ano,
      cilindrada,
      disponibilidade,
      precoParaFaturar,
      precoFaturado,
      destaque,
      tag,
      cores,
      disponibilidadeCores,
      specs,
      photos: finalPhotos
    };
    state.motos.unshift(savedMoto);
  }

  if (!savedMoto) return;

  let savedInCloud = false;
  try {
    if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
      savedMoto.photos = await SupabaseDB.uploadMotoPhotos(savedMoto);
      const result = await SupabaseDB.saveMoto(savedMoto);
      if (!result) throw new Error("O Supabase não confirmou o salvamento.");
      savedInCloud = true;
    }
  } catch (error) {
    state.motos = motosBeforeSave;
    console.error("Erro ao salvar motocicleta no Supabase:", error);
    const detail = typeof error?.message === "string" ? error.message : "Erro desconhecido.";
    showToast(`Falha ao salvar na nuvem: ${detail}`);
    return;
  }

  let localSaveFailed = false;
  try {
    Storage.saveMotos(state.motos);
  } catch (error) {
    if (!savedInCloud) {
      state.motos = motosBeforeSave;
      console.error("Armazenamento local cheio ao salvar motocicleta:", error);
      showToast("Sem espaço local. Reduza as fotos ou conecte o Supabase.");
      return;
    }
    localSaveFailed = true;
    console.warn("Moto salva na nuvem, mas o cache local está cheio:", error);
  }

  try {
    await saveAdminRetailPrice(savedMoto.id, precoClienteFinal);
  } catch (error) {
    console.error("Erro ao salvar preço interno para cliente final:", error);
    showToast(`Modelo salvo, mas o preço interno não foi salvo: ${error.message}`);
    return;
  }

  closeEditMotoModal();
  renderAdminMotosTable();
  renderAdminValores();
  renderCatalog();
  showToast(localSaveFailed
    ? "Moto salva na nuvem; o armazenamento local está cheio."
    : (id ? "Motocicleta atualizada com sucesso!" : "Nova motocicleta cadastrada com sucesso!"));
}

// ============================================================================
// UTILITÁRIOS DE PEDIDOS, ENTREGAS E RELATÓRIOS
// ============================================================================
function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDateBR(dateStr) {
  if (!dateStr) return "-";
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  }
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return String(dateStr);
  return parsed.toLocaleDateString("pt-BR");
}

function normalizeOrder(raw) {
  const o = raw || {};
  const loj = o.lojista || {};
  const pag = o.pagamento || {};
  const ent = o.entrega || {};
  const fallbackDate = o.data ? String(o.data).slice(0, 10) : getTodayISO();

  return {
    id: o.id || ("PED-" + Math.floor(10000 + Math.random() * 90000)),
    db_id: o.db_id || undefined,
    data: o.data || new Date().toISOString(),
    dataPedido: o.dataPedido || fallbackDate,
    status: o.status || "Recebido",
    tipoCliente: o.tipoCliente === "cliente_final" ? "cliente_final" : "lojista",
    tipoRegistro: o.tipoRegistro === "venda_direta" ? "venda_direta" : "pedido",
    vendedor: String(o.vendedor || ""),
    lojista: {
      nome: loj.nome || "",
      responsavel: loj.responsavel || "",
      cnpj: loj.cnpj || "",
      endereco: loj.endereco || "",
      telefone: loj.telefone || "",
      cidade: loj.cidade || "",
      uf: loj.uf || "",
      observacoes: loj.observacoes || ""
    },
    pagamento: {
      momento: pag.momento || "Na entrega",
      faturamento: pag.faturamento || "Pra faturar",
      status: pag.status || "Pendente"
    },
    entrega: {
      status: ent.status || "Aguardando entrega",
      lojaOrigem: ent.lojaOrigem || "",
      dataRecebimento: ent.dataRecebimento || "",
      dataEntregaPrevista: ent.dataEntregaPrevista || "",
      dataEntregue: ent.dataEntregue || "",
      chassiUltimos5: ent.chassiUltimos5 || "",
      placa: ent.placa || "",
      unidades: Array.isArray(ent.unidades) ? ent.unidades : [],
      extrasDia: Array.isArray(ent.extrasDia) ? ent.extrasDia : [],
      observacoes: ent.observacoes || ""
    },
    itens: Array.isArray(o.itens) ? o.itens : [],
    totalUnits: Number(o.totalUnits) || (Array.isArray(o.itens) ? o.itens.reduce((s, i) => s + (Number(i.quantidade) || 0), 0) : 0),
    totalValor: Number(o.totalValor) || (Array.isArray(o.itens) ? o.itens.reduce((s, i) => s + ((Number(i.quantidade) || 0) * (Number(i.precoUnitario) || 0)), 0) : 0)
  };
}

function getOrderAllItems(order) {
  const base = Array.isArray(order.itens) ? order.itens : [];
  const extras = (order.entrega && Array.isArray(order.entrega.extrasDia)) ? order.entrega.extrasDia : [];
  return [
    ...base.map(i => ({ ...i, isExtra: false })),
    ...extras.map(i => ({ ...i, isExtra: true }))
  ];
}

function getOrderItemColorLabel(order, itemIndex, item) {
  if (item.cor) return item.cor;
  const items = getOrderAllItems(order);
  const start = items.slice(0, itemIndex).reduce((total, previous) => total + (Number(previous.quantidade) || 0), 0);
  const allocations = (order.entrega?.unidades || []).slice(start, start + (Number(item.quantidade) || 0));
  const colors = Array.from(new Set(allocations.map(allocation => {
    const unit = (state.unidades || []).find(candidate => candidate.id === allocation.unitId);
    return allocation.cor || unit?.cor || "";
  }).filter(Boolean)));
  return colors.join(", ") || "Definida na compra";
}

function getOrderDemandSlots(order) {
  return getOrderAllItems(order).flatMap(item =>
    Array.from({ length: Math.max(0, Number(item.quantidade) || 0) }, () => item)
  );
}

function unitMatchesOrderItem(unit, item) {
  const inventoryModel = normalizeInventoryText(unit.modelo);
  const requestedModel = normalizeInventoryText(item.nome);
  const modelMatches = (unit.modeloId && item.id && unit.modeloId === item.id)
    || (requestedModel && inventoryModel === requestedModel);
  if (!modelMatches) return false;

  const requestedColor = normalizeInventoryText(item.cor);
  if (!requestedColor || ["padrao", "qualquer", "variada"].includes(requestedColor)) return true;
  const inventoryColor = normalizeInventoryText(unit.cor);
  return inventoryColor === requestedColor;
}

function getDeliveryUnitOptions(order, item, rowIndex, currentUnitId) {
  const reservedByOtherOrders = new Set();
  for (const otherOrder of state.orders || []) {
    if (otherOrder.id === order.id || otherOrder.status === "Cancelado"
      || normalizeOrder(otherOrder).entrega.status === "Entregue") continue;
    for (const allocation of normalizeOrder(otherOrder).entrega.unidades) {
      if (allocation.unitId) reservedByOtherOrders.add(allocation.unitId);
    }
  }
  const reservedByOtherRows = new Set((order.entrega.unidades || [])
    .filter((_, index) => index !== rowIndex)
    .map(allocation => allocation.unitId)
    .filter(Boolean));

  return (state.unidades || [])
    .filter(unit => unitMatchesOrderItem(unit, item)
      && (isReservableUnit(unit) || unit.id === currentUnitId)
      && (!unit.pedidoCodigo || unit.pedidoCodigo === order.id)
      && (!reservedByOtherOrders.has(unit.id) || unit.id === currentUnitId)
      && (!reservedByOtherRows.has(unit.id) || unit.id === currentUnitId))
    .sort((a, b) => `${inventoryUnitSortKey(a)}:${a.id}`.localeCompare(`${inventoryUnitSortKey(b)}:${b.id}`));
}

function validateDeliveryUnitSelections(order, allocations, previouslyDelivered) {
  const reservedByOtherOrders = new Set();
  for (const otherOrder of state.orders || []) {
    if (otherOrder.id === order.id || otherOrder.status === "Cancelado"
      || normalizeOrder(otherOrder).entrega.status === "Entregue") continue;
    for (const allocation of normalizeOrder(otherOrder).entrega.unidades) {
      if (allocation.unitId) reservedByOtherOrders.add(allocation.unitId);
    }
  }

  const selectedIds = allocations.map(allocation => allocation.unitId).filter(Boolean);
  if (new Set(selectedIds).size !== selectedIds.length) {
    throw new Error("Selecione uma moto diferente para cada unidade deste pedido.");
  }
  for (let index = 0; index < allocations.length; index++) {
    const allocation = allocations[index];
    if (!allocation.unitId) continue;
    const unit = (state.unidades || []).find(candidate => candidate.id === allocation.unitId);
    if (!unit || !unitMatchesOrderItem(unit, {
      id: allocation.id || "",
      nome: allocation.modelo,
      cor: allocation.cor
    })) {
      throw new Error("A moto selecionada não corresponde ao modelo ou à cor deste pedido. Atualize o estoque e tente novamente.");
    }
    const isExistingDelivery = previouslyDelivered && unit.status === "Entregue" && unit.pedidoCodigo === order.id;
    if ((!isReservableUnit(unit) && !isExistingDelivery)
      || (unit.pedidoCodigo && unit.pedidoCodigo !== order.id)
      || reservedByOtherOrders.has(unit.id)) {
      throw new Error("Uma das motos selecionadas já foi reservada para outro pedido ou não está disponível.");
    }
  }
}

function inventoryUnitSortKey(unit) {
  return unit.dataFaturamento || unit.createdAt || "9999-12-31";
}

function getModelForUnit(unit) {
  return state.motos.find(moto => unit.modeloId && moto.id === unit.modeloId)
    || state.motos.find(moto => normalizeInventoryText(moto.nome) === normalizeInventoryText(unit.modelo));
}

function parseDisplacement(value) {
  const match = String(value || "").match(/\d+(?:[.,]\d+)*/);
  if (!match) return null;

  let numeric = match[0];
  if (numeric.includes(".") && numeric.includes(",")) {
    numeric = numeric.lastIndexOf(",") > numeric.lastIndexOf(".")
      ? numeric.replace(/\./g, "").replace(",", ".")
      : numeric.replace(/,/g, "");
  } else if (numeric.includes(",")) {
    numeric = numeric.replace(",", ".");
  } else if (/^\d{1,3}\.\d{3}$/.test(numeric)) {
    numeric = numeric.replace(".", "");
  }

  const displacement = Number(numeric);
  return Number.isFinite(displacement) ? displacement : null;
}

async function reconcileInventoryReservations() {
  const orders = (state.orders || []).map(normalizeOrder);
  const originalUnits = state.unidades || [];
  const units = originalUnits.map(unit => ({ ...unit }));
  const originalUnitsById = new Map(originalUnits.map(unit => [unit.id, unit]));
  const originalRows = new Map(orders.map(order => [
    order.id,
    JSON.stringify((state.orders.find(existing => existing.id === order.id) || {}).entrega?.unidades || [])
  ]));
  const originalStatuses = new Map(orders.map(order => [
    order.id,
    (state.orders.find(existing => existing.id === order.id) || {}).status
  ]));
  const activeOrders = orders
    .filter(order => order.status !== "Cancelado" && order.entrega.status !== "Entregue")
    .sort((a, b) =>
      `${a.data || a.dataPedido || ""}:${a.id}`.localeCompare(`${b.data || b.dataPedido || ""}:${b.id}`)
    );
  const deliveredOrderIds = new Set(orders
    .filter(order => order.entrega.status === "Entregue")
    .map(order => order.id));
  const usedUnitIds = new Set();
  const assignedOrderByUnit = new Map();
  const unitsById = new Map(units.map(unit => [unit.id, unit]));
  const sortedUnits = units.slice().sort((a, b) =>
    `${inventoryUnitSortKey(a)}:${a.id}`.localeCompare(`${inventoryUnitSortKey(b)}:${b.id}`)
  );

  const completedOrders = orders
    .filter(order => order.entrega.status === "Entregue")
    .sort((a, b) =>
      `${a.data || a.dataPedido || ""}:${a.id}`.localeCompare(`${b.data || b.dataPedido || ""}:${b.id}`)
    );
  for (const order of completedOrders) {
    const slots = getOrderDemandSlots(order);
    const existingRows = order.entrega.unidades || [];
    const rows = slots.map((item, index) => {
      const previous = existingRows[index] || (slots.length === 1 ? {
        chassi5: order.entrega.chassiUltimos5,
        placa: order.entrega.placa
      } : {});
      const canAttach = unit => unit
        && !usedUnitIds.has(unit.id)
        && unitMatchesOrderItem(unit, item)
        && (
          isReservableUnit(unit)
          || (unit.status === "Vendida" && (!unit.pedidoCodigo || unit.pedidoCodigo === order.id))
          || (unit.status === "Entregue" && (!unit.pedidoCodigo || unit.pedidoCodigo === order.id))
        );
      let unit = previous.unitId ? unitsById.get(previous.unitId) : null;
      if (!canAttach(unit)) unit = null;
      if (!unit && previous.chassi5) {
        const chassi5 = normalizeInventoryText(previous.chassi5).replace(/[^a-z0-9]/g, "");
        unit = sortedUnits.find(candidate =>
          canAttach(candidate)
          && normalizeInventoryText(candidate.chassi).replace(/[^a-z0-9]/g, "").endsWith(chassi5)
        );
      }
      if (!unit && previous.placa) {
        const placa = normalizeInventoryText(previous.placa).replace(/[^a-z0-9]/g, "");
        unit = sortedUnits.find(candidate =>
          canAttach(candidate)
          && normalizeInventoryText(candidate.placa).replace(/[^a-z0-9]/g, "") === placa
        );
      }
      if (!unit) return { ...previous, unitId: "" };

      usedUnitIds.add(unit.id);
      assignedOrderByUnit.set(unit.id, order.id);
      if (unit.status !== "Entregue") {
        unit.entregaAnterior = {
          status: unit.status,
          dataVenda: unit.dataVenda || "",
          dataEntrega: unit.dataEntrega || "",
          cliente: unit.cliente || "",
          loja: unit.loja || "",
          cidadeDestino: unit.cidadeDestino || ""
        };
        unit.status = "Entregue";
        unit.dataVenda = unit.dataVenda || order.dataPedido || order.entrega.dataEntregue || getTodayISO();
        unit.dataEntrega = order.entrega.dataEntregue || getTodayISO();
        if (order.tipoCliente === "cliente_final") unit.cliente = unit.cliente || order.lojista.nome;
        else unit.loja = unit.loja || order.lojista.nome;
        unit.cidadeDestino = unit.cidadeDestino || order.lojista.cidade || "";
        unit.historico = [...(unit.historico || []), {
          status: "Entregue",
          data: new Date().toLocaleString("pt-BR"),
          observacao: `Entrega anterior do pedido ${order.id} vinculada ao estoque`
        }].slice(-100);
      }
      unit.pedidoCodigo = order.id;
      return {
        ...previous,
        unitId: unit.id,
        modelo: item.nome || previous.modelo || "",
        cor: item.cor || unit.cor || previous.cor || "",
        chassi5: String(unit.chassi || "").slice(-5),
        placa: unit.placa || ""
      };
    });
    order.entrega.unidades = rows;
    order.entrega.chassiUltimos5 = rows.map(unit => unit.chassi5).filter(Boolean).join(", ");
    order.entrega.placa = rows.map(unit => unit.placa).filter(Boolean).join(", ");
  }

  for (const order of activeOrders) {
    const slots = getOrderDemandSlots(order);
    const existingRows = order.entrega.unidades || [];
    const assignedRows = slots.map((item, index) => {
      const previous = existingRows[index] || {};
      const preferredId = previous.unitId;
      const isExplicitAdminSelection = order.tipoRegistro === "venda_direta"
        || previous.selecionadoPeloAdministrador === true;
      let unit = isExplicitAdminSelection && preferredId ? unitsById.get(preferredId) : null;
      if (unit && (
        usedUnitIds.has(unit.id)
        || !unitMatchesOrderItem(unit, item)
        || (unit.status !== "Entregue"
          && unit.pedidoCodigo
          && unit.pedidoCodigo !== order.id)
        || (!isReservableUnit(unit) && unit.status !== "Vendida")
      )) {
        unit = null;
      }
      // Pedidos recebidos permanecem sem veículo até o administrador fazer a seleção.
      // Somente vendas diretas já informam uma unidade e podem manter a reserva aqui.

      if (unit) {
        usedUnitIds.add(unit.id);
        assignedOrderByUnit.set(unit.id, order.id);
      }
      return {
        ...previous,
        unitId: unit?.id || "",
        selecionadoPeloAdministrador: unit?.id
          ? (order.tipoRegistro === "venda_direta" || previous.selecionadoPeloAdministrador === true)
          : false,
        modelo: item.nome || previous.modelo || "",
        cor: item.cor || unit?.cor || previous.cor || "",
        chassi5: unit
          ? String(unit.chassi || "").slice(-5)
          : (previous.unitId ? "" : (previous.chassi5 || "")),
        placa: unit ? (unit.placa || "") : (previous.unitId ? "" : (previous.placa || ""))
      };
    });
    order.entrega.unidades = assignedRows;
    order.entrega.chassiUltimos5 = assignedRows.map(unit => unit.chassi5).filter(Boolean).join(", ");
    order.entrega.placa = assignedRows.map(unit => unit.placa).filter(Boolean).join(", ");
    if (order.tipoRegistro !== "venda_direta"
      && ["Recebido", "Em análise", "Aprovado", "Sob Reserva", "Disponível para pedidos", "Separando pedido", "Aguardando chassi", "Faturado", "Em trânsito", "Enviado"].includes(order.status)) {
      order.status = slots.length > 0 && assignedRows.every(unit => unit.unitId)
        ? "Em trânsito"
        : "Aguardando chassi";
    }
  }

  for (const order of orders) {
    if (order.status === "Cancelado" && order.entrega.status !== "Entregue") {
      order.entrega.unidades = (order.entrega.unidades || []).map(unit => ({
        ...unit,
        unitId: "",
        chassi5: unit.unitId ? "" : unit.chassi5,
        placa: unit.unitId ? "" : unit.placa
      }));
      order.entrega.chassiUltimos5 = order.entrega.unidades.map(unit => unit.chassi5).filter(Boolean).join(", ");
      order.entrega.placa = order.entrega.unidades.map(unit => unit.placa).filter(Boolean).join(", ");
    }
  }

  for (const unit of units) {
    if (unit.status === "Entregue") {
      if (!deliveredOrderIds.has(unit.pedidoCodigo)) unit.pedidoCodigo = "";
      continue;
    }
    if (isReservableUnit(unit) || unit.status === "Vendida") {
      unit.pedidoCodigo = assignedOrderByUnit.get(unit.id) || "";
    }
  }

  const changedUnits = units.filter(unit => {
    const original = originalUnitsById.get(unit.id);
    return original && (
      (original.pedidoCodigo || "") !== (unit.pedidoCodigo || "")
      || original.status !== unit.status
      || original.dataVenda !== unit.dataVenda
      || original.dataEntrega !== unit.dataEntrega
      || original.cliente !== unit.cliente
      || original.loja !== unit.loja
      || original.cidadeDestino !== unit.cidadeDestino
      || JSON.stringify(original.entregaAnterior || null) !== JSON.stringify(unit.entregaAnterior || null)
      || JSON.stringify(original.historico || []) !== JSON.stringify(unit.historico || [])
    );
  });
  if (changedUnits.length) await saveCloudUnits(changedUnits);

  const changedOrders = orders.filter(order =>
    originalRows.get(order.id) !== JSON.stringify(order.entrega.unidades || [])
    || originalStatuses.get(order.id) !== order.status
  );
  state.unidades = units;
  state.orders = orders;
  Storage.saveUnidades(units);
  Storage.saveOrders(orders);
  if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
    await Promise.all(changedOrders.map(order => SupabaseDB.updateOrder(order, false)));
  }
  renderAdminUnidades();
  renderAdminPedidos();
  renderAdminEntregas();
}

function getUnassignedOrderUnits(order) {
  const slots = getOrderDemandSlots(order);
  return slots.filter((_, index) => {
    const allocation = order.entrega.unidades[index];
    const unit = allocation?.unitId && state.unidades.find(item => item.id === allocation.unitId);
    return !unit || !isUnitAssignedToOrder(unit, order.id);
  });
}

async function saveOrderUnitsAsDelivered(order, deliveryDate) {
  const missing = getUnassignedOrderUnits(order);
  if (missing.length) {
    throw new Error(`Ainda faltam ${missing.length} unidade(s) recebida(s) no estoque para vincular ao pedido. Registre o recebimento das motos antes de concluir a entrega.`);
  }

  const units = state.unidades.map(unit => ({ ...unit }));
  const updates = [];
  const deliveryTarget = order.tipoCliente === "cliente_final"
    ? { cliente: order.lojista.nome, loja: "" }
    : { cliente: "", loja: order.lojista.nome };

  for (const allocation of order.entrega.unidades) {
    const unit = units.find(item => item.id === allocation.unitId);
    if (!unit) continue;
    if (unit.status === "Entregue") {
      if (isUnitAssignedToOrder(unit, order.id) && unit.dataEntrega !== deliveryDate) {
        unit.dataEntrega = deliveryDate;
        unit.historico = [...(unit.historico || []), {
          status: "Entregue",
          data: new Date().toLocaleString("pt-BR"),
          observacao: `Data de entrega atualizada no registro ${order.id}`
        }].slice(-100);
        updates.push(unit);
      }
      continue;
    }
    if (!isUnitAssignedToOrder(unit, order.id) || unit.status === "Entregue") {
      throw new Error("Uma das motos reservadas mudou de situação. Atualize as unidades e tente novamente.");
    }
    unit.entregaAnterior = {
      status: unit.status,
      dataVenda: unit.dataVenda || "",
      dataEntrega: unit.dataEntrega || "",
      cliente: unit.cliente || "",
      loja: unit.loja || "",
      cidadeDestino: unit.cidadeDestino || ""
    };
    unit.status = "Entregue";
    unit.dataVenda = unit.dataVenda || order.dataPedido || deliveryDate;
    unit.dataEntrega = deliveryDate;
    unit.cliente = unit.cliente || deliveryTarget.cliente;
    unit.loja = unit.loja || deliveryTarget.loja;
    unit.cidadeDestino = unit.cidadeDestino || order.lojista.cidade || "";
    unit.historico = [...(unit.historico || []), {
      status: "Entregue",
      data: new Date().toLocaleString("pt-BR"),
      observacao: `Entrega do pedido ${order.id}`
    }].slice(-100);
    updates.push(unit);
  }

  await saveCloudUnits(updates);
  const updatedById = new Map(updates.map(unit => [unit.id, unit]));
  state.unidades = units.map(unit => updatedById.get(unit.id) || unit);
  Storage.saveUnidades(state.unidades);
  order.entrega.chassiUltimos5 = order.entrega.unidades.map(unit => unit.chassi5).filter(Boolean).join(", ");
  order.entrega.placa = order.entrega.unidades.map(unit => unit.placa).filter(Boolean).join(", ");
  order.entrega.status = "Entregue";
  order.entrega.dataEntregue = deliveryDate;
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") await SupabaseDB.updateOrder(order, false);
}

async function restoreOrderUnitsToStock(orderId) {
  const updates = state.unidades
    .filter(unit => unit.pedidoCodigo === orderId && unit.status === "Entregue" && unit.entregaAnterior)
    .map(unit => {
      const previous = unit.entregaAnterior;
      return {
        ...unit,
        status: previous.status || "Disponível",
        dataVenda: previous.dataVenda || "",
        dataEntrega: previous.dataEntrega || "",
        cliente: previous.cliente || "",
        loja: previous.loja || "",
        cidadeDestino: previous.cidadeDestino || "",
        entregaAnterior: null,
        historico: [...(unit.historico || []), {
          status: previous.status || "Disponível",
          data: new Date().toLocaleString("pt-BR"),
          observacao: `Entrega do pedido ${orderId} reaberta`
        }].slice(-100)
      };
    });
  await saveCloudUnits(updates);
  const updatedById = new Map(updates.map(unit => [unit.id, unit]));
  state.unidades = state.unidades.map(unit => updatedById.get(unit.id) || unit);
  Storage.saveUnidades(state.unidades);
}

function getOrderCombinedUnits(order) {
  return getOrderAllItems(order).reduce((s, it) => s + (Number(it.quantidade) || 0), 0);
}

function getOrderCombinedValor(order) {
  return getOrderAllItems(order).reduce((s, it) => s + ((Number(it.quantidade) || 0) * (Number(it.precoUnitario) || 0)), 0);
}

function getPaymentMomentLabel(momento) {
  return momento === "Adiantado" ? "Pagamento imediato via PIX" : "Na entrega";
}

function getPaymentBadgesHtml(order) {
  const pag = (order && order.pagamento) || {};
  const isFinalizado = pag.status === "Finalizado";
  const statusBadge = isFinalizado
    ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">Tudo finalizado</span>`
    : `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-200">Ficou pendente</span>`;

  return `
    <div class="flex flex-wrap items-center gap-1.5">
      <span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">${escapeHtml(getPaymentMomentLabel(pag.momento))}</span>
      <span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">${escapeHtml(pag.faturamento || "Pra faturar")}</span>
      ${statusBadge}
    </div>
  `;
}

function getDeliveryStatusBadgeHtml(status) {
  if (status === "Entregue") {
    return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">Entregue</span>`;
  }
  if (status === "Comprou mais no dia") {
    return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">Comprou mais no dia</span>`;
  }
  if (status === "Adiado") {
    return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">Adiado</span>`;
  }
  return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">Aguardando entrega</span>`;
}

function getOrderStatusBadgeHtml(status) {
  const styles = {
    "Em trânsito": "bg-cyan-100 text-cyan-800 border-cyan-200",
    "Aguardando chassi": "bg-amber-100 text-amber-800 border-amber-200",
    Cancelado: "bg-red-100 text-red-800 border-red-200"
  };
  const style = styles[status] || "bg-slate-100 text-slate-700 border-slate-200";
  return `<span class="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full border ${style}">${escapeHtml(status || "Recebido")}</span>`;
}

// ============================================================================
// GESTÃO DE PEDIDOS NO PAINEL ADMINISTRATIVO
// ============================================================================
function renderAdminPedidos() {
  const container = document.getElementById("adminPedidosContainer");
  if (!container) return;

  state.orders = (state.orders || []).map(normalizeOrder);
  const pedidos = state.orders.filter(order =>
    order.tipoRegistro !== "venda_direta" && order.entrega.status !== "Entregue"
  );
  const badge = document.getElementById("adminTotalPedidosBadge");
  if (badge) badge.textContent = pedidos.length;
  const pendingBadge = document.getElementById("adminPedidosPendentes");
  if (pendingBadge) {
    pendingBadge.textContent = pedidos.filter(order =>
      !["Faturado", "Em trânsito", "Enviado", "Cancelado"].includes(order.status)
    ).length;
  }

  const filterStatusEl = document.getElementById("adminFilterStatusPedido");
  const filterPagEl = document.getElementById("adminFilterPagamentoPedido");
  const searchEl = document.getElementById("adminSearchPedido");

  const filterStatus = filterStatusEl ? filterStatusEl.value : "todos";
  const filterPag = filterPagEl ? filterPagEl.value : "todos";
  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";

  let list = pedidos;
  if (filterStatus === "pendentes") {
    list = list.filter(o => !["Faturado", "Em trânsito", "Enviado", "Cancelado"].includes(o.status));
  } else if (filterStatus !== "todos") {
    list = list.filter(o => o.status === filterStatus);
  }
  if (filterPag !== "todos") {
    list = list.filter(o => (o.pagamento?.status || "Pendente") === filterPag);
  }
  if (query) {
    list = list.filter(o => {
      const itemsText = getOrderAllItems(o).map(i => `${i.nome} ${i.cor}`).join(" ").toLowerCase();
      return (
        (o.id || "").toLowerCase().includes(query) ||
        (o.lojista.nome || "").toLowerCase().includes(query) ||
        (o.lojista.responsavel || "").toLowerCase().includes(query) ||
        (o.vendedor || "").toLowerCase().includes(query) ||
        itemsText.includes(query)
      );
    });
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-10 text-center rounded-2xl border border-slate-200">
        <i data-lucide="clipboard-x" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
        <h4 class="text-sm font-bold text-slate-700">Nenhum pedido encontrado</h4>
        <p class="text-xs text-slate-400 mt-1">Cadastre pedidos nesta aba. As vendas diretas são registradas na aba Vendas.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = list.map(order => {
    const dataPedidoBR = formatDateBR(order.dataPedido || order.data);
    let statusClass = "bg-slate-100 text-slate-700 border-slate-200";
    if (order.status === "Recebido") statusClass = "bg-blue-100 text-blue-800 border-blue-200";
    if (order.status === "Em análise") statusClass = "bg-amber-100 text-amber-800 border-amber-200";
    if (order.status === "Sob Reserva") statusClass = "bg-orange-100 text-orange-800 border-orange-200";
    if (order.status === "Disponível para pedidos") statusClass = "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (order.status === "Aprovado") statusClass = "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (order.status === "Faturado") statusClass = "bg-purple-100 text-purple-800 border-purple-200";
    if (order.status === "Em trânsito") statusClass = "bg-cyan-100 text-cyan-800 border-cyan-200";
    if (order.status === "Aguardando chassi") statusClass = "bg-amber-100 text-amber-800 border-amber-200";
    if (order.status === "Enviado") statusClass = "bg-teal-100 text-teal-800 border-teal-200";
    if (order.status === "Cancelado") statusClass = "bg-red-100 text-red-800 border-red-200";

    const cleanLojistaPhone = (order.lojista.telefone || "").replace(/\D/g, "");
    const allItems = getOrderAllItems(order);
    const totalUn = getOrderCombinedUnits(order);
    const totalVal = getOrderCombinedValor(order);

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <!-- Topo do Card -->
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono font-black text-slate-900 text-sm sm:text-base">#${escapeHtml(order.id)}</span>
            <span class="text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${statusClass}">${escapeHtml(order.status)}</span>
            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${order.tipoCliente === "cliente_final" ? "bg-emerald-100 text-emerald-800" : "bg-indigo-100 text-indigo-800"}">${order.tipoCliente === "cliente_final" ? "Cliente final" : "Lojista"}</span>
            ${getDeliveryStatusBadgeHtml(order.entrega.status)}
          </div>
          <div class="text-xs text-slate-500">
            Data do Pedido: <strong class="text-slate-800">${dataPedidoBR}</strong>
            ${order.entrega.dataEntregue ? `<span class="ml-2 text-emerald-700">· Entregue em: <strong>${formatDateBR(order.entrega.dataEntregue)}</strong></span>` : ""}
          </div>
        </div>

        <!-- Dados do Cliente / Loja e Pagamento -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
          <div class="space-y-1">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Nome ou Loja:</span>
            <span class="font-bold text-slate-900 text-sm block">${escapeHtml(order.lojista.nome)}</span>
            <div class="text-slate-600 flex flex-wrap gap-x-3 gap-y-1">
              ${order.lojista.responsavel ? `<span>Resp.: ${escapeHtml(order.lojista.responsavel)}</span>` : ""}
              ${order.vendedor ? `<span class="font-semibold text-slate-800">Vendedor: ${escapeHtml(order.vendedor)}</span>` : ""}
              ${order.lojista.cnpj ? `<span>CPF/CNPJ: ${escapeHtml(order.lojista.cnpj)}</span>` : ""}
              ${order.lojista.cidade ? `<span>${escapeHtml(order.lojista.cidade)}${order.lojista.uf ? " - " + escapeHtml(order.lojista.uf) : ""}</span>` : ""}
              ${order.lojista.endereco ? `<span>Endereço: ${escapeHtml(order.lojista.endereco)}</span>` : ""}
              ${cleanLojistaPhone ? `<a href="https://wa.me/55${cleanLojistaPhone}" target="_blank" class="inline-flex items-center gap-1 text-emerald-600 hover:underline font-bold"><i data-lucide="message-circle" class="w-3 h-3"></i> ${escapeHtml(order.lojista.telefone)}</a>` : ""}
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Forma & Situação do Pagamento:</span>
            ${getPaymentBadgesHtml(order)}
          </div>
        </div>

        <!-- Lista de Motos -->
        <div class="space-y-2">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Motos do Pedido (${totalUn} un.):</span>
          <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
            ${allItems.map((it, itemIndex) => `
              <div class="p-2.5 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="font-bold text-slate-900">${it.quantidade}x</span>
                  <span class="font-medium text-slate-800">${escapeHtml(it.nome)}</span>
                  <span class="text-slate-500">(${escapeHtml(getOrderItemColorLabel(order, itemIndex, it))})</span>
                  ${it.isExtra ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">Extra no dia</span>` : ""}
                </div>
                <div class="text-right">
                  <span class="text-slate-500 font-mono">${formatMoney(it.precoUnitario)} un.</span>
                  <span class="font-bold text-red-600 font-mono ml-2">= ${formatMoney(it.quantidade * it.precoUnitario)}</span>
                </div>
                ${it.isExtra ? `
                  <div class="flex items-center gap-1">
                    <button type="button" onclick="editAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex - order.itens.length}, true)" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-[10px] font-bold">Editar extra</button>
                    <button type="button" onclick="deleteAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex - order.itens.length}, true)" class="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded-md text-[10px] font-bold">Excluir 1 extra</button>
                  </div>
                ` : `
                  <div class="flex items-center gap-1">
                    <button type="button" onclick="editAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex})" class="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-[10px] font-bold">Editar veículo</button>
                    <button type="button" onclick="deleteAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex})" class="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded-md text-[10px] font-bold">Excluir 1 unidade</button>
                  </div>
                `}
              </div>
            `).join("")}
          </div>
        </div>

        ${order.lojista.observacoes ? `
          <div class="text-xs bg-amber-50/60 border border-amber-200/60 p-2.5 rounded-xl text-amber-900">
            <strong>Observações:</strong> ${escapeHtml(order.lojista.observacoes)}
          </div>
        ` : ""}

        <!-- Rodapé e Ações -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div class="flex flex-wrap items-center gap-2">
            <select onchange="updateOrderStatus('${order.id}', this.value)" class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800 font-semibold focus:outline-none focus:border-red-500">
              <option value="Recebido" ${order.status === "Recebido" ? "selected" : ""}>Recebido</option>
              <option value="Em análise" ${order.status === "Em análise" ? "selected" : ""}>Em análise</option>
              <option value="Aprovado" ${order.status === "Aprovado" ? "selected" : ""}>Aprovado</option>
              <option value="Sob Reserva" ${order.status === "Sob Reserva" ? "selected" : ""}>Sob Reserva</option>
              <option value="Disponível para pedidos" ${order.status === "Disponível para pedidos" ? "selected" : ""}>Disponível para pedidos</option>
              <option value="Separando pedido" ${order.status === "Separando pedido" ? "selected" : ""}>Separando pedido</option>
              <option value="Aguardando chassi" ${order.status === "Aguardando chassi" ? "selected" : ""}>Aguardando chassi</option>
              <option value="Faturado" ${order.status === "Faturado" ? "selected" : ""}>Faturado</option>
              <option value="Em trânsito" ${order.status === "Em trânsito" ? "selected" : ""}>Em trânsito</option>
              <option value="Enviado" ${order.status === "Enviado" ? "selected" : ""}>Enviado</option>
              <option value="Cancelado" ${order.status === "Cancelado" ? "selected" : ""}>Cancelado</option>
            </select>

            <button onclick="openAdminOrderModal('${order.id}')" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg transition inline-flex items-center gap-1">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i> Editar
            </button>
            <button onclick="openAdminEntregaModal('${order.id}')" class="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-lg transition inline-flex items-center gap-1">
              <i data-lucide="truck" class="w-3.5 h-3.5"></i> Ir p/ Entrega
            </button>
            <button onclick="deleteAdminOrder('${order.id}')" class="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="Excluir Pedido">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-2">
            <span class="text-xs text-slate-500">Total:</span>
            <span class="text-base font-display font-black text-red-600">${formatMoney(totalVal)}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

async function editAdminOrderVehicle(orderId, itemIndex, isExtra = false) {
  let order = state.orders.find(candidate => candidate.id === orderId);
  if (!order) return;
  if (order.entrega?.status === "Entregue") {
    if (!isExtra || !confirm("A entrega será reaberta para editar esta moto extra. Deseja continuar?")) return;
    if (!(await quickResetDelivery(orderId))) return;
    order = state.orders.find(candidate => candidate.id === orderId);
    if (!order) return;
  }
  if (isExtra) {
    if (!order.entrega?.extrasDia?.[itemIndex]) return;
    openAdminEntregaModal(orderId);
    requestAnimationFrame(() => editEntregaExtraUnit(itemIndex));
    return;
  }
  openAdminOrderModal(orderId);
  requestAnimationFrame(() => {
    const row = document.querySelector(`#adminOrderItemsList [data-order-item-index="${itemIndex}"]`);
    row?.scrollIntoView({ behavior: "smooth", block: "center" });
    row?.querySelectorAll("select")[1]?.focus();
  });
}

async function deleteAdminOrderVehicle(orderId, itemIndex, isExtra = false) {
  if (!(await inventorySyncPromise)) {
    showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const orderIndex = state.orders.findIndex(candidate => candidate.id === orderId);
  if (orderIndex < 0) return;
  let order = normalizeOrder(state.orders[orderIndex]);
  const item = isExtra ? order.entrega.extrasDia[itemIndex] : order.itens[itemIndex];
  if (!item || (order.entrega.status === "Entregue" && !isExtra)) {
    showToast("Não é possível excluir uma unidade de um pedido já entregue.");
    return;
  }
  const wasDelivered = order.entrega.status === "Entregue";
  const confirmation = wasDelivered
    ? `A entrega será reaberta e 1 unidade extra de ${item.nome} (${item.cor || "cor definida na compra"}) será removida. Continuar?`
    : `Excluir 1 ${isExtra ? "unidade extra" : "unidade"} de ${item.nome} (${item.cor || "cor definida na compra"}) do pedido #${order.id}?`;
  if (!confirm(confirmation)) return;
  if (wasDelivered && !(await quickResetDelivery(orderId))) return;

  const latestIndex = state.orders.findIndex(candidate => candidate.id === orderId);
  if (latestIndex < 0) return;
  order = normalizeOrder(state.orders[latestIndex]);
  const items = isExtra ? order.entrega.extrasDia : order.itens;
  const latestItem = items[itemIndex];
  if (!latestItem) return;

  if (latestItem.quantidade > 1) latestItem.quantidade--;
  else items.splice(itemIndex, 1);
  order.totalUnits = getOrderCombinedUnits(order);
  order.totalValor = getOrderCombinedValor(order);
  if (isExtra && order.entrega.extrasDia.length === 0 && order.entrega.status === "Comprou mais no dia") {
    order.entrega.status = "Aguardando entrega";
  }
  if (order.totalUnits === 0) order.status = "Cancelado";
  state.orders[latestIndex] = order;
  Storage.saveOrders(state.orders);

  try {
    if (typeof SupabaseDB !== "undefined") await SupabaseDB.updateOrder(order, false);
    await reconcileInventoryReservations();
    renderAdminUnidades();
    renderAdminEntregas();
    renderAdminPedidos();
    renderAdminEntregues();
    renderAdminRelatorios();
    showToast(order.totalUnits === 0
      ? `O pedido #${order.id} ficou sem veículos e foi cancelado.`
      : `Uma ${isExtra ? "unidade extra" : "unidade"} de ${latestItem.nome} foi removida do pedido #${order.id}.`);
  } catch (error) {
    console.error("Erro ao excluir unidade do pedido:", error);
    showToast(`A unidade foi removida localmente, mas não foi possível sincronizar: ${error.message || "erro inesperado."}`);
  }
}

async function updateOrderStatus(orderId, newStatus) {
  if (!(await inventorySyncPromise)) {
    showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = newStatus;
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") {
    await SupabaseDB.updateOrderStatus(orderId, newStatus);
  }
  try {
    await reconcileInventoryReservations();
  } catch (error) {
    alert(`Status atualizado, mas não foi possível sincronizar as reservas. ${error.message || ""}`);
  }
  showToast(`Pedido #${orderId} atualizado para "${newStatus}"`);
  renderAdminPedidos();
  renderAdminEntregas();
  renderAdminRelatorios();
}

async function deleteAdminOrder(orderId) {
  if (!(await inventorySyncPromise)) {
    showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  if (!confirm(`Tem certeza que deseja excluir o pedido #${order.id} (${order.lojista.nome})?`)) return;

  state.orders = state.orders.filter(o => o.id !== orderId);
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") {
    await SupabaseDB.deleteOrder(orderId);
  }
  try {
    await reconcileInventoryReservations();
  } catch (error) {
    alert(`Pedido excluído, mas não foi possível liberar as unidades reservadas. ${error.message || ""}`);
  }
  showToast(`Pedido #${orderId} excluído.`);
  renderAdminPedidos();
  renderAdminEntregas();
  renderAdminRelatorios();
}

// ============================================================================
// MODAL ADMIN: NOVO / EDITAR PEDIDO
// ============================================================================
let adminOrderDraftItems = [];

function openAdminOrderModal(orderId = null, requestedTipoRegistro = "pedido") {
  const modal = document.getElementById("modalAdminOrder");
  const form = document.getElementById("formAdminOrder");
  if (!modal || !form) return;
  form.reset();

  if (orderId) {
    const order = normalizeOrder(state.orders.find(o => o.id === orderId));
    const tipoRegistro = order.tipoRegistro || "pedido";
    configureAdminOrderForm(tipoRegistro);
    document.getElementById("modalAdminOrderTitle").textContent =
      tipoRegistro === "venda_direta" ? `Editar Venda Direta #${order.id}` : `Editar Pedido #${order.id}`;
    document.getElementById("adminOrderEditId").value = order.id;
    document.getElementById("adminOrderTipoCliente").value = order.tipoCliente;
    document.getElementById("adminOrderLojaNome").value = order.lojista.nome || "";
    document.getElementById("adminOrderCpfCnpj").value = order.lojista.cnpj || "";
    document.getElementById("adminOrderEndereco").value = order.lojista.endereco || "";
    document.getElementById("adminOrderData").value = order.dataPedido || getTodayISO();
    document.getElementById("adminOrderDeliveryDate").value = order.entrega.dataEntregaPrevista || "";
    document.getElementById("adminOrderResponsavel").value = order.lojista.responsavel || "";
    document.getElementById("adminOrderVendedor").value = order.vendedor || "";
    document.getElementById("adminOrderTelefone").value = order.lojista.telefone || "";
    document.getElementById("adminOrderCidadeUf").value = [order.lojista.cidade, order.lojista.uf].filter(Boolean).join(" - ");
    document.getElementById("adminOrderPagMomento").value = order.pagamento.momento || "Na entrega";
    document.getElementById("adminOrderPagFaturamento").value = order.pagamento.faturamento || "Pra faturar";
    document.getElementById("adminOrderPagStatus").value = order.pagamento.status || "Pendente";
    document.getElementById("adminOrderStatus").value = order.status || "Recebido";
    document.getElementById("adminOrderObs").value = order.lojista.observacoes || "";
    document.getElementById("adminOrderDeliveryDate").disabled =
      tipoRegistro === "venda_direta" && order.entrega.status === "Entregue";
    document.getElementById("adminOrderDeliveryStatus").value =
      ["Aguardando entrega", "Adiado", "Comprou mais no dia"].includes(order.entrega.status)
        ? order.entrega.status
        : "Aguardando entrega";
    document.getElementById("adminOrderDeliveryStatus").disabled =
      tipoRegistro === "venda_direta" && order.entrega.status === "Entregue";

    let allocationOffset = 0;
    adminOrderDraftItems = order.itens.length > 0
      ? order.itens.map(it => {
          const quantity = Number(it.quantidade) || 1;
          const unitIds = tipoRegistro === "venda_direta" || order.entrega.unidades.length
            ? order.entrega.unidades.slice(allocationOffset, allocationOffset + quantity).map(unit => unit.unitId || "")
            : [];
          allocationOffset += quantity;
          return {
            id: it.id || "",
            nome: it.nome || "",
            cor: it.cor || "",
            ano: it.ano || "2025/2025",
            quantidade: quantity,
            precoUnitario: Number(it.precoUnitario) || 0,
            precoParaFaturar: it.precoParaFaturar || null,
            foto: it.foto || "",
            unitIds
          };
        })
      : [createEmptyOrderItemDraft()];
  } else {
    configureAdminOrderForm(requestedTipoRegistro);
    document.getElementById("modalAdminOrderTitle").textContent =
      requestedTipoRegistro === "venda_direta" ? "Registrar Venda Direta" : "Cadastrar Novo Pedido";
    document.getElementById("adminOrderEditId").value = "";
    document.getElementById("adminOrderTipoRegistro").value = requestedTipoRegistro;
    document.getElementById("adminOrderTipoCliente").value = "lojista";
    document.getElementById("adminOrderData").value = getTodayISO();
    document.getElementById("adminOrderDeliveryDate").value = "";
    document.getElementById("adminOrderDeliveryDate").disabled = false;
    document.getElementById("adminOrderDeliveryStatus").value = "Aguardando entrega";
    document.getElementById("adminOrderDeliveryStatus").disabled = false;
    document.getElementById("adminOrderPagMomento").value =
      requestedTipoRegistro === "venda_direta" ? "Adiantado" : "Na entrega";
    document.getElementById("adminOrderPagFaturamento").value = "Pra faturar";
    document.getElementById("adminOrderPagStatus").value =
      requestedTipoRegistro === "venda_direta" ? "Finalizado" : "Pendente";
    document.getElementById("adminOrderStatus").value =
      requestedTipoRegistro === "venda_direta" ? "Faturado" : "Recebido";
    adminOrderDraftItems = requestedTipoRegistro === "venda_direta" && getAvailableDirectSaleModels().length === 0
      ? []
      : [createEmptyOrderItemDraft()];
  }

  document.getElementById("adminOrderTipoRegistro").value = orderId
    ? normalizeOrder(state.orders.find(o => o.id === orderId)).tipoRegistro
    : requestedTipoRegistro;
  updateAdminOrderCustomerLabels();
  renderAdminOrderItemRows();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  lucide.createIcons();
}

function configureAdminOrderForm(tipoRegistro) {
  const isDirectSale = tipoRegistro === "venda_direta";
  document.getElementById("adminOrderTipoRegistro").value = isDirectSale ? "venda_direta" : "pedido";
  document.getElementById("adminOrderDeliveryDate").disabled = false;
  document.getElementById("adminOrderDeliveryStatus").disabled = false;
  document.getElementById("adminOrderFormKindLabel").textContent = isDirectSale ? "Venda direta" : "Pedido interno";
  document.getElementById("adminOrderFormKindLabel").classList.toggle("text-emerald-600", isDirectSale);
  document.getElementById("adminOrderFormKindLabel").classList.toggle("text-red-600", !isDirectSale);
  document.getElementById("adminDirectSaleDeliverySection").classList.toggle("hidden", !isDirectSale);
  document.getElementById("adminOrderDeliveryDate").required = false;
  document.getElementById("adminOrderCommercialStatusSection").classList.toggle("hidden", isDirectSale);
  document.getElementById("adminOrderDateLabel").textContent = isDirectSale ? "Data da Venda *" : "Data do Pedido *";
  document.getElementById("adminOrderItemsHeading").textContent = isDirectSale
    ? "Motos da Venda (Modelo, Cor e Quantidade)"
    : "Motos do Pedido (Modelo, Cor e Quantidade)";
  document.getElementById("adminOrderItemsDescription").textContent = isDirectSale
    ? "Selecione o modelo, a cor cadastrada em Compras e o chassi/placa disponível para cada unidade."
    : "A cor vem das compras. O veículo só será vinculado pelo administrador; o pedido fica aguardando chassi até essa seleção.";
  document.getElementById("btnSubmitAdminOrder").textContent = isDirectSale
    ? "Registrar venda e reservar veículo(s)"
    : "Salvar Pedido (e Enviar para Entregas)";
}

function closeAdminOrderModal() {
  const modal = document.getElementById("modalAdminOrder");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function createEmptyOrderItemDraft(forceDirectSale = false) {
  const isDirectSale = forceDirectSale || document.getElementById("adminOrderTipoRegistro")?.value === "venda_direta";
  const firstMoto = isDirectSale
    ? getAvailableDirectSaleModels()[0]
    : state.motos && state.motos[0];
  const type = document.getElementById("adminOrderTipoCliente")?.value || "lojista";
  const firstStockUnit = firstMoto
    ? (state.unidades || []).find(unit =>
        (!isDirectSale || (isReservableUnit(unit) && !unit.pedidoCodigo))
        && (!isDirectSale || Boolean(unit.chassi || unit.placa))
        && ((unit.modeloId && unit.modeloId === firstMoto.id)
          || normalizeInventoryText(unit.modelo) === normalizeInventoryText(firstMoto.nome)))
    : null;
  return {
    id: firstMoto ? firstMoto.id : "",
    nome: firstMoto ? firstMoto.nome : "",
    cor: firstStockUnit?.cor || "",
    ano: firstMoto ? firstMoto.ano : "2025/2025",
    quantidade: 1,
    precoUnitario: firstMoto ? getAdminOrderReferencePrice(firstMoto.id, type) : 0,
    precoParaFaturar: firstMoto ? Number(firstMoto.precoParaFaturar) : null,
    foto: firstMoto && firstMoto.photos && firstMoto.photos[0] ? firstMoto.photos[0] : "",
    unitIds: []
  };
}

function getPurchaseColorsForModel(model, availableOnly = false) {
  if (!model) return [];
  const colors = (state.unidades || [])
    .filter(unit =>
      (!unit.modeloId || unit.modeloId === model.id)
      && (unit.modeloId === model.id || normalizeInventoryText(unit.modelo) === normalizeInventoryText(model.nome))
      && (!availableOnly || (isReservableUnit(unit) && !unit.pedidoCodigo && (unit.chassi || unit.placa)))
    )
    .map(unit => unit.cor)
    .filter(Boolean);
  return Array.from(new Map(colors.map(color => [normalizeInventoryText(color), color])).values());
}

function getCanonicalOrderColor(item, colors) {
  if (!item.cor) return "";
  const selected = colors.find(color => normalizeInventoryText(color) === normalizeInventoryText(item.cor));
  return selected || "";
}

function getAvailableDirectSaleModels() {
  return (state.motos || []).filter(moto => (state.unidades || []).some(unit =>
    isReservableUnit(unit)
    && !unit.pedidoCodigo
    && (unit.chassi || unit.placa)
    && ((unit.modeloId && unit.modeloId === moto.id)
      || normalizeInventoryText(unit.modelo) === normalizeInventoryText(moto.nome))
  ));
}

function getAdminOrderReferencePrice(modelId, type) {
  const moto = state.motos.find(item => item.id === modelId);
  if (!moto) return 0;
  return type === "cliente_final"
    ? Number(state.retailPrices[modelId]) || 0
    : Number(moto.precoFaturado) || 0;
}

function updateAdminOrderCustomerLabels() {
  const type = document.getElementById("adminOrderTipoCliente").value;
  const label = document.getElementById("adminOrderNomeLabel");
  const responsibleLabel = document.getElementById("adminOrderResponsavelLabel");
  const nameInput = document.getElementById("adminOrderLojaNome");
  const isRetailCustomer = type === "cliente_final";
  const cpfCnpjLabel = document.getElementById("adminOrderCpfCnpjLabel");
  label.textContent = isRetailCustomer ? "Nome do cliente *" : "Nome da loja *";
  responsibleLabel.textContent = isRetailCustomer ? "Contato adicional (opcional)" : "Responsável da loja (opcional)";
  nameInput.placeholder = isRetailCustomer ? "Ex: João da Silva" : "Ex: Moto Sul";
  cpfCnpjLabel.textContent = isRetailCustomer ? "CPF (opcional)" : "CNPJ (opcional)";
}

function changeAdminOrderCustomerType(type) {
  updateAdminOrderCustomerLabels();
  for (const item of adminOrderDraftItems) {
    const moto = state.motos.find(candidate => candidate.id === item.id);
    if (!moto) continue;
    item.precoUnitario = getAdminOrderReferencePrice(moto.id, type);
    item.precoParaFaturar = Number(moto.precoParaFaturar) || null;
  }
  renderAdminOrderItemRows();
}

function addAdminOrderItemRow() {
  if (document.getElementById("adminOrderTipoRegistro").value === "venda_direta"
    && getAvailableDirectSaleModels().length === 0) {
    showToast("Não há motos disponíveis no estoque para venda direta.");
    return;
  }
  adminOrderDraftItems.push(createEmptyOrderItemDraft());
  renderAdminOrderItemRows();
}

function removeAdminOrderItemRow(index) {
  if (adminOrderDraftItems.length <= 1) {
    showToast("O pedido precisa ter pelo menos 1 modelo.");
    return;
  }
  adminOrderDraftItems.splice(index, 1);
  renderAdminOrderItemRows();
}

function updateAdminOrderItemField(index, field, value) {
  const row = adminOrderDraftItems[index];
  if (!row) return;

  if (field === "motoSelect") {
    const found = state.motos.find(m => m.id === value);
    if (found) {
      row.id = found.id;
      row.nome = found.nome;
      row.ano = found.ano;
      const type = document.getElementById("adminOrderTipoCliente").value;
      row.precoUnitario = getAdminOrderReferencePrice(found.id, type);
      row.precoParaFaturar = Number(found.precoParaFaturar) || null;
      row.foto = (found.photos && found.photos[0]) ? found.photos[0] : "";
      row.unitIds = [];
      const isDirectSale = document.getElementById("adminOrderTipoRegistro").value === "venda_direta";
      const colors = getPurchaseColorsForModel(found, isDirectSale && !document.getElementById("adminOrderEditId").value);
      row.cor = colors[0] || "";
    } else if (value === "__custom__") {
      row.id = "";
      row.nome = "";
      row.foto = "";
      row.unitIds = [];
    }
    renderAdminOrderItemRows();
    return;
  }

  if (field === "quantidade") {
    row.quantidade = Math.max(1, parseInt(value, 10) || 1);
    row.unitIds = (Array.isArray(row.unitIds) ? row.unitIds : []).slice(0, row.quantidade);
    while (row.unitIds.length < row.quantidade) row.unitIds.push("");
  } else if (field === "precoUnitario") {
    row.precoUnitario = Math.max(0, parseFloat(value) || 0);
  } else if (field === "cor") {
    const model = state.motos.find(candidate => candidate.id === row.id || candidate.nome === row.nome);
    const isDirectSale = document.getElementById("adminOrderTipoRegistro").value === "venda_direta";
    const isEditing = Boolean(document.getElementById("adminOrderEditId").value);
    const colors = getPurchaseColorsForModel(model, isDirectSale && !isEditing);
    row.cor = colors.find(color => normalizeInventoryText(color) === normalizeInventoryText(value)) || "";
    row.unitIds = (row.unitIds || []).map(unitId => {
      const unit = (state.unidades || []).find(candidate => candidate.id === unitId);
      return unit && unitMatchesOrderItem(unit, row) ? unitId : "";
    });
  } else {
    row[field] = value;
  }
  updateAdminOrderTotalsPreview();
  if (field === "precoUnitario") updateAdminOrderPriceNote(index);
  if (field === "cor") renderAdminOrderItemRows();
}

function getAdminOrderDraftUnitOptions(item, itemIndex, slotIndex, requireIdentifier = false) {
  const editId = document.getElementById("adminOrderEditId").value;
  const currentUnitId = item.unitIds?.[slotIndex] || "";
  const reservedByOtherOrders = new Set();
  for (const order of state.orders || []) {
    if (order.id === editId || order.status === "Cancelado"
      || normalizeOrder(order).entrega.status === "Entregue") continue;
    for (const allocation of normalizeOrder(order).entrega.unidades) {
      if (allocation.unitId) reservedByOtherOrders.add(allocation.unitId);
    }
  }
  const selectedByOtherRows = new Set(adminOrderDraftItems.flatMap((draft, draftIndex) =>
    (draft.unitIds || []).filter((unitId, draftSlot) =>
      unitId && (draftIndex !== itemIndex || draftSlot !== slotIndex)
    )
  ));
  const options = (state.unidades || []).filter(unit =>
    unitMatchesOrderItem(unit, item)
    && (!requireIdentifier || unit.chassi || unit.placa)
    && (isReservableUnit(unit) || (unit.id === currentUnitId && unit.pedidoCodigo === editId))
    && (!unit.pedidoCodigo || unit.pedidoCodigo === editId)
    && (!reservedByOtherOrders.has(unit.id) || unit.id === currentUnitId)
    && (!selectedByOtherRows.has(unit.id) || unit.id === currentUnitId)
  );
  return options.sort((a, b) =>
    `${inventoryUnitSortKey(a)}:${a.id}`.localeCompare(`${inventoryUnitSortKey(b)}:${b.id}`)
  );
}

function updateAdminOrderUnitSelection(itemIndex, slotIndex, unitId) {
  const item = adminOrderDraftItems[itemIndex];
  if (!item) return;
  const duplicate = adminOrderDraftItems.some((draft, draftIndex) =>
    (draft.unitIds || []).some((selectedId, selectedIndex) =>
      selectedId === unitId && unitId
      && (draftIndex !== itemIndex || selectedIndex !== slotIndex)
    )
  );
  if (duplicate) {
    alert("Essa moto já foi selecionada para outra unidade deste registro.");
    renderAdminOrderItemRows();
    return;
  }
  item.unitIds[slotIndex] = unitId;
  renderAdminOrderItemRows();
}

function updateAdminOrderPriceNote(index) {
  const item = adminOrderDraftItems[index];
  const note = document.getElementById(`adminOrderPriceNote${index}`);
  if (!item || !note) return;
  const moto = state.motos.find(candidate => candidate.id === item.id);
  if (!moto) {
    note.textContent = "Sem preço de tabela; informe o valor negociado.";
    return;
  }
  const type = document.getElementById("adminOrderTipoCliente").value;
  const reference = getAdminOrderReferencePrice(moto.id, type);
  if (reference <= 0) {
    note.textContent = Number(item.precoUnitario) > 0
      ? "Valor negociado informado; cadastre também o preço de referência."
      : `${type === "cliente_final" ? "Preço para cliente final" : "Preço faturado ao lojista"} não cadastrado; informe o valor negociado.`;
    return;
  }
  const difference = reference - Number(item.precoUnitario || 0);
  note.textContent = difference > 0
    ? `Desconto de ${formatMoney(difference)} por unidade`
    : difference < 0
      ? `${formatMoney(Math.abs(difference))} acima da referência`
      : "Sem desconto sobre o preço de referência";
}

function updateAdminOrderTotalsPreview() {
  const units = adminOrderDraftItems.reduce((s, it) => s + (Number(it.quantidade) || 0), 0);
  const valor = adminOrderDraftItems.reduce((s, it) => s + ((Number(it.quantidade) || 0) * (Number(it.precoUnitario) || 0)), 0);
  const unitsEl = document.getElementById("adminOrderTotalUnitsText");
  const valorEl = document.getElementById("adminOrderTotalValorText");
  if (unitsEl) unitsEl.textContent = `${units} un.`;
  if (valorEl) valorEl.textContent = formatMoney(valor);
}

function renderAdminOrderItemRows() {
  const container = document.getElementById("adminOrderItemsList");
  if (!container) return;
  const isDirectSale = document.getElementById("adminOrderTipoRegistro").value === "venda_direta";
  if (isDirectSale && !adminOrderDraftItems.length) {
    container.innerHTML = `<p class="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">Não há motos disponíveis no estoque para registrar uma venda direta.</p>`;
    updateAdminOrderTotalsPreview();
    return;
  }

  container.innerHTML = adminOrderDraftItems.map((item, idx) => {
    const matchedMoto = state.motos.find(m => m.id === item.id || m.nome === item.nome);
    const isCustom = !matchedMoto;
    const isEditing = Boolean(document.getElementById("adminOrderEditId").value);
    const availableModels = isDirectSale && !isEditing ? getAvailableDirectSaleModels() : state.motos;
    const colorOptions = getPurchaseColorsForModel(matchedMoto, isDirectSale && !isEditing);
    item.cor = getCanonicalOrderColor(item, colorOptions);
    item.unitIds = Array.isArray(item.unitIds) ? item.unitIds.slice(0, Number(item.quantidade) || 1) : [];
    while (item.unitIds.length < (Number(item.quantidade) || 1)) item.unitIds.push("");
    const isDeliveredDirectSale = isDirectSale && isEditing
      && state.orders.find(order => order.id === document.getElementById("adminOrderEditId").value)?.entrega?.status === "Entregue";

    return `
      <div data-order-item-index="${idx}" class="bg-white p-3 rounded-xl border border-slate-200 space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-slate-600 uppercase">Modelo #${idx + 1}</span>
          <button type="button" onclick="removeAdminOrderItemRow(${idx})" class="text-slate-400 hover:text-red-600 text-xs flex items-center gap-1">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Remover
          </button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
          <div class="sm:col-span-5">
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Modelo da Moto *</label>
            <select onchange="updateAdminOrderItemField(${idx}, 'motoSelect', this.value)" class="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800">
              ${availableModels.map(m => `<option value="${escapeHtml(m.id)}" ${matchedMoto && matchedMoto.id === m.id ? "selected" : ""}>${escapeHtml(m.nome)} (${escapeHtml(m.marca)})</option>`).join("")}
              ${!isDirectSale ? `<option value="__custom__" ${isCustom ? "selected" : ""}>Outro modelo (digitar)</option>` : ""}
            </select>
            ${isCustom ? `
              <input type="text" required placeholder="Digite o nome do modelo..." value="${escapeHtml(item.nome)}" oninput="updateAdminOrderItemField(${idx}, 'nome', this.value)" class="mt-1.5 w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
            ` : ""}
          </div>
          <div class="sm:col-span-3">
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Cor cadastrada em Compras</label>
            <select onchange="updateAdminOrderItemField(${idx}, 'cor', this.value)" ${colorOptions.length ? "" : "disabled"} class="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 disabled:text-slate-400">
              <option value="">${colorOptions.length ? (isDirectSale ? "Selecione uma cor comprada" : "Automática conforme a compra") : "Será definida ao cadastrar a compra"}</option>
              ${colorOptions.map(color => `<option value="${escapeHtml(color)}" ${normalizeInventoryText(color) === normalizeInventoryText(item.cor) ? "selected" : ""}>${escapeHtml(color)}</option>`).join("")}
            </select>
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Qtd *</label>
            <input type="number" min="1" required value="${item.quantidade}" oninput="updateAdminOrderItemField(${idx}, 'quantidade', this.value)" class="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-900">
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold text-slate-500 mb-1">Valor negociado por unidade (R$)</label>
            <input type="number" step="0.01" min="0" value="${item.precoUnitario}" oninput="updateAdminOrderItemField(${idx}, 'precoUnitario', this.value)" class="w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono text-slate-800">
            <p id="adminOrderPriceNote${idx}" class="mt-1 text-[10px] text-slate-500"></p>
          </div>
        </div>
        ${getOrderDemandSlots({ itens: [item], entrega: { extrasDia: [] } }).map((slot, slotIndex) => {
          const currentUnitId = item.unitIds[slotIndex] || "";
          const units = getAdminOrderDraftUnitOptions(item, idx, slotIndex, isDirectSale);
          const selectedUnit = units.find(unit => unit.id === currentUnitId)
            || (isDeliveredDirectSale ? state.unidades.find(unit => unit.id === currentUnitId) : null);
          const unitLabel = selectedUnit
            ? [
                selectedUnit.chassi ? `Chassi ...${String(selectedUnit.chassi).slice(-5)}` : "",
                selectedUnit.placa ? `Placa ${selectedUnit.placa}` : "",
                selectedUnit.chassi || selectedUnit.placa ? "" : `Sem chassi/placa · ${selectedUnit.id}`,
                selectedUnit.status
              ].filter(Boolean).join(" · ")
            : "";
          return `
            <label class="block text-[10px] font-semibold text-slate-700">
              Moto ${slotIndex + 1} ${isDirectSale ? "· chassi/placa obrigatório" : "· selecionar chassi/placa (opcional)"}
              <select onchange="updateAdminOrderUnitSelection(${idx}, ${slotIndex}, this.value)"
                ${isDeliveredDirectSale ? "disabled" : ""}
                class="mt-1 w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[11px] text-slate-800 disabled:text-slate-500">
                <option value="">${isDirectSale ? "Selecione chassi / placa" : "Aguardar seleção do administrador"}</option>
                ${selectedUnit && !units.some(unit => unit.id === selectedUnit.id)
                  ? `<option value="${escapeHtml(selectedUnit.id)}" selected>${escapeHtml(unitLabel)}</option>`
                  : ""}
                ${units.map(unit => {
                  const details = [
                    unit.chassi ? `Chassi ...${String(unit.chassi).slice(-5)}` : "",
                    unit.placa ? `Placa ${unit.placa}` : "",
                    unit.chassi || unit.placa ? "" : `Sem chassi/placa · ${unit.id}`,
                    unit.status
                  ].filter(Boolean).join(" · ");
                  return `<option value="${escapeHtml(unit.id)}" ${currentUnitId === unit.id ? "selected" : ""}>${escapeHtml(details || unit.modelo)}</option>`;
                }).join("")}
              </select>
              ${isDirectSale && !units.length && !selectedUnit
                ? `<span class="mt-1 block text-[10px] text-amber-700">Nenhuma unidade disponível para este modelo/cor.</span>`
                : ""}
            </label>
          `;
        }).join("")}
      </div>
    `;
  }).join("");

  updateAdminOrderTotalsPreview();
  adminOrderDraftItems.forEach((item, index) => updateAdminOrderPriceNote(index));
  lucide.createIcons();
}

function buildOrderUnitAllocations(items, orderId = "", requireAll = false) {
  const allocatedIds = new Set();
  const allocations = [];

  for (const item of items) {
    for (let index = 0; index < item.quantidade; index++) {
      const unitId = item.unitIds?.[index] || "";
      if (!unitId) {
        if (requireAll) {
          throw new Error(`Selecione o chassi ou a placa de cada unidade de ${item.nome} para registrar a venda direta.`);
        }
        allocations.push({
          unitId: "",
          id: item.id || "",
          modelo: item.nome,
          cor: item.cor || "",
          chassi5: "",
          placa: ""
        });
        continue;
      }
      const unit = (state.unidades || []).find(candidate => candidate.id === unitId);
      if (!unit || !isReservableUnit(unit) || (unit.pedidoCodigo && unit.pedidoCodigo !== orderId)) {
        throw new Error("Uma das motos selecionadas deixou de estar disponível. Atualize o estoque e tente novamente.");
      }
      if (!unitMatchesOrderItem(unit, item)) {
        throw new Error(`A moto selecionada não corresponde ao modelo ou à cor de ${item.nome}.`);
      }
      if (allocatedIds.has(unit.id)) {
        throw new Error("Selecione uma moto diferente para cada unidade deste registro.");
      }
      allocatedIds.add(unit.id);
      allocations.push({
        unitId: unit.id,
        id: item.id || unit.modeloId || "",
        modelo: item.nome,
        cor: item.cor || unit.cor || "",
        chassi5: String(unit.chassi || "").slice(-5),
        placa: unit.placa || "",
        selecionadoPeloAdministrador: true
      });
    }
  }
  validateDeliveryUnitSelections(
    { id: orderId, entrega: { unidades: [] } },
    allocations,
    false
  );
  return allocations;
}

function allocateDirectSaleUnits(items, orderId = "") {
  return buildOrderUnitAllocations(items, orderId, true);
}

function createDirectSaleCode() {
  let code = "";
  do {
    const timePart = Date.now().toString(36).toUpperCase();
    const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    code = `VEN-${timePart}-${randomPart}`;
  } while (state.orders.some(order => order.id === code));
  return code;
}

function buildDirectSaleUnitUpdates(order) {
  const allocations = order.entrega.unidades || [];

  return allocations.map(allocation => {
    const unit = state.unidades.find(item => item.id === allocation.unitId);
    if (!unit || !isReservableUnit(unit) || unit.pedidoCodigo) {
      throw new Error("Uma das motos selecionadas deixou de estar disponível. Atualize o estoque e tente novamente.");
    }
    if (!unitMatchesOrderItem(unit, {
      id: allocation.id || "",
      nome: allocation.modelo || allocation.nome || "",
      cor: allocation.cor || ""
    })) {
      throw new Error(`A moto ${allocation.modelo} (${allocation.cor}) não corresponde mais ao estoque disponível.`);
    }
    return {
      ...unit,
      pedidoCodigo: order.id,
      historico: [...(unit.historico || []), {
        status: "Reservada",
        data: new Date().toLocaleString("pt-BR"),
        observacao: `Moto reservada para venda direta ${order.id}`
      }].slice(-100)
    };
  });
}

async function saveDirectSaleOrder(order) {
  const originalUnits = state.unidades.slice();
  const unitsById = new Map(originalUnits.map(unit => [unit.id, unit]));
  const unitUpdates = buildDirectSaleUnitUpdates(order);
  try {
    await saveCloudUnits(unitUpdates);
    const updatesById = new Map(unitUpdates.map(unit => [unit.id, unit]));
    state.unidades = state.unidades.map(unit => updatesById.get(unit.id) || unit);
    Storage.saveUnidades(state.unidades);

    if (typeof SupabaseDB !== "undefined" && SupabaseDB.isReady()) {
      const saved = await SupabaseDB.saveOrder(order);
      if (!saved) throw new Error("O Supabase não confirmou a venda. Confira a conexão e execute a migração vendedor_nome descrita no README.");
    }
  } catch (error) {
    const originalUpdates = unitUpdates.map(unit => unitsById.get(unit.id)).filter(Boolean);
    state.unidades = originalUnits;
    Storage.saveUnidades(state.unidades);
    try {
      await saveCloudUnits(originalUpdates);
    } catch (rollbackError) {
      throw new Error(`A venda não foi concluída e houve falha ao restaurar o estoque: ${rollbackError.message || rollbackError}`);
    }
    throw error;
  }

  state.orders.unshift(order);
  Storage.saveOrders(state.orders);
}

async function handleSaveAdminOrder(e) {
  e.preventDefault();

  const editId = document.getElementById("adminOrderEditId").value.trim();
  const tipoRegistro = document.getElementById("adminOrderTipoRegistro").value;
  const isDirectSale = tipoRegistro === "venda_direta";
  const tipoCliente = document.getElementById("adminOrderTipoCliente").value;
  const lojaNome = document.getElementById("adminOrderLojaNome").value.trim();
  const dataPedido = document.getElementById("adminOrderData").value || getTodayISO();
  const vendedor = document.getElementById("adminOrderVendedor").value.trim();
  const cpfCnpj = document.getElementById("adminOrderCpfCnpj").value.trim();
  const endereco = document.getElementById("adminOrderEndereco").value.trim();
  const dataEntregaPrevistaDireta = document.getElementById("adminOrderDeliveryDate").value;
  const statusEntregaDireta = document.getElementById("adminOrderDeliveryStatus").value;
  const responsavel = document.getElementById("adminOrderResponsavel").value.trim();
  const telefone = document.getElementById("adminOrderTelefone").value.trim();
  const cidadeUfRaw = document.getElementById("adminOrderCidadeUf").value.trim();
  const pagMomento = document.getElementById("adminOrderPagMomento").value;
  const pagFaturamento = document.getElementById("adminOrderPagFaturamento").value;
  const pagStatus = document.getElementById("adminOrderPagStatus").value;
  const statusComercial = document.getElementById("adminOrderStatus").value;
  const obs = document.getElementById("adminOrderObs").value.trim();

  if (!lojaNome) {
    alert(isDirectSale ? "Informe o nome do cliente ou da loja." : "Informe o nome ou loja que fez o pedido.");
    return;
  }
  if (!vendedor) {
    alert("Informe o nome do vendedor que registrou este pedido ou venda.");
    return;
  }

  const validItems = adminOrderDraftItems
    .filter(it => (it.nome || "").trim().length > 0 && Number(it.quantidade) > 0)
    .map(it => ({
      id: it.id || "",
      nome: it.nome.trim(),
      cor: (it.cor || "").trim(),
      ano: it.ano || "2025/2025",
      quantidade: Number(it.quantidade) || 1,
      precoUnitario: Number(it.precoUnitario) || 0,
      precoParaFaturar: it.precoParaFaturar || null,
      foto: it.foto || "",
      unitIds: Array.isArray(it.unitIds) ? it.unitIds : []
    }));

  const invalidColorItem = validItems.find(item => {
    if (!item.cor) return false;
    const model = state.motos.find(candidate => candidate.id === item.id || candidate.nome === item.nome);
    const colors = getPurchaseColorsForModel(model, isDirectSale && !editId);
    return !colors.some(color => normalizeInventoryText(color) === normalizeInventoryText(item.cor));
  });
  if (invalidColorItem) {
    alert(`A cor de ${invalidColorItem.nome} precisa estar cadastrada em Compras.`);
    return;
  }

  if (validItems.length === 0) {
    alert(isDirectSale ? "Adicione pelo menos uma moto disponível em estoque." : "Adicione pelo menos uma moto válida ao pedido.");
    return;
  }
  if ((tipoCliente === "cliente_final" || isDirectSale) && validItems.some(item => item.precoUnitario <= 0)) {
    alert("Informe um preço válido para cada moto. Cadastre o preço para cliente final na aba Valores ou ajuste o valor negociado.");
    return;
  }
  if (!(await inventorySyncPromise)) {
    alert("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  if (isDirectSale) {
    try {
      if (!(await refreshOrdersAndInventory())) {
        throw new Error("Não foi possível atualizar o estoque.");
      }
    } catch (error) {
      alert(`${error.message || "Não foi possível atualizar o estoque."} Tente novamente antes de registrar a venda.`);
      return;
    }
  }

  let cidade = cidadeUfRaw;
  let uf = "";
  if (cidadeUfRaw.includes("-")) {
    const parts = cidadeUfRaw.split("-");
    uf = parts.pop().trim().toUpperCase().slice(0, 2);
    cidade = parts.join("-").trim();
  }

  const totalUnits = validItems.reduce((s, i) => s + i.quantidade, 0);
  const totalValor = validItems.reduce((s, i) => s + (i.quantidade * i.precoUnitario), 0);

  if (editId) {
    const idx = state.orders.findIndex(o => o.id === editId);
    if (idx > -1) {
      const existing = normalizeOrder(state.orders[idx]);
      const existingStockItems = JSON.stringify(existing.itens.map(item => [
        item.id || "",
        normalizeInventoryText(item.nome),
        normalizeInventoryText(item.cor),
        Number(item.quantidade) || 0
      ]));
      const updatedStockItems = JSON.stringify(validItems.map(item => [
        item.id || "",
        normalizeInventoryText(item.nome),
        normalizeInventoryText(item.cor),
        Number(item.quantidade) || 0
      ]));
      if (existing.entrega.status === "Entregue" && existingStockItems !== updatedStockItems) {
        alert("Este pedido já foi entregue. Reabra a entrega antes de alterar modelos, cores ou quantidades.");
        return;
      }
      let updatedAllocations = existing.entrega.unidades;
      if (existing.entrega.status !== "Entregue") {
        try {
          updatedAllocations = buildOrderUnitAllocations(validItems, editId, isDirectSale);
        } catch (error) {
          alert(error.message || "Não foi possível validar os veículos selecionados.");
          return;
        }
      }
      const updated = normalizeOrder({
        ...existing,
        tipoRegistro,
        tipoCliente,
        dataPedido,
        vendedor,
        status: statusComercial,
        lojista: {
          ...existing.lojista,
          nome: lojaNome,
          cnpj: cpfCnpj,
          endereco,
          responsavel,
          telefone,
          cidade,
          uf,
          observacoes: obs
        },
        pagamento: {
          momento: pagMomento,
          faturamento: pagFaturamento,
          status: pagStatus
        },
        entrega: {
          ...existing.entrega,
          ...(existing.entrega.status !== "Entregue" ? {
            status: isDirectSale ? statusEntregaDireta : existing.entrega.status,
            dataEntregaPrevista: isDirectSale ? dataEntregaPrevistaDireta : existing.entrega.dataEntregaPrevista,
            unidades: updatedAllocations,
            chassiUltimos5: updatedAllocations.map(unit => unit.chassi5).filter(Boolean).join(", "),
            placa: updatedAllocations.map(unit => unit.placa).filter(Boolean).join(", ")
          } : {})
        },
        itens: validItems.map(({ unitIds, ...item }) => item),
        totalUnits,
        totalValor
      });
      state.orders[idx] = updated;
      Storage.saveOrders(state.orders);
      const saved = typeof SupabaseDB !== "undefined" ? await SupabaseDB.updateOrder(updated, true) : null;
      const syncFailed = typeof SupabaseDB !== "undefined" && SupabaseDB.isReady() && !saved;
      showToast(syncFailed
        ? `Pedido #${updated.id} atualizado neste navegador, mas não sincronizado. Confira o Supabase e execute a migração vendedor_nome do README.`
        : `Pedido #${updated.id} atualizado!`);
    }
  } else {
    let directSaleAllocations = [];
    const orderId = isDirectSale ? createDirectSaleCode() : "PED-" + Math.floor(10000 + Math.random() * 90000);
    try {
      directSaleAllocations = isDirectSale
        ? allocateDirectSaleUnits(validItems, orderId)
        : buildOrderUnitAllocations(validItems, orderId);
    } catch (error) {
      alert(error.message || "Não foi possível conferir os veículos selecionados.");
      return;
    }
    const newOrder = normalizeOrder({
      id: orderId,
      tipoRegistro,
      tipoCliente,
      vendedor,
      data: new Date().toISOString(),
      dataPedido,
      status: statusComercial,
      lojista: {
        nome: lojaNome,
        responsavel,
        cnpj: cpfCnpj,
        endereco,
        telefone,
        cidade,
        uf,
        observacoes: obs
      },
      pagamento: {
        momento: pagMomento,
        faturamento: pagFaturamento,
        status: pagStatus
      },
      entrega: {
        status: isDirectSale ? statusEntregaDireta : "Aguardando entrega",
        lojaOrigem: "",
        dataRecebimento: "",
        dataEntregaPrevista: isDirectSale ? dataEntregaPrevistaDireta : "",
        dataEntregue: "",
        chassiUltimos5: directSaleAllocations.map(unit => unit.chassi5).filter(Boolean).join(", "),
        placa: directSaleAllocations.map(unit => unit.placa).filter(Boolean).join(", "),
        unidades: directSaleAllocations,
        extrasDia: [],
        observacoes: ""
      },
      itens: validItems.map(({ unitIds, ...item }) => item),
      totalUnits,
      totalValor
    });

    if (isDirectSale) {
      try {
        await saveDirectSaleOrder(newOrder);
      } catch (error) {
        alert(error.message || "Não foi possível registrar a venda direta.");
        return;
      }
      showToast(`Venda direta #${newOrder.id} registrada. O veículo foi reservado e aguarda a entrega.`);
    } else {
      state.orders.unshift(newOrder);
      Storage.saveOrders(state.orders);
      const saved = typeof SupabaseDB !== "undefined" ? await SupabaseDB.saveOrder(newOrder) : null;
      const syncFailed = typeof SupabaseDB !== "undefined" && SupabaseDB.isReady() && !saved;
      showToast(syncFailed
        ? `Pedido #${newOrder.id} salvo neste navegador, mas não sincronizado. Confira o Supabase e execute a migração vendedor_nome do README.`
        : `Pedido #${newOrder.id} cadastrado e enviado para Entregas!`);
    }
  }

  if (!isDirectSale || editId) {
    try {
      await reconcileInventoryReservations();
    } catch (error) {
      alert(`Pedido salvo, mas não foi possível sincronizar as reservas. ${error.message || ""}`);
    }
  }
  closeAdminOrderModal();
  if (isDirectSale && !editId) renderAdminUnidades();
  renderAdminPedidos();
  renderAdminEntregas();
  renderAdminRelatorios();
}

// ============================================================================
// ÁREA DE ENTREGAS (CHASSI, PLACA, LOJA COMPRADA, DATAS E CONFERÊNCIA NO DIA)
// ============================================================================
function renderSalesOrderUnitPicker(order) {
  if (order.entrega.status === "Entregue") return "";
  const slots = getOrderDemandSlots(order);
  if (!slots.length) return "";

  const rows = slots.map((item, index) => {
    const allocation = order.entrega.unidades[index] || {};
    const currentUnit = allocation.unitId
      ? state.unidades.find(unit => unit.id === allocation.unitId)
      : null;
    const options = getDeliveryUnitOptions(order, item, index, currentUnit?.id || "");
    return { item, index, currentUnit, options };
  });
  const hasAvailableUnit = rows.some(row => row.options.length > 0);

  return `
    <div class="rounded-xl border border-blue-200 bg-blue-50/60 p-3 space-y-2" data-sales-order-id="${escapeHtml(order.id)}">
      <div>
        <h4 class="text-xs font-bold text-slate-800">Escolher moto(s) do estoque para este cliente</h4>
        <p class="text-[10px] text-slate-600 mt-0.5">Selecione o chassi/placa de cada unidade e salve antes de marcar como entregue.</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${rows.map(({ item, index, currentUnit, options }) => `
          <label class="block text-[10px] font-semibold text-slate-700">
            ${escapeHtml(item.nome || item.modelo)} · ${escapeHtml(currentUnit?.cor || item.cor || "Definida na compra")} · Moto ${index + 1}
            <select class="sales-order-unit-select mt-1 w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-[11px] text-slate-800"
              data-order-id="${escapeHtml(order.id)}"
              data-previous-unit-id="${escapeHtml(currentUnit?.id || "")}"
              onchange="updateSalesOrderUnitSelection(this)">
              <option value="">${options.length ? "Selecione chassi / placa" : "Nenhuma unidade disponível"}</option>
              ${options.map(unit => {
                const details = [
                  unit.chassi ? `Chassi ...${String(unit.chassi).slice(-5)}` : "",
                  unit.placa ? `Placa ${unit.placa}` : "",
                  unit.chassi || unit.placa ? "" : `Sem chassi/placa · ${unit.id}`,
                  unit.status
                ].filter(Boolean).join(" · ");
                return `<option value="${escapeHtml(unit.id)}" ${currentUnit?.id === unit.id ? "selected" : ""}>${escapeHtml(details || unit.modelo)}</option>`;
              }).join("")}
            </select>
          </label>
        `).join("")}
      </div>
      ${!hasAvailableUnit ? `<p class="text-[10px] text-amber-800">Nenhuma moto compatível está livre. Confira modelo e cor em Compras, ou libere uma unidade vinculada a outro pedido.</p>` : ""}
      <button type="button" onclick="saveSalesOrderUnitSelections('${escapeHtml(order.id)}')"
        ${hasAvailableUnit ? "" : "disabled"}
        class="px-3 py-2 ${hasAvailableUnit ? "bg-blue-700 hover:bg-blue-800" : "bg-slate-300 cursor-not-allowed"} text-white text-[11px] font-bold rounded-lg">
        Salvar moto(s) selecionada(s)
      </button>
    </div>
  `;
}

function updateSalesOrderUnitSelection(select) {
  const orderId = select.dataset.orderId;
  const selectedId = select.value;
  const duplicate = Array.from(document.querySelectorAll(".sales-order-unit-select"))
    .some(other => other !== select && other.dataset.orderId === orderId
      && other.value && other.value === selectedId);
  if (selectedId && duplicate) {
    alert("Essa moto já foi selecionada para outra unidade deste pedido.");
    select.value = select.dataset.previousUnitId || "";
    return;
  }
  select.dataset.previousUnitId = selectedId;
}

async function saveSalesOrderUnitSelections(orderId) {
  if (!(await inventorySyncPromise)) {
    alert("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }

  const orderIndex = state.orders.findIndex(order => order.id === orderId);
  if (orderIndex < 0) return;
  const order = normalizeOrder(state.orders[orderIndex]);
  const selects = Array.from(document.querySelectorAll(".sales-order-unit-select"))
    .filter(select => select.dataset.orderId === orderId);
  const slots = getOrderDemandSlots(order);
  const allocations = slots.map((item, index) => {
    const unit = state.unidades.find(candidate => candidate.id === selects[index]?.value);
    return {
      unitId: unit?.id || "",
      id: item.id || "",
      modelo: item.nome || item.modelo || "",
      cor: item.cor || unit?.cor || "",
      chassi5: unit ? String(unit.chassi || "").slice(-5) : "",
      placa: unit?.placa || "",
      ...(unit ? { selecionadoPeloAdministrador: true } : {})
    };
  });

  try {
    validateDeliveryUnitSelections(order, allocations, false);
    order.entrega.unidades = allocations;
    order.entrega.chassiUltimos5 = allocations.map(unit => unit.chassi5).filter(Boolean).join(", ");
    order.entrega.placa = allocations.map(unit => unit.placa).filter(Boolean).join(", ");
    state.orders[orderIndex] = order;
    Storage.saveOrders(state.orders);
    await reconcileInventoryReservations();
    showToast(`Motos do pedido #${orderId} vinculadas ao estoque.`);
  } catch (error) {
    console.error("Erro ao vincular motos ao pedido:", error);
    alert(error.message || "Não foi possível salvar as motos selecionadas.");
  }
}

function renderAdminEntregas() {
  const container = document.getElementById("adminEntregasContainer");
  if (!container) return;

  state.orders = (state.orders || []).map(normalizeOrder);
  renderAdminEntregues();
  const activeOrders = state.orders.filter(o => o.status !== "Cancelado" && o.entrega.status !== "Entregue");

  // KPIs
  const aguardando = activeOrders.filter(o => ["Aguardando entrega", "Adiado"].includes(o.entrega.status)).length;
  const entregues = state.orders.filter(o => o.entrega.status === "Entregue").length;
  const comprouMais = activeOrders.filter(o => o.entrega.status === "Comprou mais no dia").length;
  const pagPendente = activeOrders.filter(o => (o.pagamento?.status || "Pendente") === "Pendente").length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("adminTotalEntregasBadge", aguardando + comprouMais);
  setText("kpiEntregasAguardando", aguardando);
  setText("kpiEntregasConcluidas", entregues);
  setText("kpiEntregasExtras", comprouMais);
  setText("kpiEntregasPagPendente", pagPendente);

  const searchEl = document.getElementById("adminSearchEntrega");
  const filterEntEl = document.getElementById("adminFilterStatusEntrega");
  const filterPagEl = document.getElementById("adminFilterPagamentoEntrega");

  const query = searchEl ? searchEl.value.trim().toLowerCase() : "";
  const filterEnt = filterEntEl ? filterEntEl.value : "todos";
  const filterPag = filterPagEl ? filterPagEl.value : "todos";

  let list = activeOrders;
  if (filterEnt === "pendentes") {
    list = list.filter(o => ["Aguardando entrega", "Adiado"].includes(o.entrega.status));
  } else if (filterEnt !== "todos") {
    list = list.filter(o => o.entrega.status === filterEnt);
  }
  if (filterPag !== "todos") {
    list = list.filter(o => (o.pagamento?.status || "Pendente") === filterPag);
  }
  if (query) {
    list = list.filter(o => {
      const unitsStr = (o.entrega.unidades || []).map(u => `${u.chassi5} ${u.placa}`).join(" ").toLowerCase();
      return (
        (o.id || "").toLowerCase().includes(query) ||
        (o.lojista.nome || "").toLowerCase().includes(query) ||
        (o.vendedor || "").toLowerCase().includes(query) ||
        (o.entrega.lojaOrigem || "").toLowerCase().includes(query) ||
        (o.entrega.chassiUltimos5 || "").toLowerCase().includes(query) ||
        (o.entrega.placa || "").toLowerCase().includes(query) ||
        unitsStr.includes(query)
      );
    });
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-10 text-center rounded-2xl border border-slate-200">
        <i data-lucide="truck" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
        <h4 class="text-sm font-bold text-slate-700">Nenhuma entrega encontrada</h4>
        <p class="text-xs text-slate-400 mt-1">Pedidos e vendas diretas aparecem aqui para seleção de veículos e acompanhamento da entrega.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = list.map(order => {
    const ent = order.entrega || {};
    const pag = order.pagamento || {};
    const allItems = getOrderAllItems(order);
    const totalUn = getOrderCombinedUnits(order);
    const isEntregue = ent.status === "Entregue";
    const isPagFinalizado = pag.status === "Finalizado";

    const unidadesInfo = (ent.unidades && ent.unidades.length > 0)
      ? ent.unidades.filter(u => u.chassi5 || u.placa).map((u, i) => `
          <span class="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-lg px-2 py-1 text-[11px]">
            <strong class="text-slate-700">#${i + 1}</strong>
            ${u.chassi5 ? `<span class="font-mono text-slate-900">Chassi: ...${escapeHtml(u.chassi5)}</span>` : ""}
            ${u.placa ? `<span class="font-mono text-red-700 font-bold">Placa: ${escapeHtml(u.placa)}</span>` : ""}
          </span>
        `).join("")
      : "";
    const customerDetails = [
      order.vendedor ? `Vendedor: ${order.vendedor}` : "",
      order.lojista.cnpj ? `CPF/CNPJ: ${order.lojista.cnpj}` : "",
      order.lojista.telefone ? `Telefone: ${order.lojista.telefone}` : "",
      [order.lojista.cidade, order.lojista.uf].filter(Boolean).join(" - "),
      order.lojista.endereco ? `Endereço: ${order.lojista.endereco}` : ""
    ].filter(Boolean);

    return `
      <div class="bg-white rounded-2xl border ${isEntregue ? "border-emerald-200" : "border-slate-200"} p-4 sm:p-5 shadow-xs space-y-3.5">
        <!-- Cabeçalho Entrega -->
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-mono font-black text-slate-900 text-sm sm:text-base">#${escapeHtml(order.id)}</span>
            <span class="font-bold text-slate-900 text-sm">${escapeHtml(order.lojista.nome)}</span>
            ${order.tipoRegistro === "venda_direta" ? `<span class="text-[10px] px-2 py-0.5 rounded-full font-bold bg-emerald-100 text-emerald-800">Venda direta</span>` : ""}
            <span class="text-[10px] px-2 py-0.5 rounded-full font-bold ${order.tipoCliente === "cliente_final" ? "bg-emerald-50 text-emerald-800" : "bg-indigo-50 text-indigo-800"}">${order.tipoCliente === "cliente_final" ? "Cliente final" : "Lojista"}</span>
            ${getOrderStatusBadgeHtml(order.status)}
            ${getDeliveryStatusBadgeHtml(ent.status)}
          </div>
          <span class="text-xs text-slate-500">${order.tipoRegistro === "venda_direta" ? "Venda" : "Pedido"}: <strong class="text-slate-800">${formatDateBR(order.dataPedido)}</strong></span>
        </div>

        ${customerDetails.length ? `
          <div class="flex flex-wrap gap-x-4 gap-y-1 rounded-xl border border-slate-100 bg-slate-50 p-3 text-[11px] text-slate-600">
            ${customerDetails.map(detail => `<span>${escapeHtml(detail)}</span>`).join("")}
          </div>
        ` : ""}

        <!-- Motos e Quantidades -->
        <div class="flex flex-wrap gap-1.5 text-xs">
          <span class="font-bold text-slate-700 mr-1">${totalUn} moto(s):</span>
          ${allItems.map((it, itemIndex) => `
            <span class="inline-flex items-center gap-1 px-2 py-1 rounded-md ${it.isExtra ? "bg-blue-50 text-blue-800 border border-blue-200" : "bg-slate-100 text-slate-800"} font-medium">
              <span>${it.quantidade}x ${escapeHtml(it.nome)} (${escapeHtml(getOrderItemColorLabel(order, itemIndex, it))})${it.isExtra ? " +Extra" : ""}</span>
              ${!it.isExtra ? `
                <button type="button" onclick="editAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex})" class="rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-bold text-slate-700 hover:bg-white">Editar</button>
                <button type="button" onclick="deleteAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex})" class="rounded bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-red-700 hover:bg-red-100">Excluir 1</button>
              ` : `
                <button type="button" onclick="editAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex - order.itens.length}, true)" class="rounded bg-white/80 px-1.5 py-0.5 text-[9px] font-bold text-slate-700 hover:bg-white">Editar extra</button>
                <button type="button" onclick="deleteAdminOrderVehicle('${escapeHtml(order.id)}', ${itemIndex - order.itens.length}, true)" class="rounded bg-red-50 px-1.5 py-0.5 text-[9px] font-bold text-red-700 hover:bg-red-100">Excluir 1</button>
              `}
            </span>
          `).join("")}
        </div>

        ${renderSalesOrderUnitPicker(order)}

        <!-- Dados de Compra, Datas, Chassi e Placa -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block">Loja que foi comprado</span>
            <span class="font-semibold text-slate-800">${ent.lojaOrigem ? escapeHtml(ent.lojaOrigem) : '<span class="text-amber-600">Não informado</span>'}</span>
          </div>
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block">Data que recebemos</span>
            <span class="font-semibold text-slate-800">${formatDateBR(ent.dataRecebimento)}</span>
          </div>
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block">Data que vamos entregar</span>
            <span class="font-semibold text-slate-800">${formatDateBR(ent.dataEntregaPrevista)}</span>
          </div>
          <div>
            <span class="text-[10px] font-bold uppercase text-slate-400 block">Pagamento</span>
            ${getPaymentBadgesHtml(order)}
          </div>
        </div>

        ${unidadesInfo ? `
          <div class="flex flex-wrap gap-1.5">${unidadesInfo}</div>
        ` : (ent.chassiUltimos5 || ent.placa ? `
          <div class="text-xs text-slate-700 flex flex-wrap gap-3">
            ${ent.chassiUltimos5 ? `<span>Chassi (5 últ.): <strong class="font-mono">${escapeHtml(ent.chassiUltimos5)}</strong></span>` : ""}
            ${ent.placa ? `<span>Placa: <strong class="font-mono text-red-700">${escapeHtml(ent.placa)}</strong></span>` : ""}
          </div>
        ` : "")}

        ${ent.dataEntregue ? `
          <div class="text-xs text-emerald-700 font-semibold">
            Entregue em: <strong>${formatDateBR(ent.dataEntregue)}</strong>
          </div>
        ` : ""}

        ${ent.observacoes ? `
          <div class="text-xs bg-slate-50 border border-slate-200 p-2.5 rounded-xl text-slate-700">
            <strong>Obs. Entrega:</strong> ${escapeHtml(ent.observacoes)}
          </div>
        ` : ""}

        <!-- Ações Rápidas do Dia da Entrega -->
        <div class="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button onclick="openAdminEntregaModal('${order.id}')" class="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition">
            <i data-lucide="file-text" class="w-3.5 h-3.5"></i>
            <span>Dados da venda</span>
          </button>

          ${!isEntregue ? `
            <button onclick="quickMarkDelivered('${order.id}')" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition">
              <i data-lucide="check-circle" class="w-3.5 h-3.5"></i>
              <span>Marcar Entregue</span>
            </button>
          ` : `
            <button onclick="quickResetDelivery('${order.id}')" class="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-xl inline-flex items-center gap-1 transition">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
              <span>Reabrir Entrega</span>
            </button>
          `}

          <button onclick="openAdminEntregaModal('${order.id}', true)" class="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition">
            <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i>
            <span>Comprou Mais no Dia</span>
          </button>

          <button onclick="quickTogglePaymentStatus('${order.id}')" class="px-3 py-2 ${isPagFinalizado ? "bg-slate-100 hover:bg-slate-200 text-slate-700" : "bg-red-50 hover:bg-red-100 text-red-700 border border-red-200"} text-xs font-bold rounded-xl inline-flex items-center gap-1.5 transition">
            <i data-lucide="dollar-sign" class="w-3.5 h-3.5"></i>
            <span>${isPagFinalizado ? "Marcar Pag. Pendente" : "Finalizar Pagamento"}</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function getDeliveredExtraIndex(order, unitId) {
  const normalized = normalizeOrder(order);
  const allocationIndex = normalized.entrega.unidades.findIndex(allocation => allocation.unitId === unitId);
  if (allocationIndex < 0) return -1;
  const baseUnits = normalized.itens.reduce((total, item) => total + (Number(item.quantidade) || 0), 0);
  let extraOffset = allocationIndex - baseUnits;
  if (extraOffset < 0) return -1;
  for (let index = 0; index < normalized.entrega.extrasDia.length; index++) {
    const quantity = Number(normalized.entrega.extrasDia[index].quantidade) || 0;
    if (extraOffset < quantity) return index;
    extraOffset -= quantity;
  }
  return -1;
}

function renderAdminEntregues() {
  const container = document.getElementById("adminEntreguesContainer");
  if (!container) return;
  const badge = document.getElementById("adminTotalEntreguesBadge");
  const ordersById = new Map((state.orders || []).map(order => [order.id, normalizeOrder(order)]));
  const query = (document.getElementById("adminBuscaEntregues")?.value || "").trim().toLowerCase();
  const deliveredUnits = (state.unidades || [])
    .filter(unit => unit.status === "Entregue")
    .map(unit => {
      const order = ordersById.get(unit.pedidoCodigo);
      return {
        unit,
        order,
        customer: unit.loja || unit.cliente || order?.lojista?.nome || "—",
        dataEntrega: unit.dataEntrega || order?.entrega?.dataEntregue || ""
      };
    })
    .filter(({ unit, order, customer }) => !query || [
      customer, unit.modelo, unit.cor, unit.placa, unit.chassi, unit.pedidoCodigo,
      order?.lojista?.responsavel, order?.vendedor, unit.cidadeDestino
    ].join(" ").toLowerCase().includes(query))
    .sort((a, b) => (b.dataEntrega || "").localeCompare(a.dataEntrega || ""));
  if (badge) badge.textContent = state.unidades.filter(unit => unit.status === "Entregue").length;
  if (!deliveredUnits.length) {
    container.innerHTML = `<p class="p-6 text-center text-xs text-slate-500">${state.unidades.some(unit => unit.status === "Entregue") ? "Nenhum veículo entregue corresponde à pesquisa." : "Ainda não há veículos entregues arquivados."}</p>`;
    return;
  }
  container.innerHTML = `<div class="overflow-x-auto">
    <table class="w-full min-w-[900px] text-left text-xs">
      <thead class="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase text-[10px] font-bold">
        <tr><th class="py-3 px-3">Data da entrega</th><th class="py-3 px-3">Modelo / Cor</th><th class="py-3 px-3">Placa / Chassi</th><th class="py-3 px-3">Cliente / Loja</th><th class="py-3 px-3">Vendedor</th><th class="py-3 px-3">Viagem</th><th class="py-3 px-3">Pedido</th><th class="py-3 px-3">Ação</th></tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        ${deliveredUnits.map(({ unit, order, customer, dataEntrega }) => {
          const extraIndex = order ? getDeliveredExtraIndex(order, unit.id) : -1;
          return `
          <tr class="align-top">
            <td class="py-3 px-3 whitespace-nowrap">${formatDateBR(dataEntrega)}</td>
            <td class="py-3 px-3"><strong>${escapeHtml(unit.modelo || "—")}</strong><span class="block text-slate-500">${escapeHtml(unit.cor || "")}</span></td>
            <td class="py-3 px-3 font-mono">${escapeHtml(unit.placa || "—")}<span class="block text-slate-500">...${escapeHtml(String(unit.chassi || "").slice(-5))}</span></td>
            <td class="py-3 px-3">${escapeHtml(customer)}<span class="block text-slate-500">${escapeHtml(unit.cidadeDestino || order?.lojista?.cidade || "")}</span></td>
            <td class="py-3 px-3">${escapeHtml(order?.vendedor || "—")}</td>
            <td class="py-3 px-3">${unit.viagemNumero ? `Viagem ${escapeHtml(unit.viagemNumero)}` : "—"}<span class="block text-slate-500">${formatDateBR(unit.viagemData)}</span></td>
            <td class="py-3 px-3 font-mono">${escapeHtml(unit.pedidoCodigo || "—")}</td>
            <td class="py-3 px-3">
              ${order ? `<div class="flex flex-col items-start gap-1">
                <button type="button" onclick="quickResetDelivery('${escapeHtml(order.id)}')" class="text-amber-700 font-bold hover:underline">Reabrir entrega</button>
                ${extraIndex >= 0 ? `
                  <button type="button" onclick="editAdminOrderVehicle('${escapeHtml(order.id)}', ${extraIndex}, true)" class="text-slate-700 font-bold hover:underline">Editar extra</button>
                  <button type="button" onclick="deleteAdminOrderVehicle('${escapeHtml(order.id)}', ${extraIndex}, true)" class="text-red-700 font-bold hover:underline">Excluir esta unidade extra</button>
                ` : ""}
              </div>` : "—"}
            </td>
          </tr>
        `;
        }).join("")}
      </tbody>
    </table>
  </div>`;
}

async function quickMarkDelivered(orderId) {
  if (!(await inventorySyncPromise)) {
    showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  try {
    await saveOrderUnitsAsDelivered(order, order.entrega.dataEntregue || getTodayISO());
  } catch (error) {
    alert(error.message || "Não foi possível concluir a entrega.");
    return;
  }
  showToast(`Entrega #${orderId} marcada como Entregue!`);
  renderAdminUnidades();
  renderAdminEntregas();
  renderAdminPedidos();
  renderAdminRelatorios();
}

async function quickResetDelivery(orderId) {
  if (!(await inventorySyncPromise)) {
    showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return false;
  }
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return false;
  try {
    await restoreOrderUnitsToStock(orderId);
  } catch (error) {
    alert(error.message || "Não foi possível reabrir a entrega.");
    return false;
  }
  order.entrega.status = "Aguardando entrega";
  order.entrega.dataEntregue = "";
  Storage.saveOrders(state.orders);
  try {
    if (typeof SupabaseDB !== "undefined") await SupabaseDB.updateOrder(order, false);
    await reconcileInventoryReservations();
  } catch (error) {
    alert(`Entrega reaberta localmente, mas não foi possível sincronizar com o banco e as reservas. ${error.message || ""}`);
    return false;
  }
  showToast(`Entrega #${orderId} reaberta.`);
  renderAdminUnidades();
  renderAdminEntregas();
  renderAdminPedidos();
  renderAdminRelatorios();
  return true;
}

function quickTogglePaymentStatus(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const current = order.pagamento?.status || "Pendente";
  order.pagamento.status = current === "Finalizado" ? "Pendente" : "Finalizado";
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") SupabaseDB.updateOrder(order, false);
  showToast(`Pagamento de #${orderId}: ${order.pagamento.status === "Finalizado" ? "Tudo finalizado" : "Ficou pendente"}`);
  renderAdminEntregas();
  renderAdminPedidos();
  renderAdminRelatorios();
}

// Modal de Conferência e Dados da Entrega
let entregaDraftExtras = [];

function openAdminEntregaModal(orderId, forceComprouMais = false) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const normalized = normalizeOrder(order);

  const modal = document.getElementById("modalAdminEntrega");
  document.getElementById("entregaOrderId").value = normalized.id;
  document.getElementById("modalAdminEntregaTitle").textContent = `Entrega #${normalized.id} • ${normalized.lojista.nome}`;

  const resumoEl = document.getElementById("entregaPedidoResumo");
  resumoEl.innerHTML = `
    <div class="flex flex-wrap justify-between gap-2">
      <span><strong>Cliente/Loja:</strong> ${escapeHtml(normalized.lojista.nome)}</span>
      <span><strong>Data Pedido:</strong> ${formatDateBR(normalized.dataPedido)}</span>
    </div>
    <div class="text-slate-600 mt-1">
      <strong>Motos (${normalized.totalUnits} un.):</strong>
      ${getOrderAllItems(normalized).map((item, index) =>
        `${item.quantidade}x ${escapeHtml(item.nome)} (${escapeHtml(getOrderItemColorLabel(normalized, index, item))})${item.isExtra ? " +Extra" : ""}`
      ).join(" • ")}
    </div>
  `;

  document.getElementById("entregaLojaOrigem").value = normalized.entrega.lojaOrigem || "";
  document.getElementById("entregaDataRecebimento").value = normalized.entrega.dataRecebimento || "";
  document.getElementById("entregaDataPrevista").value = normalized.entrega.dataEntregaPrevista || "";
  document.getElementById("entregaDataEntregue").value = normalized.entrega.dataEntregue || "";
  document.getElementById("entregaObservacoes").value = normalized.entrega.observacoes || "";

  const statusSel = document.getElementById("entregaStatusSelect");
  statusSel.value = forceComprouMais ? "Comprou mais no dia" : (normalized.entrega.status || "Aguardando entrega");

  document.getElementById("entregaPagStatus").value = normalized.pagamento.status || "Pendente";
  document.getElementById("entregaPagMomento").value = normalized.pagamento.momento || "Na entrega";
  document.getElementById("entregaPagFaturamento").value = normalized.pagamento.faturamento || "Pra faturar";

  // Monta linhas de Chassi (5 últimos) + Placa por unidade
  renderEntregaUnidadesRows(normalized);

  // Monta extras do dia
  entregaDraftExtras = (normalized.entrega.extrasDia || []).map(x => ({ ...x }));
  if (forceComprouMais && entregaDraftExtras.length === 0) {
    entregaDraftExtras.push(createEmptyOrderItemDraft(true));
  }
  toggleEntregaExtrasSection();
  renderEntregaExtraRows();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  lucide.createIcons();
}

function closeAdminEntregaModal() {
  const modal = document.getElementById("modalAdminEntrega");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function renderEntregaUnidadesRows(order) {
  const container = document.getElementById("entregaUnidadesList");
  if (!container) return;

  const savedUnits = Array.isArray(order.entrega?.unidades) ? order.entrega.unidades : [];
  const expanded = getOrderAllItems(order).flatMap(item =>
    Array.from({ length: Math.max(0, Number(item.quantidade) || 0) }, () => item)
  );
  if (expanded.length === 0) {
    expanded.push({ modelo: "Motocicleta", cor: "Padrão" });
  }

  container.innerHTML = expanded.map((item, idx) => {
    const prev = savedUnits[idx] || {};
    const assignedUnit = prev.unitId && state.unidades.find(unit => unit.id === prev.unitId);
    const unitOptions = getDeliveryUnitOptions(order, item, idx, assignedUnit?.id || "");
    const selectedUnit = unitOptions.find(unit => unit.id === assignedUnit?.id);
    const fallbackChassi = idx === 0 && !prev.chassi5 ? (order.entrega?.chassiUltimos5 || "") : "";
    const fallbackPlaca = idx === 0 && !prev.placa ? (order.entrega?.placa || "") : "";
    return `
      <div class="bg-white p-3 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center" data-unit-row="${idx}">
        <div class="sm:col-span-5">
          <span class="text-[10px] font-bold uppercase text-slate-400 block">${item.isExtra ? "Moto extra" : `Moto #${idx + 1}`}</span>
          <span class="text-xs font-bold text-slate-800">${escapeHtml(item.nome || item.modelo)}</span>
          <span class="text-[11px] text-slate-500 block">Cor: ${escapeHtml(selectedUnit?.cor || item.cor || "Definida na compra")}</span>
          <label class="mt-1 block text-[10px] font-bold text-slate-600">Escolher unidade do estoque</label>
          <select class="entrega-unit-select mt-1 w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] text-slate-800"
            data-previous-unit-id="${escapeHtml(selectedUnit?.id || "")}"
            onchange="updateEntregaUnitSelection(this)" ${order.entrega.status === "Entregue" ? "disabled" : ""}>
            <option value="">${unitOptions.length ? "Selecione uma moto do estoque" : "Nenhuma moto disponível"}</option>
            ${unitOptions.map(unit => {
              const details = [
                unit.chassi ? `Chassi ...${String(unit.chassi).slice(-5)}` : "",
                unit.placa ? `Placa ${unit.placa}` : "",
                unit.chassi || unit.placa ? "" : `Sem chassi/placa · ${unit.id}`,
                unit.cor || ""
              ].filter(Boolean).join(" · ");
              return `<option value="${escapeHtml(unit.id)}" ${selectedUnit?.id === unit.id ? "selected" : ""}>${escapeHtml(details || `${unit.modelo} · ${unit.status}`)}</option>`;
            }).join("")}
          </select>
          <span class="entrega-unit-status text-[10px] ${selectedUnit ? "text-emerald-700" : "text-amber-700"} block mt-1">${selectedUnit ? (selectedUnit.status === "Entregue" ? "Baixa do estoque registrada" : `Reservada no estoque · ${escapeHtml(selectedUnit.status)}`) : "Aguardando seleção de uma moto recebida"}</span>
          <input type="hidden" class="entrega-unit-id" value="${escapeHtml(selectedUnit?.id || "")}">
          <input type="hidden" class="entrega-unit-modelo-id" value="${escapeHtml(item.id || "")}">
          <input type="hidden" class="entrega-unit-modelo" value="${escapeHtml(item.nome || item.modelo)}">
          <input type="hidden" class="entrega-unit-cor" value="${escapeHtml(item.cor || selectedUnit?.cor || "")}">
        </div>
        <div class="sm:col-span-5">
          <label class="block text-[10px] font-bold text-slate-600 mb-1">5 últimos nº Chassi</label>
          <input type="text" maxlength="5" placeholder="Ex: 12345" value="${escapeHtml(selectedUnit ? String(selectedUnit.chassi || "").slice(-5) : (prev.chassi5 || fallbackChassi))}" ${selectedUnit ? "readonly" : ""} oninput="this.value = this.value.toUpperCase()" class="entrega-unit-chassi w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold uppercase focus:outline-none focus:border-red-500">
        </div>
        <div class="sm:col-span-4">
          <label class="block text-[10px] font-bold text-slate-600 mb-1">Placa da Moto</label>
          <input type="text" maxlength="8" placeholder="Ex: ABC1D23 (ou 0KM)" value="${escapeHtml(selectedUnit ? selectedUnit.placa : (prev.placa || fallbackPlaca))}" ${selectedUnit ? "readonly" : ""} oninput="this.value = this.value.toUpperCase()" class="entrega-unit-placa w-full px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold uppercase focus:outline-none focus:border-red-500">
        </div>
      </div>
    `;
  }).join("");
}

function updateEntregaUnitSelection(select) {
  const row = select.closest("[data-unit-row]");
  const selectedId = select.value;
  const duplicate = Array.from(document.querySelectorAll("#entregaUnidadesList .entrega-unit-select"))
    .some(other => other !== select && other.value && other.value === selectedId);
  if (selectedId && duplicate) {
    alert("Essa moto já foi selecionada para outra unidade deste pedido.");
    select.value = select.dataset.previousUnitId || "";
    return;
  }

  const unit = (state.unidades || []).find(candidate => candidate.id === selectedId);
  row.querySelector(".entrega-unit-id").value = unit?.id || "";
  row.querySelector(".entrega-unit-cor").value = unit?.cor || "";
  row.querySelector(".entrega-unit-chassi").value = unit ? String(unit.chassi || "").slice(-5) : "";
  row.querySelector(".entrega-unit-placa").value = unit?.placa || "";
  row.querySelector(".entrega-unit-chassi").readOnly = Boolean(unit);
  row.querySelector(".entrega-unit-placa").readOnly = Boolean(unit);
  row.querySelector(".entrega-unit-status").textContent = unit
    ? (unit.status === "Entregue" ? "Baixa do estoque registrada" : `Reservada no estoque · ${unit.status}`)
    : "Aguardando seleção de uma moto do estoque";
  row.querySelector(".entrega-unit-status").className = `entrega-unit-status text-[10px] ${unit ? "text-emerald-700" : "text-amber-700"} block mt-1`;
  select.dataset.previousUnitId = unit?.id || "";
}

function toggleEntregaExtrasSection() {
  const status = document.getElementById("entregaStatusSelect").value;
  const sec = document.getElementById("entregaExtrasSection");
  const dataEntEl = document.getElementById("entregaDataEntregue");

  if (status === "Entregue" && dataEntEl && !dataEntEl.value) {
    dataEntEl.value = getTodayISO();
  }

  if (status === "Comprou mais no dia" || entregaDraftExtras.length > 0) {
    sec.classList.remove("hidden");
    if (status === "Comprou mais no dia" && entregaDraftExtras.length === 0) {
      entregaDraftExtras.push(createEmptyOrderItemDraft());
      renderEntregaExtraRows();
    }
  } else {
    sec.classList.add("hidden");
  }
}

function addEntregaExtraRow() {
  entregaDraftExtras.push(createEmptyOrderItemDraft(true));
  renderEntregaExtraRows();
}

function removeEntregaExtraRow(idx) {
  entregaDraftExtras.splice(idx, 1);
  if (!entregaDraftExtras.length && document.getElementById("entregaStatusSelect").value === "Comprou mais no dia") {
    document.getElementById("entregaStatusSelect").value = "Aguardando entrega";
    toggleEntregaExtrasSection();
  }
  renderEntregaExtraRows();
}

function removeEntregaExtraUnit(idx) {
  const item = entregaDraftExtras[idx];
  if (!item) return;
  if (Number(item.quantidade) > 1) item.quantidade--;
  else entregaDraftExtras.splice(idx, 1);
  if (!entregaDraftExtras.length && document.getElementById("entregaStatusSelect").value === "Comprou mais no dia") {
    document.getElementById("entregaStatusSelect").value = "Aguardando entrega";
    toggleEntregaExtrasSection();
  }
  renderEntregaExtraRows();
}

function editEntregaExtraUnit(idx) {
  const item = entregaDraftExtras[idx];
  if (!item) return;
  let editIndex = idx;
  if (Number(item.quantidade) > 1) {
    item.quantidade--;
    entregaDraftExtras.splice(idx + 1, 0, { ...item, quantidade: 1 });
    editIndex++;
    renderEntregaExtraRows();
  }
  requestAnimationFrame(() => {
    const row = document.querySelector(`#entregaExtrasList [data-entrega-extra-index="${editIndex}"]`);
    row?.scrollIntoView({ behavior: "smooth", block: "center" });
    row?.querySelectorAll("select")[1]?.focus();
  });
}

function updateEntregaExtraField(idx, field, value) {
  const row = entregaDraftExtras[idx];
  if (!row) return;
  if (field === "motoSelect") {
    const found = state.motos.find(m => m.id === value);
    if (found) {
      row.id = found.id;
      row.nome = found.nome;
      row.precoUnitario = Number(found.precoFaturado) || 0;
      row.cor = getPurchaseColorsForModel(found)[0] || "";
    } else if (value === "__custom__") {
      row.id = "";
      row.nome = "";
    }
    renderEntregaExtraRows();
    return;
  }
  if (field === "quantidade") {
    row.quantidade = Math.max(1, parseInt(value, 10) || 1);
  } else if (field === "precoUnitario") {
    row.precoUnitario = Math.max(0, parseFloat(value) || 0);
  } else if (field === "cor") {
    const model = state.motos.find(candidate => candidate.id === row.id || candidate.nome === row.nome);
    row.cor = getPurchaseColorsForModel(model).find(color =>
      normalizeInventoryText(color) === normalizeInventoryText(value)
    ) || "";
  } else {
    row[field] = value;
  }
}

function renderEntregaExtraRows() {
  const container = document.getElementById("entregaExtrasList");
  if (!container) return;

  if (entregaDraftExtras.length === 0) {
    container.innerHTML = `<p class="text-[11px] text-slate-500">Nenhuma moto extra adicionada ainda.</p>`;
    return;
  }

  container.innerHTML = entregaDraftExtras.map((item, idx) => {
    const matched = state.motos.find(m => m.id === item.id || m.nome === item.nome);
    const isCustom = !matched;
    const colorOptions = getPurchaseColorsForModel(matched);
    item.cor = getCanonicalOrderColor(item, colorOptions);
    return `
      <div data-entrega-extra-index="${idx}" class="bg-white p-2.5 rounded-xl border border-blue-200 grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
        <div class="sm:col-span-4">
          <label class="block text-[10px] font-bold text-slate-500 mb-1">Modelo Extra</label>
          <select onchange="updateEntregaExtraField(${idx}, 'motoSelect', this.value)" class="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs">
            ${state.motos.map(m => `<option value="${escapeHtml(m.id)}" ${matched && matched.id === m.id ? "selected" : ""}>${escapeHtml(m.nome)}</option>`).join("")}
            <option value="__custom__" ${isCustom ? "selected" : ""}>Outro modelo</option>
          </select>
          ${isCustom ? `<input type="text" placeholder="Nome do modelo" value="${escapeHtml(item.nome)}" oninput="updateEntregaExtraField(${idx}, 'nome', this.value)" class="mt-1 w-full px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs">` : ""}
        </div>
        <div class="sm:col-span-3">
          <label class="block text-[10px] font-bold text-slate-500 mb-1">Cor cadastrada em Compras</label>
          <select onchange="updateEntregaExtraField(${idx}, 'cor', this.value)" ${colorOptions.length ? "" : "disabled"} class="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs disabled:text-slate-400">
            <option value="">${colorOptions.length ? "Selecione uma cor comprada" : "Sem compra cadastrada"}</option>
            ${colorOptions.map(color => `<option value="${escapeHtml(color)}" ${normalizeInventoryText(color) === normalizeInventoryText(item.cor) ? "selected" : ""}>${escapeHtml(color)}</option>`).join("")}
          </select>
        </div>
        <div class="sm:col-span-1">
          <label class="block text-[10px] font-bold text-slate-500 mb-1">Qtd</label>
          <input type="number" min="1" value="${item.quantidade}" oninput="updateEntregaExtraField(${idx}, 'quantidade', this.value)" class="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold">
        </div>
        <div class="sm:col-span-2">
          <label class="block text-[10px] font-bold text-slate-500 mb-1">Valor</label>
          <input type="number" step="0.01" min="0" value="${item.precoUnitario}" oninput="updateEntregaExtraField(${idx}, 'precoUnitario', this.value)" class="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono">
        </div>
        <div class="sm:col-span-2 flex flex-wrap items-center gap-1">
          <button type="button" onclick="editEntregaExtraUnit(${idx})" class="px-2 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[10px] font-bold" title="Separar uma unidade para edição">Editar 1</button>
          <button type="button" onclick="removeEntregaExtraUnit(${idx})" class="px-2 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-[10px] font-bold" title="Excluir uma unidade extra">Excluir 1</button>
          <button type="button" onclick="removeEntregaExtraRow(${idx})" class="p-1.5 text-red-500 hover:bg-red-50 rounded-lg" title="Remover toda a linha extra">
            <i data-lucide="x" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

async function handleSaveAdminEntrega(e) {
  e.preventDefault();
  if (!(await inventorySyncPromise)) {
    alert("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
    return;
  }
  const orderId = document.getElementById("entregaOrderId").value;
  const idx = state.orders.findIndex(o => o.id === orderId);
  if (idx === -1) return;

  const previousOrder = normalizeOrder(state.orders[idx]);
  const order = normalizeOrder(previousOrder);
  const lojaOrigem = document.getElementById("entregaLojaOrigem").value.trim();
  const dataRecebimento = document.getElementById("entregaDataRecebimento").value;
  const dataEntregaPrevista = document.getElementById("entregaDataPrevista").value;
  const dataEntregue = document.getElementById("entregaDataEntregue").value;
  const statusEntrega = document.getElementById("entregaStatusSelect").value;
  const pagStatus = document.getElementById("entregaPagStatus").value;
  const pagMomento = document.getElementById("entregaPagMomento").value;
  const pagFaturamento = document.getElementById("entregaPagFaturamento").value;
  const observacoes = document.getElementById("entregaObservacoes").value.trim();

  const unitRows = document.querySelectorAll("#entregaUnidadesList [data-unit-row]");
  const unidades = Array.from(unitRows).map(row => ({
    unitId: row.querySelector(".entrega-unit-id")?.value || "",
    id: row.querySelector(".entrega-unit-modelo-id")?.value || "",
    modelo: row.querySelector(".entrega-unit-modelo")?.value || "",
    cor: row.querySelector(".entrega-unit-cor")?.value || "",
    chassi5: (row.querySelector(".entrega-unit-chassi")?.value || "").trim().toUpperCase(),
    placa: (row.querySelector(".entrega-unit-placa")?.value || "").trim().toUpperCase(),
    ...(row.querySelector(".entrega-unit-id")?.value
      ? { selecionadoPeloAdministrador: true }
      : {})
  }));

  const chassisList = unidades.map(u => u.chassi5).filter(Boolean);
  const placasList = unidades.map(u => u.placa).filter(Boolean);

  const submittedExtras = entregaDraftExtras
    .filter(x => (x.nome || "").trim() && Number(x.quantidade) > 0).map(x => ({
        id: x.id || "",
        nome: x.nome.trim(),
        cor: (x.cor || "").trim(),
        quantidade: Number(x.quantidade) || 1,
        precoUnitario: Number(x.precoUnitario) || 0
      }));
  const invalidExtraColor = submittedExtras.find(item => {
    if (!item.cor) return false;
    const model = state.motos.find(candidate => candidate.id === item.id || candidate.nome === item.nome);
    return !getPurchaseColorsForModel(model).some(color =>
      normalizeInventoryText(color) === normalizeInventoryText(item.cor)
    );
  });
  if (statusEntrega === "Comprou mais no dia" && invalidExtraColor) {
    alert(`A cor da moto extra ${invalidExtraColor.nome} precisa estar cadastrada em Compras.`);
    return;
  }
  if (statusEntrega === "Comprou mais no dia" && submittedExtras.some(item => !item.cor)) {
    alert("Para adicionar uma moto extra, selecione uma cor de veículo já cadastrada em Compras.");
    return;
  }
  const validExtras = submittedExtras;

  order.pagamento = {
    momento: pagMomento,
    faturamento: pagFaturamento,
    status: pagStatus
  };

  order.entrega = {
    status: statusEntrega === "Entregue" && previousOrder.entrega.status !== "Entregue"
      ? "Aguardando entrega"
      : statusEntrega,
    lojaOrigem,
    dataRecebimento,
    dataEntregaPrevista,
    dataEntregue: statusEntrega === "Entregue"
      ? (dataEntregue || getTodayISO())
      : (previousOrder.entrega.status === "Entregue" ? "" : dataEntregue),
    chassiUltimos5: chassisList.join(", "),
    placa: placasList.join(", "),
    unidades,
    extrasDia: validExtras,
    observacoes
  };

  try {
    validateDeliveryUnitSelections(order, unidades, previousOrder.entrega.status === "Entregue");
  } catch (error) {
    alert(error.message);
    return;
  }

  order.totalUnits = order.itens.reduce((total, item) => total + (Number(item.quantidade) || 0), 0)
    + validExtras.reduce((total, item) => total + (Number(item.quantidade) || 0), 0);
  order.totalValor = order.itens.reduce((total, item) => total + ((Number(item.quantidade) || 0) * (Number(item.precoUnitario) || 0)), 0)
    + validExtras.reduce((total, item) => total + ((Number(item.quantidade) || 0) * (Number(item.precoUnitario) || 0)), 0);

  state.orders[idx] = order;
  Storage.saveOrders(state.orders);

  try {
    if (previousOrder.entrega.status === "Entregue" && statusEntrega !== "Entregue") {
      await restoreOrderUnitsToStock(orderId);
    }
    await reconcileInventoryReservations();
    const updatedOrder = state.orders.find(item => item.id === orderId);
    if (!updatedOrder) throw new Error("O pedido não foi encontrado após atualizar as reservas.");

    updatedOrder.entrega.chassiUltimos5 = updatedOrder.entrega.unidades.map(unit => unit.chassi5).filter(Boolean).join(", ");
    updatedOrder.entrega.placa = updatedOrder.entrega.unidades.map(unit => unit.placa).filter(Boolean).join(", ");

    if (statusEntrega === "Entregue") {
      const missing = getUnassignedOrderUnits(updatedOrder);
      if (missing.length) {
        updatedOrder.entrega.status = previousOrder.entrega.status === "Entregue" ? "Entregue" : "Aguardando entrega";
        updatedOrder.entrega.dataEntregue = previousOrder.entrega.status === "Entregue"
          ? previousOrder.entrega.dataEntregue
          : "";
        Storage.saveOrders(state.orders);
        if (typeof SupabaseDB !== "undefined") await SupabaseDB.updateOrder(updatedOrder, false);
        closeAdminEntregaModal();
        renderAdminEntregas();
        renderAdminPedidos();
        renderAdminRelatorios();
        alert(`A venda continua pendente: faltam ${missing.length} moto(s) recebida(s) e vinculada(s) ao pedido. Registre essas unidades no estoque e tente novamente.`);
        return;
      }
      await saveOrderUnitsAsDelivered(updatedOrder, updatedOrder.entrega.dataEntregue || getTodayISO());
    } else {
      updatedOrder.entrega.status = statusEntrega;
      Storage.saveOrders(state.orders);
      if (typeof SupabaseDB !== "undefined") await SupabaseDB.updateOrder(updatedOrder, false);
    }
  } catch (error) {
    console.error("Erro ao atualizar entrega e estoque:", error);
    alert(error.message || "Não foi possível atualizar a entrega e o estoque.");
    return;
  }

  closeAdminEntregaModal();
  renderAdminUnidades();
  renderAdminEntregas();
  renderAdminPedidos();
  renderAdminRelatorios();
  showToast(`Dados de entrega do pedido #${order.id} salvos!`);
}

// ============================================================================
// RELATÓRIOS DE PEDIDOS POR NOME / LOJA, QUANTIDADE, MODELOS E CORES
// ============================================================================
function getFilteredReportOrders() {
  state.orders = (state.orders || []).map(normalizeOrder);
  const lojaQ = (document.getElementById("relatorioFiltroLoja")?.value || "").trim().toLowerCase();
  const dataIni = document.getElementById("relatorioDataInicio")?.value || "";
  const dataFim = document.getElementById("relatorioDataFim")?.value || "";
  const statusFilter = document.getElementById("relatorioFiltroStatus")?.value || "todos";

  return state.orders.filter(o => {
    if (o.status === "Cancelado") return false;
    const nomeLoja = `${o.lojista.nome} ${o.lojista.responsavel} ${o.vendedor}`.toLowerCase();
    if (lojaQ && !nomeLoja.includes(lojaQ)) return false;

    const dPed = o.dataPedido || (o.data ? o.data.slice(0, 10) : "");
    if (dataIni && dPed && dPed < dataIni) return false;
    if (dataFim && dPed && dPed > dataFim) return false;

    if (statusFilter === "pag_pendente" && (o.pagamento?.status || "Pendente") !== "Pendente") return false;
    if (statusFilter === "pag_finalizado" && o.pagamento?.status !== "Finalizado") return false;
    if (statusFilter === "ent_aguardando" && o.entrega?.status !== "Aguardando entrega") return false;
    if (statusFilter === "ent_adiado" && o.entrega?.status !== "Adiado") return false;
    if (statusFilter === "ent_entregue" && o.entrega?.status !== "Entregue") return false;
    if (statusFilter === "ent_comprou_mais" && o.entrega?.status !== "Comprou mais no dia") return false;
    return true;
  });
}

function getFilteredReportDeliveredUnits() {
  const lojaQ = (document.getElementById("relatorioFiltroLoja")?.value || "").trim().toLowerCase();
  const dataIni = document.getElementById("relatorioDataInicio")?.value || "";
  const dataFim = document.getElementById("relatorioDataFim")?.value || "";
  const statusFilter = document.getElementById("relatorioFiltroStatus")?.value || "todos";
  if (statusFilter !== "todos" && statusFilter !== "ent_entregue") return [];

  const ordersById = new Map((state.orders || []).map(order => [order.id, normalizeOrder(order)]));
  return (state.unidades || [])
    .filter(unit => {
      if (unit.status !== "Entregue") return false;
      const deliveryDate = unit.dataEntrega || "";
      if (dataIni && (!deliveryDate || deliveryDate < dataIni)) return false;
      if (dataFim && (!deliveryDate || deliveryDate > dataFim)) return false;
      const order = ordersById.get(unit.pedidoCodigo);
      const customer = unit.loja || unit.cliente || order?.lojista?.nome || "";
      const responsible = order?.lojista?.responsavel || "";
      return !lojaQ || `${customer} ${responsible} ${order?.vendedor || ""} ${unit.modelo}`.toLowerCase().includes(lojaQ);
    })
    .sort((a, b) => (b.dataEntrega || "").localeCompare(a.dataEntrega || ""));
}

function renderDeliveredUnitsReport(container) {
  const units = getFilteredReportDeliveredUnits();
  if (!units.length) {
    container.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">Nenhuma moto entregue encontrada para os filtros selecionados.</p>`;
    return;
  }
  const ordersById = new Map((state.orders || []).map(order => [order.id, normalizeOrder(order)]));
  container.innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full min-w-[760px] text-left text-xs">
        <thead class="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase text-[10px] font-bold">
          <tr>
            <th class="py-2.5 px-3">Data da entrega</th>
            <th class="py-2.5 px-3">Modelo / Cor</th>
            <th class="py-2.5 px-3">Placa</th>
            <th class="py-2.5 px-3">Cliente ou loja</th>
            <th class="py-2.5 px-3">Vendedor</th>
            <th class="py-2.5 px-3">Pedido / Venda</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${units.map(unit => {
            const order = ordersById.get(unit.pedidoCodigo);
            const customer = unit.loja || unit.cliente || order?.lojista?.nome || "—";
            return `<tr>
              <td class="py-2.5 px-3 whitespace-nowrap">${formatDateBR(unit.dataEntrega)}</td>
              <td class="py-2.5 px-3"><strong>${escapeHtml(unit.modelo || "—")}</strong><span class="block text-slate-500">${escapeHtml(unit.cor || "")}</span></td>
              <td class="py-2.5 px-3 font-mono font-bold">${escapeHtml(unit.placa || "—")}</td>
              <td class="py-2.5 px-3">${escapeHtml(customer)}</td>
              <td class="py-2.5 px-3">${escapeHtml(order?.vendedor || "—")}</td>
              <td class="py-2.5 px-3 font-mono">${escapeHtml(unit.pedidoCodigo || "—")}</td>
            </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function renderAdminRelatorios() {
  const resumoContainer = document.getElementById("relatorioResumoLojasContainer");
  const detContainer = document.getElementById("relatorioDetalhadoContainer");
  const deliveredUnitsContainer = document.getElementById("relatorioEntregasUnidadesContainer");
  const datalist = document.getElementById("relatorioLojasDatalist");
  if (!resumoContainer || !detContainer || !deliveredUnitsContainer) return;
  renderDeliveredUnitsReport(deliveredUnitsContainer);

  // Atualiza sugestões de lojas no datalist
  if (datalist) {
    const uniqueLojas = [...new Set((state.orders || []).flatMap(order =>
      [order.lojista?.nome || "", order.vendedor || ""].map(value => value.trim()).filter(Boolean)
    ))].sort();
    datalist.innerHTML = uniqueLojas.map(l => `<option value="${escapeHtml(l)}">`).join("");
  }

  const list = getFilteredReportOrders();
  const totalPedidos = list.length;
  const totalMotos = list.reduce((s, o) => s + getOrderCombinedUnits(o), 0);
  const totalValor = list.reduce((s, o) => s + getOrderCombinedValor(o), 0);

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };
  setTxt("relatorioTotalPedidos", totalPedidos);
  setTxt("relatorioTotalMotos", totalMotos);
  setTxt("relatorioTotalValor", formatMoney(totalValor));

  if (list.length === 0) {
    resumoContainer.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">Nenhum registro encontrado para os filtros selecionados.</p>`;
    detContainer.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">Ajuste os filtros ou cadastre novos pedidos.</p>`;
    return;
  }

  // Agrupamento por Nome / Loja
  const byLoja = new Map();
  list.forEach(order => {
    const rawName = (order.lojista.nome || "Sem nome").trim();
    const key = rawName.toLowerCase();
    if (!byLoja.has(key)) {
      byLoja.set(key, {
        nome: rawName,
        pedidosCount: 0,
        vendasDiretasCount: 0,
        totalMotos: 0,
        totalValor: 0,
        pagPendentes: 0,
        pagFinalizados: 0,
        modelosMap: new Map()
      });
    }
    const group = byLoja.get(key);
    if (order.tipoRegistro === "venda_direta") group.vendasDiretasCount += 1;
    else group.pedidosCount += 1;
    group.totalMotos += getOrderCombinedUnits(order);
    group.totalValor += getOrderCombinedValor(order);
    if (order.pagamento?.status === "Finalizado") group.pagFinalizados += 1;
    else group.pagPendentes += 1;

    getOrderAllItems(order).forEach(it => {
      const mKey = `${it.nome}|||${it.cor || "Padrão"}`;
      const prevQty = group.modelosMap.get(mKey) || 0;
      group.modelosMap.set(mKey, prevQty + (Number(it.quantidade) || 0));
    });
  });

  resumoContainer.innerHTML = Array.from(byLoja.values()).map(g => {
    const modelosBadges = Array.from(g.modelosMap.entries()).map(([k, q]) => {
      const [modelo, cor] = k.split("|||");
      return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-800"><strong>${q}x</strong> ${escapeHtml(modelo)} <span class="text-slate-500">(${escapeHtml(cor)})</span></span>`;
    }).join("");

    return `
      <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-bold text-sm text-slate-900">${escapeHtml(g.nome)}</span>
            <span class="text-xs text-slate-500 ml-2">${g.pedidosCount} pedido(s)${g.vendasDiretasCount ? ` · ${g.vendasDiretasCount} venda(s) direta(s)` : ""}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2 py-0.5 rounded-md bg-red-100 text-red-800 font-bold">${g.totalMotos} moto(s)</span>
            <span class="font-mono font-black text-slate-900">${formatMoney(g.totalValor)}</span>
            ${g.pagPendentes > 0 ? `<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold text-[11px]">${g.pagPendentes} pag. pendente</span>` : `<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[11px]">Pagamentos finalizados</span>`}
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">${modelosBadges}</div>
      </div>
    `;
  }).join("");

  // Detalhamento: Tabela no tablet/PC + Cards no celular
  const desktopTable = `
    <div class="hidden md:block overflow-x-auto">
      <table class="w-full text-left text-xs border-collapse">
        <thead class="bg-slate-50 text-slate-600 border-b border-slate-200 uppercase text-[10px] font-bold">
          <tr>
            <th class="py-2.5 px-3">Data / Registro</th>
            <th class="py-2.5 px-3">Nome / Loja</th>
            <th class="py-2.5 px-3">Vendedor</th>
            <th class="py-2.5 px-3">Qtd</th>
            <th class="py-2.5 px-3">Modelos e Cores</th>
            <th class="py-2.5 px-3">Pagamento</th>
            <th class="py-2.5 px-3">Entrega / Chassi / Placa</th>
            <th class="py-2.5 px-3 text-right">Valor</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${list.map(o => {
            const allItems = getOrderAllItems(o);
            const totalUn = getOrderCombinedUnits(o);
            const totalVal = getOrderCombinedValor(o);
            const ent = o.entrega || {};
            return `
              <tr class="align-top">
                <td class="py-2.5 px-3 whitespace-nowrap">
                  <strong class="block text-slate-900">${formatDateBR(o.dataPedido)}</strong>
                  <span class="font-mono text-[11px] text-slate-500">#${escapeHtml(o.id)}</span>
                  ${o.tipoRegistro === "venda_direta" ? `<span class="block text-[10px] font-bold text-emerald-700">Venda direta</span>` : ""}
                </td>
                <td class="py-2.5 px-3 font-bold text-slate-900">${escapeHtml(o.lojista.nome)}</td>
                <td class="py-2.5 px-3">${escapeHtml(o.vendedor || "—")}</td>
                <td class="py-2.5 px-3 font-bold text-red-600">${totalUn}</td>
                <td class="py-2.5 px-3">
                  ${allItems.map(i => `<div class="text-[11px]"><strong>${i.quantidade}x</strong> ${escapeHtml(i.nome)} (${escapeHtml(i.cor || "Padrão")})${i.isExtra ? ' <span class="text-blue-600 font-bold">[+Dia]</span>' : ""}</div>`).join("")}
                </td>
                <td class="py-2.5 px-3 space-y-1">${getPaymentBadgesHtml(o)}</td>
                <td class="py-2.5 px-3 text-[11px] space-y-0.5">
                  <div>${getDeliveryStatusBadgeHtml(ent.status)}</div>
                  ${ent.lojaOrigem ? `<div>Compra: <strong>${escapeHtml(ent.lojaOrigem)}</strong></div>` : ""}
                  ${ent.chassiUltimos5 ? `<div>Chassi: <strong class="font-mono">${escapeHtml(ent.chassiUltimos5)}</strong></div>` : ""}
                  ${ent.placa ? `<div>Placa: <strong class="font-mono">${escapeHtml(ent.placa)}</strong></div>` : ""}
                  ${ent.dataRecebimento || ent.dataEntregaPrevista ? `<div>Rec: ${formatDateBR(ent.dataRecebimento)} • Ent: ${formatDateBR(ent.dataEntregaPrevista)}</div>` : ""}
                  ${ent.dataEntregue ? `<div>Entregue em: <strong>${formatDateBR(ent.dataEntregue)}</strong></div>` : ""}
                </td>
                <td class="py-2.5 px-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">${formatMoney(totalVal)}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;

  const mobileCards = `
    <div class="md:hidden space-y-3">
      ${list.map(o => {
        const allItems = getOrderAllItems(o);
        const totalUn = getOrderCombinedUnits(o);
        const totalVal = getOrderCombinedValor(o);
        const ent = o.entrega || {};
        return `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2 text-xs">
            <div class="flex justify-between items-center">
              <strong class="text-slate-900">${escapeHtml(o.lojista.nome)}</strong>
              <span class="font-mono text-[11px] text-slate-500">${formatDateBR(o.dataPedido)}</span>
            </div>
            <div class="text-[11px] text-slate-500">Vendedor: <strong class="text-slate-700">${escapeHtml(o.vendedor || "—")}</strong></div>
            <div class="space-y-0.5 text-slate-700">
              ${allItems.map(i => `<div><strong>${i.quantidade}x</strong> ${escapeHtml(i.nome)} (${escapeHtml(i.cor || "Padrão")})${i.isExtra ? " [+Extra]" : ""}</div>`).join("")}
            </div>
            <div class="flex flex-wrap gap-1.5">${getPaymentBadgesHtml(o)} ${getDeliveryStatusBadgeHtml(ent.status)}</div>
            ${ent.dataEntregue ? `<div class="text-emerald-700 font-semibold">Entregue em: ${formatDateBR(ent.dataEntregue)}</div>` : ""}
            ${ent.chassiUltimos5 || ent.placa || ent.lojaOrigem ? `
              <div class="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                ${ent.lojaOrigem ? `Compra: ${escapeHtml(ent.lojaOrigem)} • ` : ""}
                ${ent.chassiUltimos5 ? `Chassi: ${escapeHtml(ent.chassiUltimos5)} • ` : ""}
                ${ent.placa ? `Placa: ${escapeHtml(ent.placa)}` : ""}
              </div>
            ` : ""}
            <div class="flex justify-between pt-1 border-t border-slate-100 font-bold">
              <span>${totalUn} moto(s)</span>
              <span class="text-red-600 font-mono">${formatMoney(totalVal)}</span>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  detContainer.innerHTML = desktopTable + mobileCards;
}

function exportReportCSV() {
  const list = getFilteredReportOrders();
  const deliveredUnits = getFilteredReportDeliveredUnits();
  if (list.length === 0 && deliveredUnits.length === 0) {
    showToast("Não há dados no relatório para exportar.");
    return;
  }

  const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const headers = [
    "Codigo",
    "Tipo de Registro",
    "Data Pedido",
    "Nome ou Loja",
    "Vendedor",
    "Qtd Total Motos",
    "Modelos e Cores",
    "Pagamento Momento",
    "Pagamento Faturamento",
    "Situacao Pagamento",
    "Status Entrega",
    "Loja Comprada",
    "Chassi (5 ultimos)",
    "Placa",
    "Data Recebimento",
    "Data Entrega Prevista",
    "Data Entregue",
    "Valor Total"
  ];

  const rows = list.map(o => {
    const allItems = getOrderAllItems(o);
    const modelosCores = allItems.map(i => `${i.quantidade}x ${i.nome} (${i.cor || "Padrao"})${i.isExtra ? " [Extra]" : ""}`).join(" | ");
    const ent = o.entrega || {};
    const pag = o.pagamento || {};
    return [
      o.id,
      o.tipoRegistro === "venda_direta" ? "Venda direta" : "Pedido",
      formatDateBR(o.dataPedido),
      o.lojista.nome,
      o.vendedor || "",
      getOrderCombinedUnits(o),
      modelosCores,
      getPaymentMomentLabel(pag.momento),
      pag.faturamento || "Pra faturar",
      pag.status === "Finalizado" ? "Tudo finalizado" : "Ficou pendente",
      ent.status || "Aguardando entrega",
      ent.lojaOrigem || "",
      ent.chassiUltimos5 || "",
      ent.placa || "",
      formatDateBR(ent.dataRecebimento),
      formatDateBR(ent.dataEntregaPrevista),
      formatDateBR(ent.dataEntregue),
      getOrderCombinedValor(o).toFixed(2).replace(".", ",")
    ].map(csvCell).join(";");
  });

  const ordersById = new Map((state.orders || []).map(order => [order.id, normalizeOrder(order)]));
  const deliveryHeaders = ["Data Entrega", "Modelo", "Cor", "Placa", "Chassi (5 ultimos)", "Cliente ou Loja", "Vendedor", "Codigo Pedido"];
  const deliveryRows = deliveredUnits.map(unit => {
    const order = ordersById.get(unit.pedidoCodigo);
    return [
      formatDateBR(unit.dataEntrega),
      unit.modelo || "",
      unit.cor || "",
      unit.placa || "",
      String(unit.chassi || "").slice(-5),
      unit.loja || unit.cliente || order?.lojista?.nome || "",
      order?.vendedor || "",
      unit.pedidoCodigo || ""
    ].map(csvCell).join(";");
  });
  const csvContent = "\uFEFF" + [
    headers.map(csvCell).join(";"),
    ...rows,
    "",
    csvCell("Motos entregues"),
    deliveryHeaders.map(csvCell).join(";"),
    ...deliveryRows
  ].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `relatorio_pedidos_${getTodayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Relatório CSV exportado!");
}

function printAdminReport() {
  document.body.classList.add("printing-report");
  window.print();
  setTimeout(() => {
    document.body.classList.remove("printing-report");
  }, 500);
}

// ============================================================================
// CONFIGURAÇÕES, BACKUP & RESTAURAÇÃO
// ============================================================================
function loadAdminConfig() {
  document.getElementById("configWhatsAppInput").value = state.config.whatsappNumber || "5598988888888";
  document.getElementById("configCatalogTitleInput").value = state.config.catalogTitle || "REI DAS MOTOS 0KM";
  const tabelaTituloEl = document.getElementById("configTabelaTituloInput");
  if (tabelaTituloEl) tabelaTituloEl.value = state.config.tabelaTitulo || "";
  document.getElementById("configPixKeyInput").value = state.config.pixKey || "";
  document.getElementById("configPixBankInput").value = state.config.pixBank || "";
  document.getElementById("configPixBeneficiaryInput").value = state.config.pixBeneficiary || "";
  document.getElementById("configNewPasswordInput").value = "";
  
  const supaUrlEl = document.getElementById("configSupabaseUrlInput");
  const supaKeyEl = document.getElementById("configSupabaseKeyInput");
  if (supaUrlEl) supaUrlEl.value = state.config.supabaseUrl || "";
  if (supaKeyEl) supaKeyEl.value = state.config.supabaseKey || "";
  if (typeof SupabaseDB !== "undefined") SupabaseDB.init();
}

async function loadPublicPixConfig() {
  try {
    const response = await fetch("/api/pix", { cache: "no-store" });
    if (!response.ok) throw new Error(await responseErrorMessage(response));
    const pix = await response.json();
    if (typeof pix.pixKey !== "string" || typeof pix.pixBank !== "string" || typeof pix.pixBeneficiary !== "string") {
      throw new Error("A API retornou dados PIX inválidos.");
    }

    state.config.pixKey = pix.pixKey;
    state.config.pixBank = pix.pixBank;
    state.config.pixBeneficiary = pix.pixBeneficiary;
    Storage.saveConfig(state.config);
  } catch (error) {
    state.pixConfigLoadError = error.message || "Falha ao carregar os dados PIX.";
    console.warn("Não foi possível carregar os dados PIX compartilhados:", error);
  } finally {
    state.pixConfigLoading = false;
    const checkout = document.getElementById("modalCheckout");
    if (checkout && !checkout.classList.contains("hidden")) updateCheckoutPaymentInfo();
  }
}

async function handleSaveConfig(e) {
  e.preventDefault();
  const phone = document.getElementById("configWhatsAppInput").value.trim().replace(/\D/g, "");
  const title = document.getElementById("configCatalogTitleInput").value.trim();
  const tabelaTituloEl = document.getElementById("configTabelaTituloInput");
  const tabelaTitulo = tabelaTituloEl ? tabelaTituloEl.value.trim() : "";
  const pixKey = document.getElementById("configPixKeyInput").value.trim();
  const pixBank = document.getElementById("configPixBankInput").value.trim();
  const pixBeneficiary = document.getElementById("configPixBeneficiaryInput").value.trim();
  const newPass = document.getElementById("configNewPasswordInput").value.trim();

  const supaUrlEl = document.getElementById("configSupabaseUrlInput");
  const supaKeyEl = document.getElementById("configSupabaseKeyInput");
  const supaUrl = supaUrlEl ? supaUrlEl.value.trim() : "";
  const supaKey = supaKeyEl ? supaKeyEl.value.trim() : "";

  if ([pixKey, pixBank, pixBeneficiary].some(Boolean) && ![pixKey, pixBank, pixBeneficiary].every(Boolean)) {
    alert("Para habilitar pagamento via PIX, preencha a chave, o banco e o nome do favorecido.");
    return;
  }

  const pixChanged = pixKey !== (state.config.pixKey || "")
    || pixBank !== (state.config.pixBank || "")
    || pixBeneficiary !== (state.config.pixBeneficiary || "");
  const adminPinChanged = !!newPass && newPass !== state.adminPin;
  state.config.whatsappNumber = phone || "5598988888888";
  if (title) state.config.catalogTitle = title;
  state.config.tabelaTitulo = tabelaTitulo;
  state.config.pixKey = pixKey;
  state.config.pixBank = pixBank;
  state.config.pixBeneficiary = pixBeneficiary;
  if (newPass) {
    state.config.adminPin = newPass;
    state.config.adminPinHash = "";
  }
  state.config.supabaseUrl = supaUrl;
  state.config.supabaseKey = supaKey;

  Storage.saveConfig(state.config);
  renderHomeTabelaTitulo();
  let pixSyncError = null;
  if (pixChanged) {
    try {
      const response = await fetch("/api/pix", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-pin": state.adminPin
        },
        body: JSON.stringify({ pixKey, pixBank, pixBeneficiary })
      });
      if (!response.ok) throw new Error(await responseErrorMessage(response));
      state.pixConfigLoadError = "";
      state.pixConfigLoading = false;
    } catch (error) {
      pixSyncError = error;
      console.warn("Não foi possível sincronizar os dados PIX com o servidor:", error);
    }
  }

  let configSyncError = null;
  if (typeof SupabaseDB !== "undefined") {
    SupabaseDB.init();
    const configResult = await SupabaseDB.saveConfig(state.config);
    if (!configResult) configSyncError = new Error("Não foi possível sincronizar a senha e as configurações com o Supabase.");
  }
  if (pixSyncError || configSyncError || adminPinChanged) {
    const syncMessages = [pixSyncError?.message, configSyncError?.message].filter(Boolean).join(" ");
    const pinMessage = adminPinChanged
      ? " A nova senha do painel não altera a variável de servidor automaticamente. Atualize ADMIN_PIN nas variáveis do Vercel para o mesmo valor e faça um novo deploy; até lá, as APIs de estoque e PIX podem negar acesso."
      : "";
    alert(`As configurações foram salvas neste navegador, mas parte dos dados não foi sincronizada para os outros clientes. ${syncMessages}${pinMessage}`);
  } else {
    showToast("Configurações salvas e dados PIX sincronizados!");
  }
}

function exportJSONBackup() {
  const backup = {
    motos: state.motos,
    unidades: state.unidades,
    orders: state.orders,
    config: state.config,
    exportedAt: new Date().toISOString()
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `backup_catalogo_motos_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importJSONBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.motos && Array.isArray(data.motos)) {
        state.motos = data.motos;
        Storage.saveMotos(state.motos);
      }
      if (data.orders && Array.isArray(data.orders)) {
        state.orders = data.orders;
        Storage.saveOrders(state.orders);
      }
      if (data.unidades && Array.isArray(data.unidades)) {
        state.unidades = data.unidades;
        Storage.saveUnidades(state.unidades);
      }
      if (data.config) {
        state.config = data.config;
        Storage.saveConfig(state.config);
      }
      renderAdminMotosTable();
      renderAdminUnidades();
      renderAdminPedidos();
      renderCatalog();
      showToast("Dados importados com sucesso!");
    } catch (err) {
      alert("Arquivo de backup inválido.");
    }
  };
  reader.readAsText(file);
}

function resetDefaultCatalog() {
  if (confirm("Deseja restaurar o catálogo padrão de fábrica? Todas as motos atuais serão substituídas pelas padrões.")) {
    state.motos = JSON.parse(JSON.stringify(DEFAULT_MOTOS));
    Storage.saveMotos(state.motos);
    renderAdminMotosTable();
    renderCatalog();
    showToast("Catálogo padrão restaurado com sucesso!");
  }
}

// ============================================================================
// TOAST NOTIFICATIONS
// ============================================================================
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  const msgEl = document.getElementById("toastMessage");
  
  if (!toast || !msgEl) return;
  msgEl.textContent = message;

  toast.classList.remove("translate-y-20", "opacity-0");
  toast.classList.add("translate-y-0", "opacity-100");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("translate-y-0", "opacity-100");
    toast.classList.add("translate-y-20", "opacity-0");
  }, 2800);
}

// ============================================================================
// MÁSCARAS DE ENTRADA (CNPJ & TELEFONE)
// ============================================================================
function setupInputMasks() {
  const cnpjInput = document.getElementById("lojaCNPJ");
  if (cnpjInput) {
    cnpjInput.addEventListener("input", function(e) {
      const digits = e.target.value.replace(/\D/g, "").slice(0, 14);
      const isCnpj = digits.length > 11;
      const groupSizes = isCnpj ? [2, 3, 3, 4, 2] : [3, 3, 3, 2];
      const separators = isCnpj ? [".", ".", "/", "-"] : [".", ".", "-"];
      let formatted = "";
      let offset = 0;

      groupSizes.forEach((size, index) => {
        if (offset >= digits.length) return;
        if (index > 0) formatted += separators[index - 1];
        formatted += digits.slice(offset, offset + size);
        offset += size;
      });

      e.target.value = formatted;
    });
  }

  const telInput = document.getElementById("lojaTelefone");
  if (telInput) {
    telInput.addEventListener("input", function(e) {
      let v = e.target.value.replace(/\D/g, "");
      if (v.length > 11) v = v.substring(0, 11);
      if (v.length > 10) {
        e.target.value = v.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (v.length > 5) {
        e.target.value = v.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
      } else if (v.length > 2) {
        e.target.value = v.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
      } else {
        e.target.value = v;
      }
    });
  }
}

// ============================================================================
// INICIALIZAÇÃO E EVENT LISTENERS
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar Supabase se configurado
  if (typeof SupabaseDB !== "undefined") {
    SupabaseDB.init();
  }
  loadPublicPixConfig();

  // Inicializar vitrine e contadores
  renderHomeTabelaTitulo();
  renderCatalog();
  updateCartBadge();
  setupInputMasks();

  // Lightbox / Zoom de fotos
  const modalFotoZoom = document.getElementById("modalFotoZoom");
  if (modalFotoZoom) {
    modalFotoZoom.addEventListener("click", (e) => {
      if (e.target.id === "modalFotoZoom") closePhotoZoom();
    });
  }
  const btnClosePhotoZoom = document.getElementById("btnClosePhotoZoom");
  if (btnClosePhotoZoom) btnClosePhotoZoom.addEventListener("click", closePhotoZoom);
  const btnPhotoZoomPrev = document.getElementById("btnPhotoZoomPrev");
  if (btnPhotoZoomPrev) btnPhotoZoomPrev.addEventListener("click", () => stepPhotoZoom(-1));
  const btnPhotoZoomNext = document.getElementById("btnPhotoZoomNext");
  if (btnPhotoZoomNext) btnPhotoZoomNext.addEventListener("click", () => stepPhotoZoom(1));
  const btnPhotoZoomToggle = document.getElementById("btnPhotoZoomToggle");
  if (btnPhotoZoomToggle) btnPhotoZoomToggle.addEventListener("click", togglePhotoZoomScale);
  const photoZoomImg = document.getElementById("photoZoomImg");
  if (photoZoomImg) photoZoomImg.addEventListener("click", togglePhotoZoomScale);

  document.addEventListener("keydown", (e) => {
    const zoomModal = document.getElementById("modalFotoZoom");
    if (!zoomModal || zoomModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closePhotoZoom();
    if (e.key === "ArrowLeft") stepPhotoZoom(-1);
    if (e.key === "ArrowRight") stepPhotoZoom(1);
  });

  // Pesquisa
  const searchInput = document.getElementById("searchInput");
  const btnClearSearch = document.getElementById("btnClearSearch");

  searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value.trim();
    if (state.filters.search) {
      btnClearSearch.classList.remove("hidden");
    } else {
      btnClearSearch.classList.add("hidden");
    }
    renderCatalog();
  });

  btnClearSearch.addEventListener("click", () => {
    searchInput.value = "";
    state.filters.search = "";
    btnClearSearch.classList.add("hidden");
    renderCatalog();
  });

  // Filtros secundários
  document.getElementById("filterDisponibilidade").addEventListener("change", (e) => {
    state.filters.disponibilidade = e.target.value;
    renderCatalog();
  });

  document.getElementById("sortBy").addEventListener("change", (e) => {
    state.filters.sortBy = e.target.value;
    renderCatalog();
  });

  document.getElementById("btnResetFilters").addEventListener("click", () => {
    state.filters.search = "";
    state.filters.disponibilidade = "todos";
    searchInput.value = "";
    btnClearSearch.classList.add("hidden");
    document.getElementById("filterDisponibilidade").value = "todos";
    renderCatalog();
  });

  // Modal de Detalhes (removido na vitrine simplificada para lojistas; mantido com guarda segura)
  const btnCloseDetalhes = document.getElementById("btnCloseModalDetalhes");
  if (btnCloseDetalhes) btnCloseDetalhes.addEventListener("click", closeMotoDetails);
  const modalDetalhesEl = document.getElementById("modalDetalhes");
  if (modalDetalhesEl) {
    modalDetalhesEl.addEventListener("click", (e) => {
      if (e.target.id === "modalDetalhes") closeMotoDetails();
    });
  }

  const modalBtnMinusQty = document.getElementById("modalBtnMinusQty");
  if (modalBtnMinusQty) {
    modalBtnMinusQty.addEventListener("click", () => {
      const input = document.getElementById("modalInputQty");
      let val = parseInt(input.value) || 1;
      if (val > 1) input.value = val - 1;
    });
  }

  const modalBtnPlusQty = document.getElementById("modalBtnPlusQty");
  if (modalBtnPlusQty) {
    modalBtnPlusQty.addEventListener("click", () => {
      const input = document.getElementById("modalInputQty");
      let val = parseInt(input.value) || 1;
      input.value = val + 1;
    });
  }

  const modalBtnAddToCart = document.getElementById("modalBtnAddToCart");
  if (modalBtnAddToCart) {
    modalBtnAddToCart.addEventListener("click", () => {
      if (!state.currentModalMoto) return;
      const qty = parseInt(document.getElementById("modalInputQty").value) || 1;
      if (addToCart(state.currentModalMoto, qty, state.currentModalColor)) closeMotoDetails();
    });
  }

  // Carrinho Drawer
  document.getElementById("btnOpenCart").addEventListener("click", openCart);
  document.getElementById("btnMobileOpenCart").addEventListener("click", openCart);
  document.getElementById("btnCloseCart").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);
  document.getElementById("btnContinueShopping").addEventListener("click", closeCart);
  const btnAddMoreVehicles = document.getElementById("btnAddMoreVehicles");
  if (btnAddMoreVehicles) btnAddMoreVehicles.addEventListener("click", closeCart);
  document.getElementById("btnClearCart").addEventListener("click", clearCart);
  document.getElementById("btnGoToCheckout").addEventListener("click", openCheckout);

  // Checkout
  document.getElementById("btnCloseCheckout").addEventListener("click", closeCheckout);
  document.getElementById("formCheckout").addEventListener("submit", handleOrderSubmit);
  document.getElementById("btnSaveOrderForReview").addEventListener("click", () => handleOrderSubmit(null, true));
  document.getElementById("lojaPagMomento").addEventListener("change", () => {
    updateCheckoutPricing();
    updateCheckoutPaymentInfo();
  });
  document.getElementById("lojaPagFaturamento").addEventListener("change", updateCheckoutPricing);

  // Modal Sucesso
  document.getElementById("btnSuccessClose").addEventListener("click", closeSuccessModal);
  document.getElementById("btnSuccessPrint").addEventListener("click", () => {
    window.print();
  });
  document.getElementById("formConsultaDocumentos").addEventListener("submit", handlePublicDocumentSearch);

  // Admin Auth & Painel
  document.getElementById("btnOpenAdminAuth").addEventListener("click", openAdminAuth);
  document.getElementById("btnFooterAdmin").addEventListener("click", openAdminAuth);
  document.getElementById("btnCloseAdminAuth").addEventListener("click", closeAdminAuth);
  document.getElementById("formAdminAuth").addEventListener("submit", handleAdminLogin);
  document.getElementById("btnCloseAdminPanel").addEventListener("click", closeAdminPanel);
  const btnCloseAdminMobile = document.getElementById("btnCloseAdminPanelMobile");
  if (btnCloseAdminMobile) btnCloseAdminMobile.addEventListener("click", closeAdminPanel);

  // Abas Admin
  document.getElementById("adminTabMotos").addEventListener("click", () => switchAdminTab("motos"));
  document.getElementById("adminTabValores").addEventListener("click", () => switchAdminTab("valores"));
  document.getElementById("adminTabUnidades").addEventListener("click", () => switchAdminTab("unidades"));
  document.getElementById("adminTabPedidos").addEventListener("click", () => switchAdminTab("pedidos"));
  document.getElementById("adminTabEntregas").addEventListener("click", () => switchAdminTab("entregas"));
  document.getElementById("adminTabEntregues").addEventListener("click", () => switchAdminTab("entregues"));
  document.getElementById("adminTabRelatorios").addEventListener("click", () => switchAdminTab("relatorios"));
  document.getElementById("adminTabConfig").addEventListener("click", () => switchAdminTab("config"));

  // Gestão Motos Admin
  document.getElementById("btnAdminAddMoto").addEventListener("click", () => openEditMotoModal());
  document.getElementById("btnCloseEditMoto").addEventListener("click", closeEditMotoModal);
  document.getElementById("btnCancelEditMoto").addEventListener("click", closeEditMotoModal);
  document.getElementById("formEditMoto").addEventListener("submit", handleSaveMoto);
  document.getElementById("btnAdminNovaUnidade").addEventListener("click", () => openUnidadeModal());
  document.getElementById("btnFecharUnidade").addEventListener("click", closeUnidadeModal);
  document.getElementById("btnCancelarUnidade").addEventListener("click", closeUnidadeModal);
  document.getElementById("formUnidadeMoto").addEventListener("submit", handleSaveUnidade);
  const addVehicleEntry = event => {
    if (document.querySelectorAll("#unidadeEntradasMotos .unit-entry").length >= 500) {
      showToast("Uma viagem pode ter no máximo 500 motos por cadastro.");
      return;
    }
    const entry = addUnitEntry();
    if (event.currentTarget.id === "btnAdicionarOutraMoto") {
      entry.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  document.getElementById("btnAdicionarMotoViagem").addEventListener("click", addVehicleEntry);
  document.getElementById("btnAdicionarOutraMoto").addEventListener("click", addVehicleEntry);
  document.getElementById("unidadeEntradasMotos").addEventListener("change", event => {
    const row = event.target.closest(".unit-entry");
    if (!row) return;
    if (event.target.matches('[data-unit-file="xml"]')) handleNfeXmlImport(event);
    if (event.target.matches('[data-unit-field="modelo"]')) {
      toggleUnitEntryModel(row);
      populateUnitEntryColors(row);
    }
    if (event.target.matches('[data-unit-field="cor"]')) toggleUnitEntryColor(row);
  });
  document.getElementById("unidadeEntradasMotos").addEventListener("click", event => {
    const scanButton = event.target.closest('[data-unit-action="scan-document"]');
    if (scanButton) {
      openDocumentScanner(scanButton.closest(".unit-entry"));
      return;
    }
    const removeButton = event.target.closest(".btnRemoverMoto");
    if (!removeButton) return;
    removeButton.closest(".unit-entry").remove();
    document.querySelectorAll("#unidadeEntradasMotos .unit-entry h4").forEach((heading, index) => {
      heading.textContent = `Moto ${index + 1}`;
    });
  });
  document.getElementById("btnFecharLeitorCodigo").addEventListener("click", closeDocumentScanner);
  document.getElementById("modalLeitorCodigo").addEventListener("click", event => {
    if (event.target.id === "modalLeitorCodigo") closeDocumentScanner();
  });
  document.getElementById("adminBuscaUnidade").addEventListener("input", renderAdminUnidades);
  document.getElementById("adminFiltroUnidadeStatus").addEventListener("change", renderAdminUnidades);
  document.getElementById("adminOrdenacaoUnidade").addEventListener("change", renderAdminUnidades);
  document.getElementById("adminUnidadesKpis").addEventListener("click", event => {
    const card = event.target.closest("[data-unit-kpi]");
    if (!card) return;
    const filter = document.getElementById("adminFiltroUnidadeStatus");
    const labels = {
      "Motos cadastradas": "todos",
      "Disponíveis para venda": "disponiveis",
      "Reservadas": "reservadas",
      "Compradas": "Comprada",
      "Recebidas": "Recebida",
      "Vendidas": "Vendida",
      "Entregues": "Entregue",
      "Documentos pendentes": "documentos_pendentes"
    };
    if (filter) filter.value = labels[card.dataset.unitKpi] || "todos";
    renderAdminUnidades();
  });
  document.getElementById("adminUnidadesLista").addEventListener("click", event => {
    const editButton = event.target.closest(".btnEditUnidade");
    const deleteButton = event.target.closest(".btnDeleteUnidade");
    const documentButton = event.target.closest(".btnUnitDocument");
    if (editButton) openUnidadeModal(editButton.dataset.unitId);
    if (deleteButton) deleteUnidade(deleteButton.dataset.unitId);
    if (documentButton) openAdminUnitDocument(documentButton.dataset.unitId, documentButton.dataset.documentKind);
  });
  document.getElementById("adminBuscaEntregues").addEventListener("input", renderAdminEntregues);
  document.getElementById("editMotoDisponibilidade").addEventListener("change", () => {
    const draftStatuses = Array.from(document.querySelectorAll("#editMotoColorAvailability [data-color-availability]"))
      .map(row => row.querySelector("select").value);
    renderMotoColorAvailability({}, draftStatuses);
  });
  document.addEventListener("input", event => {
    const input = event.target;
    if (!input || typeof input.hasAttribute !== "function") return;
    if (input.hasAttribute("data-preserve-case") || input.inputMode === "decimal") return;
    if (input.tagName !== "TEXTAREA" && !["text", "search", "email"].includes(input.type)) return;
    const uppercaseValue = input.value.toLocaleUpperCase("pt-BR");
    if (uppercaseValue === input.value) return;
    const supportsSelection = input.tagName === "TEXTAREA" || ["text", "search"].includes(input.type);
    const selectionStart = supportsSelection ? input.selectionStart : null;
    const selectionEnd = supportsSelection ? input.selectionEnd : null;
    input.value = uppercaseValue;
    if (typeof selectionStart === "number" && typeof selectionEnd === "number") {
      input.setSelectionRange(selectionStart, selectionEnd);
    }
  }, true);

  // Gestão Pedidos Admin
  document.getElementById("adminFilterStatusPedido").addEventListener("change", renderAdminPedidos);
  document.getElementById("adminFilterPagamentoPedido").addEventListener("change", renderAdminPedidos);
  document.getElementById("adminSearchPedido").addEventListener("input", renderAdminPedidos);
  document.getElementById("cardPedidosPendentes").addEventListener("click", () => {
    document.getElementById("adminFilterStatusPedido").value = "pendentes";
    document.getElementById("adminFilterPagamentoPedido").value = "todos";
    renderAdminPedidos();
  });
  document.getElementById("btnAdminNewOrder").addEventListener("click", () => openAdminOrderModal());
  document.getElementById("btnAdminNewDirectSale").addEventListener("click", async () => {
    if (!(await inventorySyncPromise)) {
      showToast("Não foi possível sincronizar o estoque. Atualize o painel e tente novamente.");
      return;
    }
    try {
      if (!(await refreshOrdersAndInventory())) {
        throw new Error("Não foi possível atualizar o estoque.");
      }
    } catch (error) {
      showToast(error.message || "Não foi possível atualizar o estoque.");
      return;
    }
    openAdminOrderModal(null, "venda_direta");
  });
  document.getElementById("btnCloseAdminOrder").addEventListener("click", closeAdminOrderModal);
  document.getElementById("btnCancelAdminOrder").addEventListener("click", closeAdminOrderModal);
  document.getElementById("btnAddOrderItemRow").addEventListener("click", addAdminOrderItemRow);
  document.getElementById("adminOrderTipoCliente").addEventListener("change", event => {
    changeAdminOrderCustomerType(event.target.value);
  });
  document.getElementById("formAdminOrder").addEventListener("submit", handleSaveAdminOrder);

  // Gestão Entregas Admin
  document.getElementById("adminSearchEntrega").addEventListener("input", renderAdminEntregas);
  document.getElementById("adminFilterStatusEntrega").addEventListener("change", renderAdminEntregas);
  document.getElementById("adminFilterPagamentoEntrega").addEventListener("change", renderAdminEntregas);
  document.getElementById("cardEntregasAguardando").addEventListener("click", () => {
    document.getElementById("adminFilterStatusEntrega").value = "pendentes";
    document.getElementById("adminFilterPagamentoEntrega").value = "todos";
    renderAdminEntregas();
  });
  document.getElementById("cardEntregasExtras").addEventListener("click", () => {
    document.getElementById("adminFilterStatusEntrega").value = "Comprou mais no dia";
    document.getElementById("adminFilterPagamentoEntrega").value = "todos";
    renderAdminEntregas();
  });
  document.getElementById("cardEntregasPagPendente").addEventListener("click", () => {
    document.getElementById("adminFilterStatusEntrega").value = "todos";
    document.getElementById("adminFilterPagamentoEntrega").value = "Pendente";
    renderAdminEntregas();
  });
  document.getElementById("cardEntregasConcluidas").addEventListener("click", () => {
    switchAdminTab("entregues");
  });
  document.getElementById("btnCloseAdminEntrega").addEventListener("click", closeAdminEntregaModal);
  document.getElementById("btnCancelAdminEntrega").addEventListener("click", closeAdminEntregaModal);
  document.getElementById("entregaStatusSelect").addEventListener("change", toggleEntregaExtrasSection);
  document.getElementById("btnAddEntregaExtraRow").addEventListener("click", addEntregaExtraRow);
  document.getElementById("formAdminEntrega").addEventListener("submit", handleSaveAdminEntrega);

  // Relatórios Admin
  document.getElementById("relatorioFiltroLoja").addEventListener("input", renderAdminRelatorios);
  document.getElementById("relatorioDataInicio").addEventListener("change", renderAdminRelatorios);
  document.getElementById("relatorioDataFim").addEventListener("change", renderAdminRelatorios);
  document.getElementById("relatorioFiltroStatus").addEventListener("change", renderAdminRelatorios);
  document.getElementById("btnExportReportCSV").addEventListener("click", exportReportCSV);
  document.getElementById("btnPrintReport").addEventListener("click", printAdminReport);
  document.getElementById("btnPrintPriceList").addEventListener("click", printAdminValues);
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-report");
  });

  // Config & Backup Admin
  document.getElementById("formAdminConfig").addEventListener("submit", handleSaveConfig);
  document.getElementById("btnExportJSON").addEventListener("click", exportJSONBackup);
  document.getElementById("inputImportJSON").addEventListener("change", importJSONBackup);
  document.getElementById("btnResetDefaultCatalog").addEventListener("click", resetDefaultCatalog);

  // Alternar modo de visualização detalhada de preço
  const btnTogglePrecoModo = document.getElementById("btnTogglePrecoModo");
  if (btnTogglePrecoModo) {
    btnTogglePrecoModo.addEventListener("click", () => {
      state.priceModeDetailed = !state.priceModeDetailed;
      document.getElementById("txtModoPreco").textContent = state.priceModeDetailed ? "Preços: Detalhado" : "Preços: Atacado";
      renderCatalog();
    });
  }

  // Criação dos ícones Lucide
  lucide.createIcons();
});
