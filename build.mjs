import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CONTENT_PATH = path.join(ROOT, "content", "site.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const CONFIG_OUT = path.join(PUBLIC_DIR, "assets", "config.js");
const INDEX_OUT = path.join(PUBLIC_DIR, "index.html");
const PRODUTO_DIR = path.join(PUBLIC_DIR, "produto");
const PAGINAS_DIR = path.join(PUBLIC_DIR, "paginas");
const SEGURO_DIR = path.join(PUBLIC_DIR, "seguro");
const SEGURO_PROD_DIR = path.join(SEGURO_DIR, "produto");
const SEGURO_PAGINAS_DIR = path.join(SEGURO_DIR, "paginas");
const SITEMAP_OUT = path.join(PUBLIC_DIR, "sitemap.xml");

const LEGAL_PAGES = [
  { file: "privacidade.html", href: "/paginas/privacidade.html", label: "Privacidade", title: "Política de Privacidade" },
  { file: "termos.html", href: "/paginas/termos.html", label: "Termos", title: "Termos de Uso" },
  { file: "trocas.html", href: "/paginas/trocas.html", label: "Trocas e Devoluções", title: "Trocas e Devoluções" },
  { file: "envio.html", href: "/paginas/envio.html", label: "Envio", title: "Política de Envio" },
  { file: "contato.html", href: "/paginas/contato.html", label: "Contato", title: "Contato" },
  { file: "quem-somos.html", href: "/paginas/quem-somos.html", label: "Quem Somos", title: "Quem Somos" }
];

const ICONS = {
  menu: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  arrowRight: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  arrowLeft: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>`,
  search: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></svg>`,
  heart: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 4.9a5.2 5.2 0 0 0-7.4 0L12 5.9l-1-1a5.2 5.2 0 0 0-7.4 7.4l1 1L12 20.7l7.4-7.4 1-1a5.2 5.2 0 0 0 0-7.4Z"/></svg>`,
  bag: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>`,
  user: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5"/></svg>`,
  chevron: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
  sliders: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
  truck: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/></svg>`,
  pix: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/></svg>`,
  shield: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/><path d="M9.5 12l1.8 1.8L15 10"/></svg>`,
  refresh: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5M4 20v-4.5h4.5"/></svg>`,
  zoom: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8v6M8 11h6"/></svg>`,
  tag: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l9 9-8 8-9-9z"/><circle cx="7.5" cy="8.5" r="1"/></svg>`,
  mail: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>`,
  message: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5A8.5 8.5 0 1 1 21 11.5z"/></svg>`,
  clock: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  starFilled: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m10 1.6 2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.5l-5.1 2.7 1-5.6-4.1-4 5.7-.8L10 1.6z"/></svg>`
};

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function brl(value) {
  const n = Number(value);
  const safe = Number.isFinite(n) ? n : 0;
  return safe
    .toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
    .replace(/\u00a0/g, " ");
}

function renderBrandSvg() {
  return `<svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M2 23 10 5h7l-6 14 9-7h8L15 27H9l4-10-6 6Z"/>
        </svg>`;
}

function renderHeadTags({ title, description, isSafe, includeMotionVendors = false }) {
  const cloakTag = isSafe ? "" : `\n  <script src="/assets/cloak.js" defer></script>`;
  const vendorTags = includeMotionVendors
    ? `\n  <script src="/assets/vendor/gsap.min.js" defer></script>\n  <script src="/assets/vendor/ScrollTrigger.min.js" defer></script>\n  <script src="/assets/vendor/lenis.min.js" defer></script>`
    : "";
  return `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0e1110">
  <meta name="description" content="${esc(description)}">
  <title>${esc(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles/tokens.css">
  <link rel="stylesheet" href="/styles/main.css">
  <link rel="stylesheet" href="/assets/consent.css">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="robots" content="noindex, nofollow">${cloakTag}${vendorTags}`;
}

function renderSubpageHeader({ site, homeHref, navItems }) {
  const brand = esc(site.brand || "Stylecompany");
  const desktopLinks = navItems
    .map((item) => `        <a class="nav-item" href="${esc(item.href)}">${esc(item.label)}</a>`)
    .join("\n");
  const mobileLinks = navItems
    .map((item) => `        <a href="${esc(item.href)}">${esc(item.label)}</a>`)
    .join("\n");

  return `  <header class="site-header solid" data-always-solid="1">
    <div class="container header-inner">
      <a class="brand" href="${esc(homeHref)}" aria-label="${brand}, início">
        ${renderBrandSvg()}
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
${desktopLinks}
      </nav>

      <div class="header-actions">
        <button type="button" class="nav-toggle" data-nav-toggle aria-label="Abrir menu de navegação" aria-expanded="false" aria-controls="mobileNav">
          ${ICONS.menu}
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileNav" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Menu principal">
    <div class="mobile-drawer-panel">
      <div>
        <div class="mobile-drawer-head">
          <span class="brand">${renderBrandSvg()}<span>${brand}</span></span>
          <button type="button" class="mobile-drawer-close" data-nav-close aria-label="Fechar menu">
            ${ICONS.close}
          </button>
        </div>
        <nav class="mobile-drawer-nav" aria-label="Navegação mobile">
${mobileLinks}
        </nav>
      </div>
      <div class="mobile-drawer-foot">
        <div>${esc(site.razaoSocial || "")}</div>
        <div>${esc(site.email || "")}</div>
      </div>
    </div>
  </div>`;
}

function renderLegalLinks(prefix) {
  return LEGAL_PAGES.map(
    (item) => `          <a href="${esc(prefix + item.href)}">${esc(item.label)}</a>`
  ).join("\n");
}

function renderFooter(site, homeHref, linkPrefix = "", isHome = false) {
  const brand = esc(site.brand || "Stylecompany");
  const razaoSocial = esc(site.razaoSocial || "");
  const cnpj = esc(site.cnpj || "");
  const address = esc(site.address || "");
  const legalLinksHtml = renderLegalLinks(linkPrefix);
  const products = site.products || [];
  const espCount = products.filter((p) => (p.group || "Esportes") === "Esportes").length;
  const infCount = products.filter((p) => p.group === "Infantil").length;

  const deptNav = isHome
    ? `          <nav aria-label="Departamentos">
            <button type="button" data-go-group="Esportes">Esportes (${espCount})</button>
            <button type="button" data-go-group="Infantil">Infantil (${infCount})</button>
            <button type="button" data-go-group="Lançamento">Lançamentos</button>
            <button type="button" data-go-group="Mais vendido">Mais vendidos</button>
          </nav>`
    : `          <nav aria-label="Departamentos">
            <a href="${esc(homeHref)}">Catálogo (${products.length})</a>
            <a href="${esc(linkPrefix + "/paginas/quem-somos.html")}">Quem Somos</a>
            <a href="${esc(linkPrefix + "/paginas/envio.html")}">Política de Envio</a>
            <a href="${esc(linkPrefix + "/paginas/trocas.html")}">Trocas e Devoluções</a>
          </nav>`;

  const accountCol = isHome
    ? `        <div class="footer-col">
          <h3>Sua experiência</h3>
          <nav aria-label="Conta e sacola">
            <button type="button" onclick="document.getElementById('ordersBtn').click()">Meus pedidos</button>
            <button type="button" onclick="document.getElementById('favBtn').click()">Favoritos</button>
            <button type="button" onclick="document.getElementById('cartBtn').click()">Sacola</button>
            <a href="/paginas/contato.html">Atendimento</a>
          </nav>
        </div>

        <div class="footer-col">
          <h3>Receba os drops</h3>
          <p style="font-size:13px;color:var(--ink-on-dark-muted);">Ganhe 10% OFF na primeira compra com o cupom <strong style="color:var(--accent-volt)">STYLE10</strong>.</p>
          <form class="newsletter-form" id="newsletterForm">
            <input type="email" required placeholder="seu@email.com" aria-label="Seu e-mail">
            <button type="submit">Inscrever</button>
          </form>
        </div>`
    : `        <div class="footer-col">
          <h3>Atendimento</h3>
          <nav aria-label="Suporte">
            <a href="${esc(linkPrefix + "/paginas/contato.html")}">Canais oficiais</a>
            <a href="${esc("mailto:" + (site.email || ""))}">${esc(site.email || "")}</a>
          </nav>
        </div>

        <div class="footer-col">
          <h3>Dados cadastrais</h3>
          <p style="font-size:12.5px;line-height:1.65;color:var(--ink-on-dark-muted);">${razaoSocial}<br>CNPJ ${cnpj}<br>${address}</p>
        </div>`;

  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="${esc(homeHref)}" aria-label="${brand}, início">
            ${renderBrandSvg()}
            <span>${brand}</span>
          </a>
          <p>Equipamentos esportivos de performance e criações infantis táteis desenhados para acompanhar toda a família — da pista de atletismo ao cotidiano dentro de casa.</p>
        </div>

        <div class="footer-col">
          <h3>Universos</h3>
${deptNav}
        </div>

${accountCol}
      </div>

      <div class="footer-legal">
        <span>${razaoSocial} — CNPJ ${cnpj} — ${address}</span>
        <nav class="footer-legal-links" aria-label="Links institucionais">
${legalLinksHtml}
        </nav>
      </div>
    </div>
  </footer>`;
}

function renderConsentBar(linkPrefix = "") {
  return `  <div id="consent-bar" role="region" aria-label="Aviso de cookies">
    <p>Utilizamos cookies para funcionamento da loja e mensuração de acessos. Consulte nossa <a href="${esc(linkPrefix + "/paginas/privacidade.html")}">Política de Privacidade</a>.</p>
    <button type="button" class="consent-accept" onclick="acceptConsent()">Aceitar</button>
  </div>`;
}

function renderConsentInitScript() {
  return `  <script>
    (function () {
      var S = window.STORE || {};
      var bar = document.getElementById("consent-bar");
      var accepted = false;
      try { accepted = localStorage.getItem("_consent") === "yes"; } catch (e) {}
      if (bar && (accepted || !S.consentRequired)) bar.remove();
    })();
  </script>`;
}

function buildProductParagraphs(site, product) {
  const brand = String(site.brand || "Stylecompany").trim();
  const fallbacks = [
    `Item de curadoria oficial da ${brand}. Produzido com materiais selecionados e controle rigoroso de acabamento para uso contínuo.`,
    "Embalagem protegida e envio rápido com código de rastreamento atualizado em cada etapa logística.",
    "Especificações completas de conservação, dimensões e garantia legal de acordo com o Código de Defesa do Consumidor."
  ];

  let list = [];
  if (Array.isArray(product.description)) {
    list = product.description.map((s) => String(s || "").trim()).filter(Boolean);
  } else if (typeof product.description === "string" && product.description.trim()) {
    list = product.description
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  while (list.length < 3) {
    list.push(fallbacks[list.length]);
  }
  return list.slice(0, 3);
}

function renderPrebuiltCard(p, maxInst) {
  const id = esc(p.id);
  const name = esc(p.name);
  const img = esc(p.image || "/assets/tenis.webp");
  const hoverHtml = p.hoverImage
    ? `<img class="img-hover" src="${esc(p.hoverImage)}" alt="" width="480" height="540" loading="lazy">`
    : "";
  const hasDeal = p.compareAt && Number(p.compareAt) > Number(p.price);
  const discountPct = hasDeal ? Math.round((1 - Number(p.price) / Number(p.compareAt)) * 100) : 0;
  const badgeLabel = p.badge || (discountPct > 0 ? `-${discountPct}%` : "");
  const badgeClass = badgeLabel === "Lançamento" ? "new" : hasDeal ? "deal" : "";
  const variants = Array.isArray(p.variants) && p.variants.length ? p.variants.slice(0, 6) : ["Único"];
  const colors = Array.isArray(p.colors) ? p.colors : [];
  const pix = brl(Number(p.price) * 0.95);
  const inst = `até ${maxInst}x de ${brl(Number(p.price) / maxInst)} sem juros`;
  const ratingVal = Number(p.rating || 4.9).toFixed(1);
  const revCount = p.reviewsCount || 24;

  return `          <article class="product-card">
            <div class="product-media">
              ${badgeLabel ? `<span class="product-badge ${badgeClass}">${esc(badgeLabel)}</span>` : ""}
              <button type="button" class="product-fav" data-fav="${id}" aria-label="Favoritar ${name}" aria-pressed="false">${ICONS.heart}</button>
              <a class="product-media-btn" href="/produto/${id}.html" data-detail-link="${id}" aria-label="Ver ${name}">
                <img class="img-primary" src="${img}" alt="${name}" width="480" height="540" loading="lazy">
                ${hoverHtml}
              </a>
              <div class="quick-size-tray">
                <div class="quick-size-head"><span>Adicionar rápido</span><span>${esc(p.variantLabel || "Opção")}</span></div>
                <div class="quick-size-grid">
                  ${variants.map((v) => `<button type="button" class="qsize-btn" data-quick-add="${id}" data-quick-variant="${esc(v)}">${esc(String(v).split(" ")[0])}</button>`).join("")}
                </div>
              </div>
            </div>
            <div class="product-info">
              <div class="product-meta-top">
                <span>${esc((p.group || "Catálogo") + (p.type ? ` · ${p.type}` : ""))}</span>
                <span class="product-rating">${ICONS.starFilled} ${ratingVal} (${revCount})</span>
              </div>
              <a class="product-name" href="/produto/${id}.html" data-detail-link="${id}">${name}</a>
              ${p.spec ? `<div class="product-spec">${esc(p.spec)}</div>` : ""}
              ${colors.length ? `<div class="swatches-row">${colors.map((c) => `<span class="swatch-dot" style="background:${esc(c.hex)}" title="${esc(c.name)}"></span>`).join("")}</div>` : ""}
              <div class="product-price-block">
                <div>
                  <div class="price-main-row">
                    <span class="price-current">${esc(brl(p.price))}</span>
                    ${hasDeal ? `<span class="price-old">${esc(brl(p.compareAt))}</span>` : ""}
                  </div>
                  <div class="price-pix">${esc(pix)} no Pix (5% OFF)</div>
                  <div class="price-installment">${esc(inst)}</div>
                </div>
                <button type="button" class="mobile-quick-add" data-quick-add="${id}" aria-label="Adicionar ${name}">${ICONS.arrowRight}</button>
              </div>
            </div>
          </article>`;
}

function renderIndexPage(site) {
  const brand = esc(site.brand || "Stylecompany");
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 6;
  const freeShip = Number(site.freeShippingFrom) > 0 ? Number(site.freeShippingFrom) : 250;
  const products = site.products || [];
  const espCount = products.filter((p) => (p.group || "Esportes") === "Esportes").length;
  const infCount = products.filter((p) => p.group === "Infantil").length;
  const countLabel = `${products.length} ${products.length === 1 ? "produto" : "produtos"}`;

  const cardsHtml = products.map((p) => renderPrebuiltCard(p, maxInst)).join("\n");

  return `<!doctype html>
<html lang="pt-BR">
<head>
${renderHeadTags({
  title: `${site.brand || "Stylecompany"} — Loja Oficial de Esportes & Universo Infantil`,
  description: `${site.brand || "Stylecompany"} — Equipamentos esportivos de performance e universo infantil tátil com curadoria autoral.`,
  isSafe: false,
  includeMotionVendors: true
})}
</head>
<body>
  <a class="skip-link" href="#catalogo">Ir para o catálogo</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#inicio" aria-label="${brand}, início">
        ${renderBrandSvg()}
        <span>${brand}</span>
      </a>

      <nav class="main-nav" aria-label="Navegação principal">
        <button type="button" class="nav-item" data-mega-trigger="Esportes">Esportes ${ICONS.chevron}</button>
        <button type="button" class="nav-item" data-mega-trigger="Infantil">Infantil ${ICONS.chevron}</button>
        <button type="button" class="nav-item" data-go-group="Lançamento">Lançamentos</button>
        <button type="button" class="nav-item" data-go-group="Mais vendido">Mais Vendidos</button>
        <a class="nav-item" href="/paginas/quem-somos.html">Sobre</a>
      </nav>

      <div class="header-actions">
        <button type="button" class="search-trigger" id="searchBtn" aria-label="Buscar produtos">
          ${ICONS.search}
          <span>Buscar</span>
          <kbd>/</kbd>
        </button>

        <button type="button" class="icon-btn" id="ordersBtn" aria-label="Meus pedidos">
          ${ICONS.user}
          <span class="badge" id="ordersCount" data-empty="true">0</span>
        </button>

        <button type="button" class="icon-btn" id="favBtn" aria-label="Favoritos">
          ${ICONS.heart}
          <span class="badge" id="favCount" data-empty="true">0</span>
        </button>

        <button type="button" class="icon-btn" id="cartBtn" aria-label="Abrir sacola">
          ${ICONS.bag}
          <span class="badge" id="cartCount" data-empty="true">0</span>
        </button>

        <button type="button" class="nav-toggle" data-nav-toggle aria-label="Abrir menu mobile" aria-expanded="false" aria-controls="mobileNav">
          ${ICONS.menu}
        </button>
      </div>
    </div>
  </header>

  <div class="mega-menu" id="megaMenu" aria-label="Menu de departamentos"></div>

  <div class="mobile-drawer" id="mobileNav" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Menu principal">
    <div class="mobile-drawer-panel">
      <div>
        <div class="mobile-drawer-head">
          <span class="brand">${renderBrandSvg()}<span>${brand}</span></span>
          <button type="button" class="mobile-drawer-close" data-nav-close aria-label="Fechar menu">${ICONS.close}</button>
        </div>
        <nav class="mobile-drawer-nav" aria-label="Navegação mobile">
          <button type="button" data-go-group="Esportes">Esportes (${espCount})</button>
          <button type="button" data-go-group="Infantil">Infantil (${infCount})</button>
          <button type="button" data-go-group="Lançamento">Lançamentos</button>
          <button type="button" data-go-group="Mais vendido">Mais Vendidos</button>
          <a href="/paginas/quem-somos.html">Quem Somos</a>
          <a href="/paginas/envio.html">Política de Envio</a>
          <a href="/paginas/contato.html">Contato</a>
        </nav>
      </div>
      <div class="mobile-drawer-foot">
        <div>${esc(site.razaoSocial || "")}</div>
        <div>${esc(site.email || "")}</div>
      </div>
    </div>
  </div>

  <main id="inicio">
    <!-- Act I: Cinematic Hero Stage -->
    <section class="hero-cinema" aria-labelledby="heroTitle">
      <div class="hero-stage-media">
        <img class="hero-slide-img active" src="/assets/esporte.webp" alt="Atleta correndo em pista ao amanhecer" width="1600" height="900" fetchpriority="high">
        <img class="hero-slide-img" src="/assets/infantil.webp" alt="Crianças brincando de futebol no parque" width="1600" height="900" loading="lazy">
      </div>

      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="hero-eyebrow hero-anim" id="heroEyebrow">Coleção Performance · Drop 01</div>
          <h1 class="hero-title hero-anim" id="heroTitle">Ritmo que atravessa o <em>dia</em>.</h1>
          <p class="hero-sub hero-anim" id="heroSub">
            Tênis leves, hidratação térmica e equipamentos de treino pensados para quem corre cedo e vive em movimento.
          </p>
          <div class="hero-cta-row hero-anim">
            <button type="button" class="btn btn--volt" id="heroPrimaryCta" data-go-group="Esportes">
              Explorar Esportes ${ICONS.arrowRight}
            </button>
            <button type="button" class="btn btn--glass" id="heroSecondaryCta" data-go-group="Lançamento">
              Ver lançamentos
            </button>
          </div>
        </div>

        <div class="hero-switcher hero-anim" role="tablist" aria-label="Alternar coleção em destaque">
          <button type="button" class="scene-card active" data-scene="0" role="tab" aria-selected="true">
            <img class="scene-card-thumb" src="/assets/esporte.webp" alt="Miniatura coleção Esportes" width="160" height="90" loading="lazy">
            <span class="scene-card-index">01 / Esportes</span>
            <strong>Performance &amp; Quadra</strong>
            <span class="scene-card-bar"></span>
          </button>

          <button type="button" class="scene-card" data-scene="1" role="tab" aria-selected="false">
            <img class="scene-card-thumb" src="/assets/infantil.webp" alt="Miniatura coleção Infantil" width="160" height="90" loading="lazy">
            <span class="scene-card-index">02 / Infantil</span>
            <strong>Brincar &amp; Mobilidade</strong>
            <span class="scene-card-bar"></span>
          </button>
        </div>
      </div>
    </section>

    <!-- Operational Trust Strip -->
    <div class="benefits-strip">
      <div class="container benefits-inner">
        <div class="benefit-item">${ICONS.truck}<span><strong>Frete grátis</strong> acima de ${esc(brl(freeShip))}</span></div>
        <div class="benefit-item">${ICONS.pix}<span><strong>5% OFF no Pix</strong> ou até ${maxInst}x sem juros</span></div>
        <div class="benefit-item">${ICONS.tag}<span>Cupom <strong>STYLE10</strong> para 10% OFF</span></div>
        <div class="benefit-item">${ICONS.shield}<span><strong>Troca garantida</strong> conforme CDC</span></div>
      </div>
    </div>

    <!-- Act II: Dual-Universe Editorial Portals (Real Photography) -->
    <section class="universes-section" aria-labelledby="uniHeading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <div class="kicker">Dois universos · Uma curadoria</div>
            <h2 class="display-h2" id="uniHeading">Escolha pela <em>rotina</em>.</h2>
          </div>
        </div>

        <div class="universes-grid">
          <article class="universe-portal">
            <img class="universe-portal-img" src="/assets/real/portal-esportes.webp" alt="Raias numeradas de pista oficial de atletismo com blocos de largada" width="1280" height="860" loading="lazy">
            <div class="universe-kicker">01 · ${espCount} equipamentos</div>
            <h3>Esportes &amp; Performance</h3>
            <p>Corrida de rua, força silenciosa em casa e esportes de quadra com ergonomia calibrada.</p>
            <div class="universe-subcats">
              <button type="button" class="subcat-pill" data-go-group="Esportes">Ver todos (${espCount})</button>
              <button type="button" class="subcat-pill" data-cat="Corrida" data-parent-group="Esportes">Corrida</button>
              <button type="button" class="subcat-pill" data-cat="Treino" data-parent-group="Esportes">Treino &amp; Força</button>
              <button type="button" class="subcat-pill" data-cat="Quadra" data-parent-group="Esportes">Quadra &amp; Campo</button>
            </div>
          </article>

          <article class="universe-portal">
            <img class="universe-portal-img" src="/assets/real/portal-infantil.webp" alt="Parque infantil natural construído com troncos de madeira ao ar livre" width="1280" height="860" loading="lazy">
            <div class="universe-kicker">02 · ${infCount} criações</div>
            <h3>Universo Infantil</h3>
            <p>Brinquedos em madeira reflorestada, linho natural e mobilidade livre longe das telas.</p>
            <div class="universe-subcats">
              <button type="button" class="subcat-pill" data-go-group="Infantil">Ver todos (${infCount})</button>
              <button type="button" class="subcat-pill" data-cat="Brincar" data-parent-group="Infantil">Brincar Criativo</button>
              <button type="button" class="subcat-pill" data-cat="Mobilidade" data-parent-group="Infantil">Rodas &amp; Parque</button>
              <button type="button" class="subcat-pill" data-cat="Passeio" data-parent-group="Infantil">Passeio &amp; Escola</button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Act III: Curated Drops Carousel -->
    <section class="drops-section" aria-labelledby="dropsHeading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <div class="kicker">Seleção da temporada</div>
            <h2 class="display-h2" id="dropsHeading">Lançamentos &amp; <em>Mais Vendidos</em>.</h2>
          </div>
          <div class="carousel-controls">
            <button type="button" class="circle-nav" id="dropsPrev" aria-label="Anterior">${ICONS.arrowLeft}</button>
            <button type="button" class="circle-nav" id="dropsNext" aria-label="Próximo">${ICONS.arrowRight}</button>
          </div>
        </div>
        <div class="drops-track" id="dropsTrack"></div>
      </div>
    </section>

    <!-- Act IV: Unified Catalog -->
    <section class="catalog-section" id="catalogo" aria-labelledby="catalogTitle">
      <div class="container">
        <div class="section-header-row" style="margin-bottom:10px;">
          <div>
            <div class="kicker">Acervo ${brand}</div>
            <h2 class="display-h2" id="catalogTitle">Catálogo completo.</h2>
          </div>
          <span style="font-family:var(--font-mono);font-size:12px;color:var(--ink-secondary);" id="resultsCount" aria-live="polite">${esc(countLabel)}</span>
        </div>

        <div class="catalog-toolbar">
          <div class="pill-group" role="group" aria-label="Filtrar por coleção">
            <button type="button" class="pill active" data-filter-group="Todos" aria-pressed="true">Todos <span class="pill-count">${products.length}</span></button>
            <button type="button" class="pill" data-filter-group="Esportes" aria-pressed="false">Esportes <span class="pill-count">${espCount}</span></button>
            <button type="button" class="pill" data-filter-group="Infantil" aria-pressed="false">Infantil <span class="pill-count">${infCount}</span></button>
            <button type="button" class="pill" data-filter-group="Lançamento" aria-pressed="false">Lançamentos</button>
            <button type="button" class="pill" data-filter-group="Mais vendido" aria-pressed="false">Mais vendidos</button>
            <button type="button" class="pill" data-filter-group="Favoritos" aria-pressed="false">Favoritos <span class="pill-count" id="favPillCount"></span></button>
          </div>

          <div class="toolbar-controls">
            <button type="button" class="filter-drawer-btn" id="filterDrawerBtn">
              ${ICONS.sliders} Filtros
            </button>

            <label class="inline-search">
              ${ICONS.search}
              <input id="inlineSearch" type="search" placeholder="Filtrar catálogo..." aria-label="Filtrar catálogo">
            </label>

            <select class="sort-select" id="sort" aria-label="Ordenar produtos">
              <option value="featured">Em destaque</option>
              <option value="rating">Melhor avaliados</option>
              <option value="low">Menor preço</option>
              <option value="high">Maior preço</option>
              <option value="name">Nome A–Z</option>
            </select>
          </div>
        </div>

        <div class="active-filters-bar" id="activeFiltersBar"></div>

        <div class="products-grid" id="products">
${cardsHtml}
        </div>
      </div>
    </section>

    <!-- Act V: Interactive Shop The Look -->
    <section class="lookbook-section" aria-labelledby="lookHeading">
      <div class="container">
        <div class="section-header-row">
          <div>
            <div class="kicker">Compre a composição · Toque nos pontos</div>
            <h2 class="display-h2" id="lookHeading">Cenas em <em>movimento</em>.</h2>
          </div>
          <div class="lookbook-tabs">
            <button type="button" class="pill active" data-look-tab="0">01 · Performance</button>
            <button type="button" class="pill" data-look-tab="1">02 · Infância</button>
          </div>
        </div>

        <div class="look-stage" id="lookStage"></div>
      </div>
    </section>
  </main>

${renderFooter(site, "/", "", true)}

${renderConsentBar("")}

  <div class="overlay" id="overlay" aria-hidden="true"></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
${renderConsentInitScript()}
  <script src="/assets/flagship.js" defer></script>
</body>
</html>
`;
}

function renderRealProductPage(site, product) {
  const prodId = esc(product.id);
  const prodIdJs = JSON.stringify(String(product.id));
  const prodName = esc(product.name);
  const prodImg = esc(product.image || "/assets/tenis.webp");
  const gallery = Array.isArray(product.gallery) && product.gallery.length ? product.gallery : [product.image];
  const priceText = esc(brl(product.price));
  const pixText = esc(brl(Number(product.price) * 0.95));
  const hasCompare = product.compareAt && Number(product.compareAt) > Number(product.price);
  const compareHtml = hasCompare
    ? `<span class="prod-price-old">${esc(brl(product.compareAt))}</span>`
    : "";
  const discountPct = hasCompare
    ? Math.round((1 - Number(product.price) / Number(product.compareAt)) * 100)
    : 0;
  const discountBadge =
    discountPct > 0
      ? `<span class="urgency-badge">${ICONS.tag} ${discountPct}% OFF · Condição ativa</span>`
      : `<span class="urgency-badge">${ICONS.tag} ${esc(product.badge || "Curadoria oficial")}</span>`;
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 6;
  const installmentLine = esc(
    `${pixText} no Pix (5% OFF) · ou até ${maxInst}x de ${brl(Number(product.price) / maxInst)} sem juros`
  );

  const paragraphs = buildProductParagraphs(site, product);
  const specs = Array.isArray(product.specsTable) ? product.specsTable : [];
  const reviews = Array.isArray(product.reviews) && product.reviews.length
    ? product.reviews
    : [
        { author: "Camila R.", date: "há 2 dias", text: "Chegou muito rápido e o acabamento superou minhas expectativas. Uso todos os dias." },
        { author: "Rafael M.", date: "há 5 dias", text: "Qualidade de construção excelente e fiel às especificações da loja." },
        { author: "Juliana S.", date: "há 1 semana", text: "Atendimento objetivo e entrega antes do prazo estimado." }
      ];

  const starsHtml = `<span class="stars-row" aria-label="Avaliação 5 de 5">${ICONS.starFilled.repeat(5)}</span>`;
  const reviewsHtml = reviews
    .map(
      (r) => `          <article class="review-item">
            <div class="review-head">
              <strong>${esc(r.author)}</strong>
              <span class="review-date">${esc(r.date)}</span>
            </div>
            ${starsHtml}
            <p>${esc(r.text)}</p>
          </article>`
    )
    .join("\n");

  const related = (product.relatedIds || [])
    .map((rid) => (site.products || []).find((x) => x.id === rid))
    .filter(Boolean);

  const relatedHtml = related.length
    ? `      <section class="safe-catalog" aria-label="Produtos relacionados">
        <h2>Combine o movimento</h2>
        <div class="safe-catalog-grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));">
          ${related
            .map(
              (item) => `          <article class="safe-card">
            <a href="/produto/${esc(item.id)}.html">
              <img src="${esc(item.image)}" alt="${esc(item.name)}" width="480" height="480" loading="lazy">
            </a>
            <div class="safe-card-body">
              <h3><a href="/produto/${esc(item.id)}.html">${esc(item.name)}</a></h3>
              <p class="safe-card-price">${esc(brl(item.price))}</p>
            </div>
          </article>`
            )
            .join("\n")}
        </div>
      </section>`
    : "";

  const headerHtml = renderSubpageHeader({
    site,
    homeHref: "/",
    navItems: [
      { href: "/#catalogo", label: "Catálogo" },
      { href: "/paginas/quem-somos.html", label: "Quem Somos" },
      { href: "/paginas/envio.html", label: "Envio" },
      { href: "/paginas/contato.html", label: "Contato" }
    ]
  });

  return `<!doctype html>
<html lang="pt-BR">
<head>
${renderHeadTags({
  title: `${product.name} — ${site.brand || "Stylecompany"}`,
  description: `${product.name} — ${site.brand || "Stylecompany"}.`,
  isSafe: false
})}
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

${headerHtml}

  <main id="conteudo" class="prod-main">
    <div class="container">
      <nav class="breadcrumb" aria-label="Navegação estrutural">
        <a href="/">Início</a>
        <span aria-hidden="true">/</span>
        <a href="/#catalogo">${esc(product.group || "Catálogo")}</a>
        <span aria-hidden="true">/</span>
        <span>${prodName}</span>
      </nav>

      <div class="urgency-strip" role="status">
        <span class="urgency-strip-label">
          <span class="live-dot" aria-hidden="true"></span>
          <span>Condição especial válida <strong>hoje</strong> — ${esc(product.stockNote || "envio em 24h com rastreio")}</span>
        </span>
        <span class="countdown-box" id="countdownTimer">14:59</span>
      </div>

      <section class="prod-hero" aria-labelledby="prodName">
        <div>
          <div class="prod-media">
            <img id="prodImg" src="${prodImg}" alt="${prodName}" width="800" height="800">
            <button type="button" class="zoom-btn" data-zoom-trigger aria-label="Ampliar imagem do produto">
              ${ICONS.zoom}
              <span>Ampliar</span>
            </button>
          </div>
          ${
            gallery.length > 1
              ? `<div class="pdp-thumbs" style="border:1px solid var(--rule-subtle);border-top:0;border-radius:0 0 10px 10px;">
            ${gallery.map((src, i) => `<button type="button" class="pdp-thumb ${i === 0 ? "active" : ""}" data-static-thumb="${esc(src)}" aria-label="Foto ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join("")}
          </div>`
              : ""
          }
        </div>

        <div>
          <div class="badges-row">
            ${discountBadge}
            <span class="stock-badge">${esc(product.sku || prodId)}</span>
          </div>

          <h1 class="prod-title" id="prodName">${prodName}</h1>

          <div class="prod-price-box">
            <div class="prod-price-row">
              <span class="prod-price-current" id="prodPrice">${priceText}</span>
              ${compareHtml}
            </div>
            <div class="prod-installments" id="prodInstallments">${installmentLine}</div>
          </div>

          <div class="prod-desc">
            ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n            ")}
          </div>

          <div class="prod-actions">
            <button type="button" class="btn btn--primary btn--full" onclick="goCheckout('${prodId}')">
              <span>Comprar agora</span>
              ${ICONS.arrowRight}
            </button>

            <div class="cep-box">
              <span class="variant-label">Simular prazo e frete</span>
              <form class="cep-form" id="staticCepForm" data-price="${esc(product.price)}">
                <input id="staticCepInput" type="text" inputmode="numeric" maxlength="9" placeholder="01310-100" aria-label="Digite seu CEP">
                <button type="submit">Calcular</button>
              </form>
              <div class="cep-results" id="staticCepResults"></div>
            </div>

            ${
              specs.length
                ? `<table class="specs-table" aria-label="Especificações técnicas">
              ${specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}
            </table>`
                : ""
            }

            <div class="trust-list">
              <div class="trust-item">${ICONS.shield}<span>Pagamento protegido</span></div>
              <div class="trust-item">${ICONS.truck}<span>Envio com rastreio</span></div>
              <div class="trust-item">${ICONS.refresh}<span>Troca garantida CDC</span></div>
            </div>
          </div>
        </div>
      </section>

      <section class="reviews-section" aria-labelledby="reviewsHeading">
        <div class="reviews-head-row">
          <h2 id="reviewsHeading">Avaliações verificadas</h2>
          <div class="reviews-summary">
            ${starsHtml}
            <span>${esc(Number(product.rating || 4.9).toFixed(1))} de 5 · ${esc(product.reviewsCount || reviews.length)} avaliações</span>
          </div>
        </div>
        <div class="reviews-grid">
${reviewsHtml}
        </div>
      </section>

${relatedHtml}
    </div>
  </main>

  <div class="lightbox" id="imgLightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Visualização ampliada do produto">
    <div class="lightbox-inner">
      <button type="button" class="lightbox-close" data-zoom-close aria-label="Fechar ampliação">
        ${ICONS.close}
      </button>
      <img id="lightboxImg" src="${prodImg}" alt="${prodName}">
    </div>
  </div>

${renderFooter(site, "/", "", false)}

${renderConsentBar("")}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
${renderConsentInitScript()}
  <script>
    (function () {
      var timerEl = document.getElementById("countdownTimer");
      var seconds = 14 * 60 + 59;
      if (timerEl) {
        setInterval(function () {
          if (seconds > 0) seconds--;
          var m = String(Math.floor(seconds / 60)).padStart(2, "0");
          var s = String(seconds % 60).padStart(2, "0");
          timerEl.textContent = m + ":" + s;
        }, 1000);
      }
    })();
    document.addEventListener("DOMContentLoaded", function () {
      var p = (window.STORE && window.STORE.products || []).filter(function (x) { return x.id === ${prodIdJs}; })[0] || window.STORE.products[0];
      if (window.loadPixel) window.loadPixel();
      if (p && window.trackOnce) window.trackOnce("ViewContent", { content_ids: [p.id], content_type: "product", value: p.price, currency: window.STORE.currency });
    });
  </script>
  <script src="/assets/flagship.js" defer></script>
</body>
</html>
`;
}

function renderSafePage(site, product, options) {
  const isIndex = Boolean(options && options.isIndex);
  const prodId = esc(product.id);
  const prodIdJs = JSON.stringify(String(product.id));
  const prodName = esc(product.name);
  const prodImg = esc(product.image || "/assets/tenis.webp");
  const priceText = esc(brl(product.price));
  const compareHtml = product.compareAt && Number(product.compareAt) > Number(product.price)
    ? `<span class="safe-price-old">${esc(brl(product.compareAt))}</span>`
    : "";
  const maxInst = Number(site.installmentMax) > 0 ? Number(site.installmentMax) : 6;
  const installmentLine = esc(
    `Em até ${maxInst}x de ${brl(Number(product.price) / maxInst)} no cartão`
  );

  const paragraphs = buildProductParagraphs(site, product);
  const info = product.info || {};
  const infoContent = esc(info.conteudo || "1 unidade do produto em embalagem lacrada e folheto informativo.");
  const infoUsage = esc(info.modoDeUso || "Utilizar conforme orientações da embalagem. Higienizar com pano úmido e sabão neutro.");
  const infoValidity = esc(info.validade || "Indeterminada para artigos não perecíveis.");
  const infoOrigin = esc(info.origem || `Distribuído por ${site.razaoSocial || ""}.`);

  const pageTitle = isIndex ? `Loja Oficial — ${site.brand || "Stylecompany"}` : `${product.name} — ${site.brand || "Stylecompany"}`;
  const kicker = isIndex ? `Catálogo Oficial · Código ${prodId}` : `Produto · ID ${prodId}`;

  const extraProductsHtml =
    isIndex && Array.isArray(site.products) && site.products.length > 1
      ? `
      <section class="safe-catalog" aria-labelledby="catalogHeading">
        <h2 id="catalogHeading">Catálogo completo (${site.products.length} itens)</h2>
        <div class="safe-catalog-grid">
          ${site.products
            .map(
              (item) => `
            <article class="safe-card">
              <a href="/seguro/produto/${esc(item.id)}.html">
                <img src="${esc(item.image || "/assets/tenis.webp")}" alt="${esc(item.name)}" width="480" height="480" loading="lazy">
              </a>
              <div class="safe-card-body">
                <h3><a href="/seguro/produto/${esc(item.id)}.html">${esc(item.name)}</a></h3>
                <p class="safe-card-price">${esc(brl(item.price))}</p>
                <a class="btn btn--ghost btn--full" href="/seguro/produto/${esc(item.id)}.html">Ver especificações</a>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>`
      : "";

  const viewContentScript = isIndex
    ? ""
    : `
  <script>
  document.addEventListener("DOMContentLoaded", function () {
    var p = (window.STORE && window.STORE.products || []).filter(function (x) { return x.id === ${prodIdJs}; })[0] || window.STORE.products[0];
    if (window.loadPixel) window.loadPixel();
    if (p && window.trackOnce) window.trackOnce("ViewContent", { content_ids: [p.id], content_type: "product", value: p.price, currency: window.STORE.currency });
  });
  </script>`;

  const firstNav = isIndex
    ? { href: `/seguro/produto/${product.id}.html`, label: "Produto" }
    : { href: "/seguro/", label: "Início" };

  const headerHtml = renderSubpageHeader({
    site,
    homeHref: "/seguro/",
    navItems: [
      firstNav,
      { href: "/seguro/paginas/quem-somos.html", label: "Quem Somos" },
      { href: "/seguro/paginas/envio.html", label: "Envio" },
      { href: "/seguro/paginas/contato.html", label: "Contato" }
    ]
  });

  return `<!doctype html>
<html lang="pt-BR">
<head>
${renderHeadTags({
  title: pageTitle,
  description: `${product.name} — ${site.brand || "Stylecompany"}.`,
  isSafe: true
})}
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

${headerHtml}

  <main id="conteudo" class="safe-main">
    <div class="container">
      <section class="safe-hero" aria-labelledby="prodName">
        <div class="safe-media">
          <img id="prodImg" src="${prodImg}" alt="${prodName}" width="800" height="800">
        </div>

        <div>
          <div class="kicker">${kicker}</div>
          <h1 class="safe-title" id="prodName">${prodName}</h1>

          <div class="safe-price-box">
            <div class="safe-price-row">
              <span class="safe-price-current" id="prodPrice">${priceText}</span>
              ${compareHtml}
            </div>
            <div class="safe-installments" id="prodInstallments">${installmentLine}</div>
          </div>

          <div class="safe-desc">
            <p>${esc(paragraphs[0])}</p>
            <p>${esc(paragraphs[1])}</p>
            <p>${esc(paragraphs[2])}</p>
          </div>

          <div class="safe-actions">
            <button type="button" class="btn btn--primary btn--full" onclick="goCheckout('${prodId}')">Comprar</button>
          </div>

          <section class="safe-info" aria-labelledby="infoHeading">
            <h2 id="infoHeading">Informações</h2>
            <dl>
              <dt>Conteúdo da embalagem</dt>
              <dd>${infoContent}</dd>
              <dt>Modo de uso</dt>
              <dd>${infoUsage}</dd>
              <dt>Validade</dt>
              <dd>${infoValidity}</dd>
              <dt>Origem</dt>
              <dd>${infoOrigin}</dd>
            </dl>
          </section>
        </div>
      </section>
      ${extraProductsHtml}
    </div>
  </main>

${renderFooter(site, "/seguro/", "/seguro", false)}

${renderConsentBar("/seguro")}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/checkout.js"></script>
  <script src="/assets/pixel.js"></script>
${renderConsentInitScript()}${viewContentScript}
  <script src="/assets/flagship.js" defer></script>
</body>
</html>
`;
}

function renderLegalPageBody(file, site, linkPrefix) {
  const brand = esc(site.brand || "Stylecompany");
  const razaoSocial = esc(site.razaoSocial || "");
  const cnpj = esc(site.cnpj || "");
  const address = esc(site.address || "");
  const email = esc(site.email || "");
  const emailHref = esc("mailto:" + (site.email || ""));
  const waDigits = String(site.whatsapp || "").replace(/\D+/g, "");
  const waHref = esc("https://wa.me/" + waDigits);
  const contatoHref = esc(linkPrefix + "/paginas/contato.html");

  if (file === "privacidade.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Política de Privacidade</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Quem somos</h2>
        <p>Esta Política de Privacidade descreve como a <strong>${razaoSocial}</strong>, inscrita no CNPJ sob o nº <strong>${cnpj}</strong>, com sede em <span>${address}</span>, responsável pela loja <strong>${brand}</strong>, coleta, utiliza, armazena e protege os dados pessoais dos visitantes e clientes deste site.</p>

        <h2>2. Dados coletados</h2>
        <p>Podemos coletar as seguintes categorias de dados pessoais durante a navegação e realização de pedidos:</p>
        <ul>
          <li><strong>Dados de identificação e contato:</strong> nome completo, endereço de e-mail e número de telefone/WhatsApp.</li>
          <li><strong>Dados de entrega e faturamento:</strong> endereço residencial ou comercial completo, CEP, cidade, estado e CPF/CNPJ quando exigido para emissão fiscal.</li>
          <li><strong>Dados de navegação e dispositivo:</strong> endereço IP, tipo de navegador, páginas visitadas, origem de tráfego (parâmetros UTM), identificadores de sessão e cookies.</li>
        </ul>

        <h2>3. Finalidade e base legal</h2>
        <p>O tratamento de dados pessoais observa rigorosamente a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), fundamentado nas hipóteses do art. 7º:</p>
        <ul>
          <li><strong>Execução de contrato (LGPD, art. 7º, V):</strong> processar pedidos, viabilizar pagamentos, providenciar entrega, emitir notas fiscais e prestar suporte pós-venda.</li>
          <li><strong>Obrigação legal (LGPD, art. 7º, II):</strong> guarda de registros fiscais e atendimento a exigências regulatórias.</li>
          <li><strong>Legítimo interesse (LGPD, art. 7º, IX):</strong> prevenção a fraudes, melhoria de desempenho e estatísticas agregadas.</li>
          <li><strong>Consentimento (LGPD, art. 7º, I):</strong> ativação de cookies de mensuração publicitária mediante aceite expresso.</li>
        </ul>

        <h2>4. Compartilhamento</h2>
        <p>Os dados pessoais podem ser compartilhados estritamente com operadores essenciais: gateways de pagamento, transportadoras logísticas, plataformas de mensuração mediante consentimento e autoridades públicas mediante obrigação legal.</p>

        <h2>5. Cookies e pixel</h2>
        <p>Utilizamos armazenamento local e cookies essenciais para preservar sua sacola, favoritos e parâmetros de atendimento, além de mensuração via Meta Pixel após aceite na barra de privacidade.</p>

        <h2>6. Direitos do titular</h2>
        <p>Nos termos do art. 18 da LGPD, você pode solicitar confirmação, acesso, correção, eliminação ou revogação de consentimento a qualquer momento pelo e-mail <a href="${emailHref}">${email}</a>.</p>`;
  }

  if (file === "termos.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Termos de Uso</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Uso do site</h2>
        <p>Ao acessar e utilizar o site da <strong>${brand}</strong>, operado por <strong>${razaoSocial}</strong> (CNPJ <strong>${cnpj}</strong>), você concorda com os termos aqui descritos.</p>

        <h2>2. Preços e condições de pagamento</h2>
        <p>Os preços são expressos em reais (BRL), com desconto aplicável para pagamentos à vista via Pix e parcelamento conforme indicado na página de cada item.</p>

        <h2>3. Disponibilidade de estoque</h2>
        <p>Todos os produtos estão sujeitos à disponibilidade de estoque no momento da confirmação do pedido. Em caso de indisponibilidade superveniente, asseguramos substituição equivalente ou reembolso integral.</p>

        <h2>4. Atendimento e responsabilidade</h2>
        <p>O cliente é responsável pela exatidão dos dados de entrega informados. Dúvidas podem ser encaminhadas pela página de <a href="${contatoHref}">Contato</a> ou por <a href="${emailHref}">${email}</a>.</p>`;
  }

  if (file === "trocas.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Trocas e Devoluções</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Direito de arrependimento (CDC art. 49)</h2>
        <p>Conforme o artigo 49 do Código de Defesa do Consumidor, você pode desistir da compra em até <strong>7 (sete) dias corridos</strong> após o recebimento, sem custos de postagem reversa.</p>

        <h2>2. Como solicitar</h2>
        <ul>
          <li>Envie e-mail para <a href="${emailHref}">${email}</a> informando número do pedido e item.</li>
          <li>Retorne o produto na embalagem original, sem indícios de uso indevido, acompanhado de acessórios.</li>
          <li>Enviaremos o código de postagem reversa gratuita para a primeira troca ou devolução.</li>
        </ul>

        <h2>3. Prazos de reembolso</h2>
        <p>Após conferência em até 3 dias úteis do retorno: estorno via Pix em até 5 dias úteis ou solicitação de estorno na fatura do cartão junto à administradora.</p>

        <h2>4. Garantia contra defeitos</h2>
        <p>Prazo legal de <strong>90 (noventa) dias</strong> para produtos duráveis (CDC, art. 26) mediante contato pelo e-mail <a href="${emailHref}">${email}</a>.</p>`;
  }

  if (file === "envio.html") {
    return `        <div class="kicker">Documento Institucional</div>
        <h1 class="display-h2">Política de Envio</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <h2>1. Preparação e despacho</h2>
        <p>Os pedidos da <strong>${brand}</strong> são separados, conferidos e despachados em até <strong>1 a 2 dias úteis</strong> após confirmação do pagamento.</p>

        <h2>2. Prazos estimados por região</h2>
        <ul>
          <li><strong>Sudeste:</strong> 2 a 5 dias úteis (modalidade Express disponível em capitais).</li>
          <li><strong>Sul e Centro-Oeste:</strong> 3 a 7 dias úteis.</li>
          <li><strong>Nordeste:</strong> 5 a 10 dias úteis.</li>
          <li><strong>Norte:</strong> 7 a 14 dias úteis.</li>
        </ul>

        <h2>3. Rastreamento</h2>
        <p>O código de rastreio é enviado automaticamente ao e-mail cadastrado assim que o pacote é coletado pela transportadora.</p>`;
  }

  if (file === "contato.html") {
    return `        <div class="kicker">Atendimento Oficial</div>
        <h1 class="display-h2">Contato</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <p>Precisa de suporte com seu pedido, especificações técnicas, numeração ou entregas? Fale diretamente com a equipe da <strong>${brand}</strong>.</p>

        <div class="contact-cards">
          <div class="contact-card">
            <div class="contact-card-head">${ICONS.mail}<strong>E-mail</strong></div>
            <p><a href="${emailHref}">${email}</a></p>
          </div>

          <div class="contact-card">
            <div class="contact-card-head">${ICONS.message}<strong>WhatsApp</strong></div>
            <p><a href="${waHref}" target="_blank" rel="noopener noreferrer">Iniciar conversa no WhatsApp</a></p>
          </div>

          <div class="contact-card">
            <div class="contact-card-head">${ICONS.clock}<strong>Horário</strong></div>
            <p>Segunda a sexta-feira, das 09h às 18h (horário de Brasília).</p>
          </div>
        </div>

        <h2>Endereço comercial</h2>
        <p><strong>${razaoSocial}</strong><br>CNPJ: ${cnpj}<br>${address}</p>`;
  }

  return `        <div class="kicker">Sobre a Marca</div>
        <h1 class="display-h2">Quem Somos</h1>
        <span class="legal-updated">Última atualização: 26 de novembro de 2026</span>

        <p>A <strong>${brand}</strong> nasceu para unir dois universos que compartilham a mesma filosofia: equipamentos esportivos de performance limpa e criações infantis táteis feitas para durar fora das telas.</p>
        <p>Cada item do catálogo — do tênis de rodagem matinal aos blocos em madeira maciça reflorestada — passa por curadoria rigorosa de ergonomia, matéria-prima segura e desenho atemporal.</p>
        <p>Operamos com transparência integral, envio ágil com rastreamento e suporte humano em todas as etapas da sua experiência.</p>

        <h2>Dados cadastrais</h2>
        <p><strong>Razão Social:</strong> ${razaoSocial}<br><strong>CNPJ:</strong> ${cnpj}<br><strong>Endereço:</strong> ${address}<br><strong>E-mail:</strong> <a href="${emailHref}">${email}</a></p>`;
}

function renderLegalPage(site, page, isSafe) {
  const homeHref = isSafe ? "/seguro/" : "/";
  const catalogHref = isSafe ? "/seguro/" : "/#catalogo";
  const linkPrefix = isSafe ? "/seguro" : "";

  const headerHtml = renderSubpageHeader({
    site,
    homeHref,
    navItems: [
      { href: catalogHref, label: "Catálogo" },
      { href: `${linkPrefix}/paginas/quem-somos.html`, label: "Quem Somos" },
      { href: `${linkPrefix}/paginas/envio.html`, label: "Envio" },
      { href: `${linkPrefix}/paginas/contato.html`, label: "Contato" }
    ]
  });

  return `<!doctype html>
<html lang="pt-BR">
<head>
${renderHeadTags({
  title: `${page.title} — ${site.brand || "Stylecompany"}`,
  description: `${page.title} — ${site.brand || "Stylecompany"}.`,
  isSafe
})}
</head>
<body>
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

${headerHtml}

  <main id="conteudo" class="legal-main">
    <div class="container">
      <div class="legal-shell">
        <aside class="legal-aside" aria-label="Índice do documento">
          <div class="legal-aside-label">Neste documento</div>
          <ul class="legal-toc" id="legalToc"></ul>
        </aside>

        <article class="legal-article">
${renderLegalPageBody(page.file, site, linkPrefix)}
        </article>
      </div>
    </div>
  </main>

${renderFooter(site, homeHref, linkPrefix, false)}

${renderConsentBar(linkPrefix)}

  <script src="/assets/config.js"></script>
  <script src="/assets/util.js"></script>
  <script src="/assets/pixel.js"></script>
${renderConsentInitScript()}
  <script src="/assets/flagship.js" defer></script>
</body>
</html>
`;
}

function renderSitemap(site) {
  const base = String(site.domain || "").replace(/\/+$/, "");
  const urls = ["/"];
  for (const p of site.products || []) {
    if (p && p.id) urls.push(`/produto/${p.id}.html`);
  }
  for (const page of LEGAL_PAGES) {
    urls.push(page.href);
  }
  const items = urls
    .map((u) => `  <url>\n    <loc>${esc(base + u)}</loc>\n  </url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

function main() {
  const raw = fs.readFileSync(CONTENT_PATH, "utf8");
  const site = JSON.parse(raw);

  if (!Array.isArray(site.products) || site.products.length === 0) {
    throw new Error("content/site.json precisa conter ao menos um produto em products.");
  }

  fs.mkdirSync(path.dirname(CONFIG_OUT), { recursive: true });
  fs.writeFileSync(CONFIG_OUT, `window.STORE = ${JSON.stringify(site, null, 2)};\n`, "utf8");

  fs.writeFileSync(INDEX_OUT, renderIndexPage(site), "utf8");

  fs.rmSync(PRODUTO_DIR, { recursive: true, force: true });
  fs.mkdirSync(PRODUTO_DIR, { recursive: true });
  for (const product of site.products) {
    fs.writeFileSync(
      path.join(PRODUTO_DIR, `${product.id}.html`),
      renderRealProductPage(site, product),
      "utf8"
    );
  }
  // Legacy compatibility alias so /produto/produto-1.html always resolves cleanly
  if (!site.products.some((p) => p.id === "produto-1")) {
    fs.writeFileSync(
      path.join(PRODUTO_DIR, "produto-1.html"),
      renderRealProductPage(site, site.products[0]),
      "utf8"
    );
  }

  fs.rmSync(PAGINAS_DIR, { recursive: true, force: true });
  fs.mkdirSync(PAGINAS_DIR, { recursive: true });
  for (const page of LEGAL_PAGES) {
    fs.writeFileSync(
      path.join(PAGINAS_DIR, page.file),
      renderLegalPage(site, page, false),
      "utf8"
    );
  }

  fs.rmSync(SEGURO_DIR, { recursive: true, force: true });
  fs.mkdirSync(SEGURO_PROD_DIR, { recursive: true });
  fs.mkdirSync(SEGURO_PAGINAS_DIR, { recursive: true });

  const mainProduct = site.products[0];
  fs.writeFileSync(
    path.join(SEGURO_DIR, "index.html"),
    renderSafePage(site, mainProduct, { isIndex: true }),
    "utf8"
  );

  for (const product of site.products) {
    fs.writeFileSync(
      path.join(SEGURO_PROD_DIR, `${product.id}.html`),
      renderSafePage(site, product, { isIndex: false }),
      "utf8"
    );
  }
  if (!site.products.some((p) => p.id === "produto-1")) {
    fs.writeFileSync(
      path.join(SEGURO_PROD_DIR, "produto-1.html"),
      renderSafePage(site, mainProduct, { isIndex: false }),
      "utf8"
    );
  }

  for (const page of LEGAL_PAGES) {
    fs.writeFileSync(
      path.join(SEGURO_PAGINAS_DIR, page.file),
      renderLegalPage(site, page, true),
      "utf8"
    );
  }

  fs.writeFileSync(SITEMAP_OUT, renderSitemap(site), "utf8");

  console.log(
    `Build Stylecompany concluído: config.js, index.html, sitemap.xml, ${LEGAL_PAGES.length} páginas legais (real/seguro) e ${site.products.length} produtos (real/seguro).`
  );
}

main();
