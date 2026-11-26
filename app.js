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
  getConfig() {
    const data = localStorage.getItem("b2b_catalogo_config");
    let parsed = {};
    if (data) {
      try { parsed = JSON.parse(data); } catch (e) { parsed = {}; }
    }
    return {
      whatsappNumber: parsed.whatsappNumber || "5598988888888",
      catalogTitle: parsed.catalogTitle || "REI DAS MOTOS 0KM",
      adminPin: parsed.adminPin || "admin123",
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
  priceModeDetailed: true, // exibe tanto preço para faturar quanto faturado
  isAdminLoggedIn: false,
  editingMotoPhotoList: [] // armazena as até 6 fotos durante o modal de edição
};

// Formatação Monetária BRL
const formatMoney = (val) => {
  return Number(val || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};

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
    case "Sob Encomenda":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
        <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Sob Encomenda
      </span>`;
    case "Esgotado":
      return `<span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
        <span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span> Esgotado
      </span>`;
    default:
      return `<span class="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">${status}</span>`;
  }
};

// ============================================================================
// RENDERIZAÇÃO DA VITRINE DE MOTOS (CARDS EM GRADE)
// ============================================================================
function renderCatalog() {
  const container = document.getElementById("motosGrid");
  const emptyState = document.getElementById("emptyCatalogState");
  const countText = document.getElementById("filteredCountText");

  // Filtragem
  let list = state.motos.filter(moto => {
    // Disponibilidade
    if (state.filters.disponibilidade !== "todos") {
      const slug = moto.disponibilidade.toLowerCase().replace(/\s+/g, '_');
      if (slug !== state.filters.disponibilidade) return false;
    }
    // Busca por termo
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      const matchName = moto.nome.toLowerCase().includes(q);
      const matchBrand = moto.marca.toLowerCase().includes(q);
      const matchCc = moto.cilindrada.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchCc) return false;
    }
    return true;
  });

  // Ordenação
  list.sort((a, b) => {
    if (state.filters.sortBy === "destaques") {
      if (a.destaque && !b.destaque) return -1;
      if (!a.destaque && b.destaque) return 1;
      return 0;
    }
    if (state.filters.sortBy === "menor_preco") {
      return a.precoFaturado - b.precoFaturado;
    }
    if (state.filters.sortBy === "maior_preco") {
      return b.precoFaturado - a.precoFaturado;
    }
    if (state.filters.sortBy === "cilindrada") {
      const ccA = parseFloat(a.cilindrada) || 0;
      const ccB = parseFloat(b.cilindrada) || 0;
      return ccB - ccA;
    }
    if (state.filters.sortBy === "nome") {
      return a.nome.localeCompare(b.nome);
    }
    return 0;
  });

  // Atualizar contadores
  countText.textContent = `${list.length} modelo${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}`;

  if (list.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  // Renderizar Cards
  container.innerHTML = list.map(moto => {
    const mainPhoto = (moto.photos && moto.photos.length > 0) ? moto.photos[0] : "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80";
    const totalPhotos = moto.photos ? moto.photos.length : 1;

    // Duas partes de preço: Preço para faturar e Preço faturado
    const priceDisplayHtml = `
      <div class="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-1">
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span>Preço para Faturar:</span>
          <span class="font-mono font-semibold text-slate-700">${formatMoney(moto.precoParaFaturar)}</span>
        </div>
        <div class="flex items-baseline justify-between">
          <span class="text-xs font-bold text-red-600 uppercase tracking-tight">Preço Faturado:</span>
          <span class="text-lg font-display font-extrabold text-slate-900">${formatMoney(moto.precoFaturado)}</span>
        </div>
      </div>
    `;

    return `
      <div class="moto-card bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col group relative">
        
        <!-- TAG DE DESTAQUE / PROMO -->
        ${moto.destaque ? `
          <div class="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm uppercase tracking-wider">
            Destaque
          </div>
        ` : ''}

        <!-- CONTADOR DE FOTOS -->
        <div class="absolute top-3 right-3 z-10 bg-slate-900/70 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded flex items-center gap-1">
          <i data-lucide="camera" class="w-3 h-3"></i>
          <span>${totalPhotos} fotos</span>
        </div>

        <!-- FOTO PRINCIPAL COM EFEITO ZOOM -->
        <div class="relative bg-slate-50 aspect-[4/3] overflow-hidden flex items-center justify-center p-4 cursor-pointer" onclick="openMotoDetails('${moto.id}')">
          <img 
            src="${mainPhoto}" 
            alt="${moto.nome}" 
            class="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80'"
          >
        </div>

        <!-- CONTEÚDO DO CARD -->
        <div class="p-4 flex flex-col flex-1 justify-between">
          <div>
            <!-- Marca -->
            <div class="flex items-center justify-between gap-2 mb-1">
              <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${moto.marca}</span>
            </div>

            <!-- Nome do Modelo -->
            <h3 class="text-base font-bold text-slate-950 group-hover:text-red-600 transition-colors line-clamp-1 cursor-pointer" onclick="openMotoDetails('${moto.id}')">
              ${moto.nome}
            </h3>

            <!-- Detalhes Rápidos: Ano, Cilindrada -->
            <div class="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span>${moto.ano}</span>
              <span>•</span>
              <span class="font-semibold text-slate-700">${moto.cilindrada}</span>
            </div>

            <!-- Status de Disponibilidade -->
            <div class="mt-2.5">
              ${getAvailabilityBadge(moto.disponibilidade)}
            </div>

            <!-- Bloco de Preços -->
            ${priceDisplayHtml}
          </div>

          <!-- BOTÕES DE AÇÃO -->
          <div class="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100">
            <button onclick="openMotoDetails('${moto.id}')" class="w-full py-2 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>Ver Detalhes</span>
            </button>
            <button onclick="quickAddToCart('${moto.id}')" class="w-full py-2 px-2.5 bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center gap-1.5">
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              <span>Adicionar</span>
            </button>
          </div>

        </div>

      </div>
    `;
  }).join("");

  // Re-inicializa os ícones Lucide
  lucide.createIcons();
}

// ============================================================================
// MODAL DE DETALHES DA MOTOCICLETA (ATÉ 6 FOTOS, CORES E ESPECIFICAÇÕES)
// ============================================================================
function openMotoDetails(motoId) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;

  state.currentModalMoto = moto;
  state.currentModalPhotoIndex = 0;
  state.currentModalColor = (moto.cores && moto.cores.length > 0) ? moto.cores[0] : "Padrão";

  // Preenche dados básicos
  document.getElementById("modalMarcaBadge").textContent = moto.marca;
  document.getElementById("modalDisponibilidadeBadge").innerHTML = getAvailabilityBadge(moto.disponibilidade);
  
  document.getElementById("modalNomeModelo").textContent = moto.nome;
  document.getElementById("modalAnoVersao").textContent = `Ano/Modelo ${moto.ano} • Cilindrada: ${moto.cilindrada} • 0 KM com NF`;

  // Preços em duas partes
  document.getElementById("modalPrecoParaFaturar").textContent = formatMoney(moto.precoParaFaturar);
  document.getElementById("modalPrecoFaturado").textContent = formatMoney(moto.precoFaturado);
  
  const margem = moto.precoFaturado - moto.precoParaFaturar;
  document.getElementById("modalMargemValor").textContent = `+ ${formatMoney(margem)}`;

  // Tag de Destaque
  const promoTag = document.getElementById("modalPromoTag");
  if (moto.destaque) {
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

// Renderiza botões de cores disponíveis
function renderModalColors() {
  const moto = state.currentModalMoto;
  const container = document.getElementById("modalColorsContainer");
  
  if (!moto.cores || moto.cores.length === 0) {
    container.innerHTML = `<span class="text-xs text-slate-500">Cor única de fábrica</span>`;
    return;
  }

  container.innerHTML = moto.cores.map((cor, idx) => `
    <button 
      onclick="selectModalColor('${cor}')" 
      class="color-badge-btn text-xs px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 ${idx === 0 ? 'selected' : ''}"
      data-color="${cor}"
    >
      ${cor}
    </button>
  `).join("");
}

function selectModalColor(cor) {
  state.currentModalColor = cor;
  document.querySelectorAll(".color-badge-btn").forEach(btn => {
    if (btn.getAttribute("data-color") === cor) {
      btn.classList.add("selected");
    } else {
      btn.classList.remove("selected");
    }
  });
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
  
  if (badge) badge.textContent = totalUnits;
  if (drawerCount) drawerCount.textContent = totalUnits;
}

function openCart() {
  renderCartItems();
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

function addToCart(moto, quantidade = 1, cor = "") {
  if (!moto) return;
  const chosenColor = cor || (moto.cores && moto.cores.length > 0 ? moto.cores[0] : "Padrão");

  const existingIndex = state.cart.findIndex(item => item.id === moto.id && item.cor === chosenColor);

  if (existingIndex > -1) {
    state.cart[existingIndex].quantidade += quantidade;
  } else {
    state.cart.push({
      id: moto.id,
      nome: moto.nome,
      marca: moto.marca,
      ano: moto.ano,
      precoUnitario: moto.precoFaturado,
      precoParaFaturar: moto.precoParaFaturar,
      quantidade: quantidade,
      cor: chosenColor,
      foto: (moto.photos && moto.photos.length > 0) ? moto.photos[0] : ""
    });
  }

  Storage.saveCart(state.cart);
  updateCartBadge();
  showToast(`${quantidade}x ${moto.nome} adicionada(s) ao seu pedido!`);
}

function quickAddToCart(motoId) {
  const moto = state.motos.find(m => m.id === motoId);
  if (moto) {
    addToCart(moto, 1);
  }
}

function changeCartQty(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantidade += delta;

  if (state.cart[index].quantidade <= 0) {
    state.cart.splice(index, 1);
  }

  Storage.saveCart(state.cart);
  renderCartItems();
  updateCartBadge();
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  Storage.saveCart(state.cart);
  renderCartItems();
  updateCartBadge();
  showToast("Item removido do pedido.");
}

function clearCart() {
  if (state.cart.length === 0) return;
  if (confirm("Deseja realmente esvaziar todos os itens do seu pedido?")) {
    state.cart = [];
    Storage.saveCart(state.cart);
    renderCartItems();
    updateCartBadge();
    showToast("Pedido esvaziado.");
  }
}

function renderCartItems() {
  const container = document.getElementById("cartItemsContainer");
  const emptyState = document.getElementById("cartEmptyState");
  const footer = document.getElementById("cartFooter");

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

  let totalGeral = 0;
  let totalMotos = 0;

  container.innerHTML = state.cart.map((item, index) => {
    const subtotal = item.precoUnitario * item.quantidade;
    totalGeral += subtotal;
    totalMotos += item.quantidade;

    return `
      <div class="p-3.5 bg-slate-50 border border-slate-200/80 rounded-2xl flex gap-3 items-center">
        <!-- Foto miniatura -->
        <div class="w-16 h-16 bg-white rounded-xl border border-slate-200 p-1 flex items-center justify-center shrink-0 overflow-hidden">
          <img src="${item.foto}" alt="${item.nome}" class="w-full h-full object-contain">
        </div>

        <!-- Dados do modelo -->
        <div class="flex-1 min-w-0">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-slate-900 truncate">${item.nome}</h4>
            <button onclick="removeFromCart(${index})" class="text-slate-400 hover:text-red-600 transition p-1">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1.5">
            <span>Cor: <strong>${item.cor}</strong></span>
            <span>•</span>
            <span>Ano: ${item.ano}</span>
          </div>

          <div class="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
            <!-- Stepper de Quantidade -->
            <div class="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
              <button onclick="changeCartQty(${index}, -1)" class="px-2 py-1 text-slate-600 hover:bg-slate-100">
                <i data-lucide="minus" class="w-3 h-3"></i>
              </button>
              <span class="w-8 text-center text-xs font-bold text-slate-800">${item.quantidade}</span>
              <button onclick="changeCartQty(${index}, 1)" class="px-2 py-1 text-slate-600 hover:bg-slate-100">
                <i data-lucide="plus" class="w-3 h-3"></i>
              </button>
            </div>

            <!-- Subtotal -->
            <div class="text-right">
              <span class="text-[10px] text-slate-400 block">Unit: ${formatMoney(item.precoUnitario)}</span>
              <span class="text-xs font-bold text-red-600 font-display">${formatMoney(subtotal)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cartTotalUnits").textContent = `${totalMotos} unidade${totalMotos !== 1 ? 's' : ''}`;
  document.getElementById("cartTotalPrice").textContent = formatMoney(totalGeral);

  lucide.createIcons();
}

// ============================================================================
// CHECKOUT E FINALIZAÇÃO DO PEDIDO (IDENTIFICAÇÃO DO LOJISTA)
// ============================================================================
function openCheckout() {
  if (state.cart.length === 0) {
    showToast("Adicione ao menos uma moto ao pedido primeiro.");
    return;
  }
  closeCart();

  const totalUnits = state.cart.reduce((s, i) => s + i.quantidade, 0);
  const totalValor = state.cart.reduce((s, i) => s + (i.precoUnitario * i.quantidade), 0);

  document.getElementById("checkoutSummaryUnits").textContent = `${totalUnits} motocicletas 0 KM`;
  document.getElementById("checkoutSummaryTotal").textContent = formatMoney(totalValor);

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

// Submissão do Pedido Comercial
function handleOrderSubmit(e) {
  e.preventDefault();

  const lojaNome = document.getElementById("lojaNome").value.trim();
  const lojaResponsavel = document.getElementById("lojaResponsavel").value.trim();
  const lojaCNPJ = document.getElementById("lojaCNPJ").value.trim();
  const lojaTelefone = document.getElementById("lojaTelefone").value.trim();
  const lojaCidade = document.getElementById("lojaCidade").value.trim();
  const lojaUF = document.getElementById("lojaUF").value.trim().toUpperCase();
  const lojaObservacoes = document.getElementById("lojaObservacoes").value.trim();

  if (!lojaNome || !lojaResponsavel || !lojaCNPJ || !lojaTelefone || !lojaCidade || !lojaUF) {
    alert("Por favor, preencha todos os campos obrigatórios (*).");
    return;
  }

  // Gera número do pedido
  const orderId = "PED-" + Math.floor(10000 + Math.random() * 90000);
  const totalUnits = state.cart.reduce((s, i) => s + i.quantidade, 0);
  const totalValor = state.cart.reduce((s, i) => s + (i.precoUnitario * i.quantidade), 0);

  const newOrder = {
    id: orderId,
    data: new Date().toISOString(),
    status: "Recebido",
    lojista: {
      nome: lojaNome,
      responsavel: lojaResponsavel,
      cnpj: lojaCNPJ,
      telefone: lojaTelefone,
      cidade: lojaCidade,
      uf: lojaUF,
      observacoes: lojaObservacoes
    },
    itens: JSON.parse(JSON.stringify(state.cart)),
    totalUnits: totalUnits,
    totalValor: totalValor
  };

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
  openSuccessModal(newOrder);
}

// Modal de Confirmação com WhatsApp formatado e Botão de Impressão
function openSuccessModal(order) {
  document.getElementById("successOrderId").textContent = `#${order.id}`;
  document.getElementById("successLojaNome").textContent = `${order.lojista.nome} (${order.lojista.responsavel})`;
  document.getElementById("successQtdMotos").textContent = `${order.totalUnits} motocicletas`;
  document.getElementById("successTotal").textContent = formatMoney(order.totalValor);

  // Formata a Mensagem do WhatsApp
  let msg = `🏍️ *SOLICITAÇÃO DE PEDIDO B2B - 0 KM*\n`;
  msg += `📋 *Pedido:* #${order.id}\n`;
  msg += `📅 *Data:* ${new Date().toLocaleDateString('pt-BR')}\n\n`;
  msg += `🏢 *DADOS DO LOJISTA:*\n`;
  msg += `• *Loja:* ${order.lojista.nome}\n`;
  msg += `• *Responsável:* ${order.lojista.responsavel}\n`;
  msg += `• *CNPJ:* ${order.lojista.cnpj}\n`;
  msg += `• *Contato:* ${order.lojista.telefone}\n`;
  msg += `• *Local:* ${order.lojista.cidade} - ${order.lojista.uf}\n\n`;
  
  msg += `📦 *MOTOCICLETAS SOLICITADAS:*\n`;
  order.itens.forEach((it, idx) => {
    msg += `${idx + 1}. *${it.nome}* (${it.cor || 'Padrão'})\n`;
    msg += `   Qtd: ${it.quantidade} un. x ${formatMoney(it.precoUnitario)} = *${formatMoney(it.quantidade * it.precoUnitario)}*\n`;
  });

  msg += `\n💰 *VALOR TOTAL ESTIMADO:* ${formatMoney(order.totalValor)} (${order.totalUnits} motos)\n`;
  if (order.lojista.observacoes) {
    msg += `📝 *Observações:* ${order.lojista.observacoes}\n`;
  }
  msg += `\n_Aguardamos a confirmação de faturamento e chassi disponível._`;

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

function handleAdminLogin(e) {
  e.preventDefault();
  const inputPin = document.getElementById("adminPasswordInput").value.trim();
  const validPin = state.config.adminPin || "admin123";

  if (inputPin === validPin) {
    state.isAdminLoggedIn = true;
    closeAdminAuth();
    openAdminPanel();
    showToast("Acesso administrativo liberado!");
  } else {
    alert("Senha incorreta. A senha padrão inicial é admin123");
  }
}

function openAdminPanel() {
  const drawer = document.getElementById("adminPanelDrawer");
  drawer.classList.remove("hidden");
  drawer.classList.add("flex");
  document.body.classList.add("overflow-hidden");

  // Renderiza tabela de motos e lista de pedidos
  renderAdminMotosTable();
  renderAdminPedidos();
  loadAdminConfig();
  switchAdminTab("motos");
  lucide.createIcons();
}

function closeAdminPanel() {
  const drawer = document.getElementById("adminPanelDrawer");
  drawer.classList.add("hidden");
  drawer.classList.remove("flex");
  document.body.classList.remove("overflow-hidden");
  renderCatalog(); // Atualiza a vitrine se houve alterações
}

function switchAdminTab(tab) {
  const secMotos = document.getElementById("adminSectionMotos");
  const secPedidos = document.getElementById("adminSectionPedidos");
  const secConfig = document.getElementById("adminSectionConfig");

  const btnMotos = document.getElementById("adminTabMotos");
  const btnPedidos = document.getElementById("adminTabPedidos");
  const btnConfig = document.getElementById("adminTabConfig");

  [secMotos, secPedidos, secConfig].forEach(s => s.classList.add("hidden"));
  [btnMotos, btnPedidos, btnConfig].forEach(b => b.classList.remove("active"));

  if (tab === "motos") {
    secMotos.classList.remove("hidden");
    btnMotos.classList.add("active");
  } else if (tab === "pedidos") {
    secPedidos.classList.remove("hidden");
    btnPedidos.classList.add("active");
    renderAdminPedidos();
  } else if (tab === "config") {
    secConfig.classList.remove("hidden");
    btnConfig.classList.add("active");
  }
  lucide.createIcons();
}

// Renderiza tabela de motos no painel admin
function renderAdminMotosTable() {
  const tbody = document.getElementById("adminMotosTableBody");
  document.getElementById("adminTotalMotosBadge").textContent = state.motos.length;

  tbody.innerHTML = state.motos.map(moto => {
    const mainImg = (moto.photos && moto.photos.length > 0) ? moto.photos[0] : "";
    const totalPhotos = moto.photos ? moto.photos.length : 0;
    const margem = moto.precoFaturado - moto.precoParaFaturar;

    return `
      <tr class="hover:bg-slate-50 transition-colors">
        <!-- Moto / Fotos -->
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-xl bg-slate-100 p-1 border border-slate-200 shrink-0 overflow-hidden flex items-center justify-center">
              <img src="${mainImg}" alt="${moto.nome}" class="w-full h-full object-contain">
            </div>
            <div>
              <span class="font-bold text-slate-900 block">${moto.nome}</span>
              <span class="text-[11px] text-slate-500">${moto.marca} • ${totalPhotos} fotos cadastradas</span>
            </div>
          </div>
        </td>

        <!-- Ano & Cilindrada -->
        <td class="py-3 px-4">
          <span class="font-bold text-slate-800">${moto.ano}</span>
          <span class="block text-[11px] text-slate-500 mt-0.5">${moto.cilindrada}</span>
        </td>

        <!-- Preço para Faturar -->
        <td class="py-3 px-4">
          <span class="font-mono font-semibold text-slate-800">${formatMoney(moto.precoParaFaturar)}</span>
          <span class="block text-[10px] text-slate-400">Custo base fábrica</span>
        </td>

        <!-- Preço Faturado -->
        <td class="py-3 px-4">
          <span class="font-mono font-bold text-red-600">${formatMoney(moto.precoFaturado)}</span>
          <span class="block text-[10px] text-emerald-600 font-medium">Margem: +${formatMoney(margem)}</span>
        </td>

        <!-- Status & Destaque -->
        <td class="py-3 px-4">
          <div class="space-y-1">
            ${getAvailabilityBadge(moto.disponibilidade)}
            ${moto.destaque ? '<span class="inline-block text-[10px] bg-red-100 text-red-700 px-1.5 py-0.2 rounded font-bold uppercase">Promo</span>' : ''}
          </div>
        </td>

        <!-- Ações -->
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

  lucide.createIcons();
}

// Excluir motocicleta
function deleteMoto(motoId) {
  const moto = state.motos.find(m => m.id === motoId);
  if (!moto) return;

  if (confirm(`Tem certeza que deseja excluir o modelo "${moto.nome}" do catálogo?`)) {
    state.motos = state.motos.filter(m => m.id !== motoId);
    Storage.saveMotos(state.motos);
    if (typeof SupabaseDB !== "undefined") SupabaseDB.deleteMoto(motoId);
    renderAdminMotosTable();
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

  if (motoId) {
    const moto = state.motos.find(m => m.id === motoId);
    if (!moto) return;

    document.getElementById("modalEditMotoTitle").textContent = "Editar Motocicleta 0 KM";
    document.getElementById("editMotoId").value = moto.id;
    document.getElementById("editMotoNome").value = moto.nome;
    document.getElementById("editMotoMarca").value = moto.marca;
    document.getElementById("editMotoAno").value = moto.ano;
    document.getElementById("editMotoCilindrada").value = moto.cilindrada;
    document.getElementById("editMotoDisponibilidade").value = moto.disponibilidade;
    document.getElementById("editMotoPrecoParaFaturar").value = moto.precoParaFaturar;
    document.getElementById("editMotoPrecoFaturado").value = moto.precoFaturado;
    document.getElementById("editMotoDestaque").checked = !!moto.destaque;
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
    document.getElementById("editMotoDestaque").checked = false;
    state.editingMotoPhotoList = [];
  }

  // Preenche a grade de 6 slots de fotos
  renderPhotoInputs();

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  lucide.createIcons();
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

function handlePhotoUpload(index, event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    state.editingMotoPhotoList[index] = e.target.result;
    renderPhotoInputs();
    showToast(`Foto ${index + 1} carregada!`);
  };
  reader.readAsDataURL(file);
}

// Salva a motocicleta (cria ou atualiza)
function handleSaveMoto(e) {
  e.preventDefault();

  const id = document.getElementById("editMotoId").value;
  const nome = document.getElementById("editMotoNome").value.trim();
  const marca = document.getElementById("editMotoMarca").value.trim();
  const ano = document.getElementById("editMotoAno").value.trim();
  const cilindrada = document.getElementById("editMotoCilindrada").value.trim();
  const disponibilidade = document.getElementById("editMotoDisponibilidade").value;
  const precoParaFaturar = parseFloat(document.getElementById("editMotoPrecoParaFaturar").value) || 0;
  const precoFaturado = parseFloat(document.getElementById("editMotoPrecoFaturado").value) || 0;
  const destaque = document.getElementById("editMotoDestaque").checked;
  const coresRaw = document.getElementById("editMotoCores").value;

  const cores = coresRaw ? coresRaw.split(",").map(c => c.trim()).filter(Boolean) : ["Padrão"];

  // Filtra fotos preenchidas
  const finalPhotos = state.editingMotoPhotoList.filter(p => p && p.trim().length > 0);
  if (finalPhotos.length === 0) {
    finalPhotos.push("https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80");
  }

  const specs = {
    motor: document.getElementById("editSpecMotor").value.trim(),
    potencia: document.getElementById("editSpecPotencia").value.trim(),
    transmissao: document.getElementById("editSpecTransmissao").value.trim(),
    partida: document.getElementById("editSpecPartida").value.trim(),
    tanque: document.getElementById("editSpecTanque").value.trim(),
    freios: document.getElementById("editSpecFreios").value.trim()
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
        cores,
        specs,
        photos: finalPhotos
      };
      state.motos[index] = savedMoto;
      showToast("Motocicleta atualizada com sucesso!");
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
      cores,
      specs,
      photos: finalPhotos
    };
    state.motos.unshift(savedMoto);
    showToast("Nova motocicleta cadastrada com sucesso!");
  }

  Storage.saveMotos(state.motos);
  if (typeof SupabaseDB !== "undefined" && savedMoto) {
    SupabaseDB.saveMoto(savedMoto);
  }
  closeEditMotoModal();
  renderAdminMotosTable();
  renderCatalog();
}

// ============================================================================
// GESTÃO DE PEDIDOS NO PAINEL ADMINISTRATIVO
// ============================================================================
function renderAdminPedidos() {
  const container = document.getElementById("adminPedidosContainer");
  const filterStatus = document.getElementById("adminFilterStatusPedido").value;
  document.getElementById("adminTotalPedidosBadge").textContent = state.orders.length;

  let list = state.orders;
  if (filterStatus !== "todos") {
    list = list.filter(o => o.status === filterStatus);
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="bg-white p-12 text-center rounded-2xl border border-slate-200">
        <i data-lucide="clipboard-x" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
        <h4 class="text-sm font-bold text-slate-700">Nenhum pedido encontrado</h4>
        <p class="text-xs text-slate-400 mt-1">Os pedidos enviados pelos revendedores aparecerão aqui.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = list.map(order => {
    const dataFormatada = new Date(order.data).toLocaleString("pt-BR");
    
    // Status badges
    let statusClass = "bg-slate-100 text-slate-700";
    if (order.status === "Recebido") statusClass = "bg-blue-100 text-blue-800 border-blue-200";
    if (order.status === "Em análise") statusClass = "bg-amber-100 text-amber-800 border-amber-200";
    if (order.status === "Aprovado") statusClass = "bg-emerald-100 text-emerald-800 border-emerald-200";
    if (order.status === "Faturado") statusClass = "bg-purple-100 text-purple-800 border-purple-200";
    if (order.status === "Enviado") statusClass = "bg-teal-100 text-teal-800 border-teal-200";
    if (order.status === "Cancelado") statusClass = "bg-red-100 text-red-800 border-red-200";

    const cleanLojistaPhone = (order.lojista.telefone || "").replace(/\D/g, "");

    return `
      <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <!-- Topo do Card do Pedido -->
        <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-3">
            <span class="font-mono font-black text-slate-900 text-base">#${order.id}</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full font-bold border ${statusClass}">${order.status}</span>
          </div>
          <div class="text-xs text-slate-400">
            Recebido em: <strong>${dataFormatada}</strong>
          </div>
        </div>

        <!-- Dados do Lojista -->
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Loja / Revenda:</span>
            <span class="font-bold text-slate-800">${order.lojista.nome}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Responsável & CNPJ:</span>
            <span class="font-medium text-slate-700">${order.lojista.responsavel}</span>
            <span class="block text-slate-500 font-mono text-[11px]">${order.lojista.cnpj}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Contato:</span>
            <span class="font-medium text-slate-700">${order.lojista.telefone}</span>
            <a href="https://wa.me/55${cleanLojistaPhone}" target="_blank" class="inline-flex items-center gap-1 text-[11px] text-emerald-600 hover:underline font-bold mt-0.5">
              <i data-lucide="message-circle" class="w-3 h-3"></i> Conversar no WhatsApp
            </a>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Localidade:</span>
            <span class="font-medium text-slate-700">${order.lojista.cidade} - ${order.lojista.uf}</span>
          </div>
        </div>

        <!-- Lista de Motocicletas do Pedido -->
        <div class="space-y-2">
          <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Motos Solicitadas (${order.totalUnits} un.):</span>
          <div class="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
            ${order.itens.map(it => `
              <div class="p-2.5 bg-white flex items-center justify-between text-xs">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-slate-900">${it.quantidade}x</span>
                  <span class="font-medium text-slate-800">${it.nome}</span>
                  <span class="text-slate-400">(${it.cor || 'Padrão'})</span>
                </div>
                <div class="text-right">
                  <span class="text-slate-500 font-mono">${formatMoney(it.precoUnitario)} un.</span>
                  <span class="font-bold text-red-600 font-mono ml-2">= ${formatMoney(it.quantidade * it.precoUnitario)}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        ${order.lojista.observacoes ? `
          <div class="text-xs bg-amber-50/60 border border-amber-200/60 p-2.5 rounded-xl text-amber-900">
            <strong>Observações do Lojista:</strong> ${order.lojista.observacoes}
          </div>
        ` : ''}

        <!-- Rodapé do Pedido: Total e Atualização de Status -->
        <div class="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-600">Alterar Status:</span>
            <select onchange="updateOrderStatus('${order.id}', this.value)" class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-800 font-semibold focus:outline-none focus:border-red-500">
              <option value="Recebido" ${order.status === 'Recebido' ? 'selected' : ''}>Recebido</option>
              <option value="Em análise" ${order.status === 'Em análise' ? 'selected' : ''}>Em análise</option>
              <option value="Aprovado" ${order.status === 'Aprovado' ? 'selected' : ''}>Aprovado</option>
              <option value="Separando pedido" ${order.status === 'Separando pedido' ? 'selected' : ''}>Separando pedido</option>
              <option value="Faturado" ${order.status === 'Faturado' ? 'selected' : ''}>Faturado</option>
              <option value="Enviado" ${order.status === 'Enviado' ? 'selected' : ''}>Enviado</option>
              <option value="Cancelado" ${order.status === 'Cancelado' ? 'selected' : ''}>Cancelado</option>
            </select>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-xs text-slate-500">Valor Total do Pedido:</span>
            <span class="text-base font-display font-black text-red-600">${formatMoney(order.totalValor)}</span>
          </div>
        </div>
      </div>
    `;
  }).join("");

  lucide.createIcons();
}

function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  order.status = newStatus;
  Storage.saveOrders(state.orders);
  if (typeof SupabaseDB !== "undefined") {
    SupabaseDB.updateOrderStatus(orderId, newStatus);
  }
  showToast(`Pedido #${orderId} atualizado para "${newStatus}"`);
  renderAdminPedidos();
}

// ============================================================================
// CONFIGURAÇÕES, BACKUP & RESTAURAÇÃO
// ============================================================================
function loadAdminConfig() {
  document.getElementById("configWhatsAppInput").value = state.config.whatsappNumber || "5598988888888";
  document.getElementById("configCatalogTitleInput").value = state.config.catalogTitle || "REI DAS MOTOS 0KM";
  document.getElementById("configNewPasswordInput").value = "";
  
  const supaUrlEl = document.getElementById("configSupabaseUrlInput");
  const supaKeyEl = document.getElementById("configSupabaseKeyInput");
  if (supaUrlEl) supaUrlEl.value = state.config.supabaseUrl || "";
  if (supaKeyEl) supaKeyEl.value = state.config.supabaseKey || "";
  if (typeof SupabaseDB !== "undefined") SupabaseDB.init();
}

function handleSaveConfig(e) {
  e.preventDefault();
  const phone = document.getElementById("configWhatsAppInput").value.trim().replace(/\D/g, "");
  const title = document.getElementById("configCatalogTitleInput").value.trim();
  const newPass = document.getElementById("configNewPasswordInput").value.trim();

  const supaUrlEl = document.getElementById("configSupabaseUrlInput");
  const supaKeyEl = document.getElementById("configSupabaseKeyInput");
  const supaUrl = supaUrlEl ? supaUrlEl.value.trim() : "";
  const supaKey = supaKeyEl ? supaKeyEl.value.trim() : "";

  state.config.whatsappNumber = phone || "5598988888888";
  if (title) state.config.catalogTitle = title;
  if (newPass) state.config.adminPin = newPass;
  state.config.supabaseUrl = supaUrl;
  state.config.supabaseKey = supaKey;

  Storage.saveConfig(state.config);
  if (typeof SupabaseDB !== "undefined") {
    SupabaseDB.init();
  }
  showToast("Configurações salvas com sucesso!");
}

function exportJSONBackup() {
  const backup = {
    motos: state.motos,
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
      if (data.config) {
        state.config = data.config;
        Storage.saveConfig(state.config);
      }
      renderAdminMotosTable();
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
      let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})/);
      e.target.value = !x[2] ? x[1] : x[1] + '.' + x[2] + (x[3] ? '.' + x[3] : '') + (x[4] ? '/' + x[4] : '') + (x[5] ? '-' + x[5] : '');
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

  // Inicializar vitrine e contadores
  renderCatalog();
  updateCartBadge();
  setupInputMasks();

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

  // Modal de Detalhes
  document.getElementById("btnCloseModalDetalhes").addEventListener("click", closeMotoDetails);
  document.getElementById("modalDetalhes").addEventListener("click", (e) => {
    if (e.target.id === "modalDetalhes") closeMotoDetails();
  });

  document.getElementById("modalBtnMinusQty").addEventListener("click", () => {
    const input = document.getElementById("modalInputQty");
    let val = parseInt(input.value) || 1;
    if (val > 1) input.value = val - 1;
  });

  document.getElementById("modalBtnPlusQty").addEventListener("click", () => {
    const input = document.getElementById("modalInputQty");
    let val = parseInt(input.value) || 1;
    input.value = val + 1;
  });

  document.getElementById("modalBtnAddToCart").addEventListener("click", () => {
    if (!state.currentModalMoto) return;
    const qty = parseInt(document.getElementById("modalInputQty").value) || 1;
    addToCart(state.currentModalMoto, qty, state.currentModalColor);
    closeMotoDetails();
  });

  // Carrinho Drawer
  document.getElementById("btnOpenCart").addEventListener("click", openCart);
  document.getElementById("btnCloseCart").addEventListener("click", closeCart);
  document.getElementById("cartBackdrop").addEventListener("click", closeCart);
  document.getElementById("btnContinueShopping").addEventListener("click", closeCart);
  document.getElementById("btnClearCart").addEventListener("click", clearCart);
  document.getElementById("btnGoToCheckout").addEventListener("click", openCheckout);

  // Checkout
  document.getElementById("btnCloseCheckout").addEventListener("click", closeCheckout);
  document.getElementById("formCheckout").addEventListener("submit", handleOrderSubmit);

  // Modal Sucesso
  document.getElementById("btnSuccessClose").addEventListener("click", closeSuccessModal);
  document.getElementById("btnSuccessPrint").addEventListener("click", () => {
    window.print();
  });

  // Admin Auth & Painel
  document.getElementById("btnOpenAdminAuth").addEventListener("click", openAdminAuth);
  document.getElementById("btnFooterAdmin").addEventListener("click", openAdminAuth);
  document.getElementById("btnCloseAdminAuth").addEventListener("click", closeAdminAuth);
  document.getElementById("formAdminAuth").addEventListener("submit", handleAdminLogin);
  document.getElementById("btnCloseAdminPanel").addEventListener("click", closeAdminPanel);

  // Abas Admin
  document.getElementById("adminTabMotos").addEventListener("click", () => switchAdminTab("motos"));
  document.getElementById("adminTabPedidos").addEventListener("click", () => switchAdminTab("pedidos"));
  document.getElementById("adminTabConfig").addEventListener("click", () => switchAdminTab("config"));

  // Gestão Motos Admin
  document.getElementById("btnAdminAddMoto").addEventListener("click", () => openEditMotoModal());
  document.getElementById("btnCloseEditMoto").addEventListener("click", closeEditMotoModal);
  document.getElementById("btnCancelEditMoto").addEventListener("click", closeEditMotoModal);
  document.getElementById("formEditMoto").addEventListener("submit", handleSaveMoto);

  // Gestão Pedidos Admin
  document.getElementById("adminFilterStatusPedido").addEventListener("change", renderAdminPedidos);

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
