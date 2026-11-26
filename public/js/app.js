/* MOVA Flagship E-Commerce Application */
import { CATALOG, CATEGORIES, LOOKS, FREE_SHIPPING_THRESHOLD } from './catalog.js';
import {
  state,
  money,
  pixPrice,
  installmentText,
  getProduct,
  loadPersistedState,
  getCartEntries,
  getCartCount,
  getCartTotals,
  getFilteredCatalog,
  addToCart,
  updateCartItemQty,
  removeCartItem,
  toggleFavorite,
  applyCoupon,
  calculateSimulatedCep,
  placeSimulatedOrder
} from './store.js';
import { initMotionEngine, animateCartPulse } from './motion.js';

const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
  heart: '<path d="M20.4 4.9a5.2 5.2 0 0 0-7.4 0L12 5.9l-1-1a5.2 5.2 0 0 0-7.4 7.4l1 1L12 20.7l7.4-7.4 1-1a5.2 5.2 0 0 0 0-7.4Z"/>',
  bag: '<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 5-5.5 8-5.5s6.4 1.7 8 5.5"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  sliders: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="17.5" cy="17.5" r="1.5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8.2 8 9 4.6-.8 8-4 8-9V6l-8-3Z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.2"/>'
};

const HERO_SCENES = [
  {
    eyebrow: 'Coleção Performance · Drop 01',
    title: 'Ritmo que atravessa o <em>dia</em>.',
    sub: 'Tênis leves, hidratação térmica e equipamentos de treino pensados para quem corre cedo e vive em movimento.',
    primaryLabel: 'Explorar Esportes',
    primaryGroup: 'Esportes',
    secondaryLabel: 'Ver lançamentos',
    secondaryGroup: 'Lançamento'
  },
  {
    eyebrow: 'Universo Infantil · Ateliê Livre',
    title: 'Brincar longe das <em>telas</em>.',
    sub: 'Madeira reflorestada, linho natural e bikes de equilíbrio que acompanham cada fase da descoberta.',
    primaryLabel: 'Explorar Infantil',
    primaryGroup: 'Infantil',
    secondaryLabel: 'Ver mais vendidos',
    secondaryGroup: 'Mais vendido'
  }
];

const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

let toastTimer = null;
let heroInterval = null;
let activeLookIndex = 0;
let activeHotspotId = LOOKS[0].hotspots[0].productId;
let lenisInstance = null;

function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function scrollToElement(selector) {
  const target = $(selector);
  if (!target) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -76 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   Hero 100vh Scene Switcher
   ========================================================================== */

function setHeroScene(index) {
  state.heroSlide = index % HERO_SCENES.length;
  const scene = HERO_SCENES[state.heroSlide];

  $$('.hero-slide-img').forEach((img, i) => img.classList.toggle('active', i === state.heroSlide));
  $$('.scene-card').forEach((card, i) => {
    card.classList.remove('active');
    if (i === state.heroSlide) {
      void card.offsetWidth; // restart progress bar
      card.classList.add('active');
    }
  });

  $('#heroEyebrow').textContent = scene.eyebrow;
  $('#heroTitle').innerHTML = scene.title;
  $('#heroSub').textContent = scene.sub;

  const pBtn = $('#heroPrimaryCta');
  pBtn.dataset.goGroup = scene.primaryGroup;
  pBtn.innerHTML = `${scene.primaryLabel} ${icon('arrow')}`;

  const sBtn = $('#heroSecondaryCta');
  sBtn.dataset.goGroup = scene.secondaryGroup;
  sBtn.textContent = scene.secondaryLabel;
}

function startHeroAutoplay() {
  clearInterval(heroInterval);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  heroInterval = setInterval(() => setHeroScene(state.heroSlide + 1), 6600);
}

/* ==========================================================================
   Mega-Menu Rendering & Control
   ========================================================================== */

let activeMega = null;

function renderMegaMenu(dept) {
  const menu = $('#megaMenu');
  const header = $('.site-header');
  if (!menu) return;

  if (!dept) {
    activeMega = null;
    menu.classList.remove('open');
    header?.classList.remove('mega-open');
    return;
  }

  activeMega = dept;
  const cats = CATEGORIES.filter((c) => c.group === dept);
  const featured = CATALOG.filter((p) => p.group === dept).slice(0, 2);

  menu.innerHTML = `
    <div class="container mega-grid">
      <div class="mega-col">
        <h3>Por modalidade · ${dept}</h3>
        <div class="mega-links">
          <button data-mega-group="${dept}">
            Ver tudo em ${dept}
            <span>${CATALOG.filter((p) => p.group === dept).length}</span>
          </button>
          ${cats
            .map(
              (c) => `
            <button data-mega-cat="${c.id}" data-mega-group="${dept}">
              ${c.label}
              <span>${CATALOG.filter((p) => p.category === c.id).length}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="mega-col">
        <h3>Seleções rápidas</h3>
        <div class="mega-links">
          <button data-mega-group="Lançamento">Lançamentos <span>${CATALOG.filter((p) => p.badge === 'Lançamento').length}</span></button>
          <button data-mega-group="Mais vendido">Mais vendidos <span>${CATALOG.filter((p) => p.badge === 'Mais vendido').length}</span></button>
          <button data-mega-deals="true">Ofertas ativas <span>${CATALOG.filter((p) => p.oldPrice).length}</span></button>
        </div>
      </div>

      <div class="mega-col">
        <h3>Destaques ${dept}</h3>
        <div class="mega-featured">
          ${featured
            .map(
              (p) => `
            <button class="mega-card" data-detail="${p.id}">
              <img src="${p.img}" alt="${p.name}" width="72" height="72" loading="lazy">
              <div>
                <strong>${p.name}</strong>
                <span>${p.spec}</span>
                <em>${money(p.price)}</em>
              </div>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  menu.classList.add('open');
  header?.classList.add('mega-open');
}

/* ==========================================================================
   Reusable Product Card Template (with Hover Quick-Size Selector)
   ========================================================================== */

function productCardHtml(p) {
  const isFav = state.favs.includes(p.id);
  const badgeClass = p.badge === 'Lançamento' ? 'new' : p.oldPrice ? 'deal' : '';
  const quickSizes = p.variants.slice(0, 6);

  return `
    <article class="product-card">
      <div class="product-media">
        ${p.badge ? `<span class="product-badge ${badgeClass}">${p.badge}</span>` : ''}

        <button
          class="product-fav ${isFav ? 'active' : ''}"
          data-fav="${p.id}"
          aria-label="${isFav ? 'Remover dos' : 'Salvar nos'} favoritos: ${p.name}"
          aria-pressed="${isFav}"
        >${icon('heart')}</button>

        <button class="product-media-btn" data-detail="${p.id}" aria-label="Ver detalhes de ${p.name}">
          <img src="${p.img}" alt="${p.name}" loading="lazy" width="480" height="540">
        </button>

        <div class="quick-size-tray" aria-label="Compra rápida por ${p.variantLabel}">
          <div class="quick-size-head">
            <span>Compra rápida</span>
            <span>${p.variantLabel}</span>
          </div>
          <div class="quick-size-grid">
            ${quickSizes
              .map(
                (v) => `
              <button class="qsize-btn" data-quick-add="${p.id}" data-quick-variant="${v}" title="Adicionar ${v}">
                ${v.split(' ')[0]}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="product-info">
        <div class="product-meta-top">
          <span>${p.group} · ${p.type}</span>
          <span class="product-rating"><span class="star">★</span> ${p.rating.toFixed(1)} (${p.reviewsCount})</span>
        </div>

        <button class="product-name" data-detail="${p.id}">${p.name}</button>
        <div class="product-spec">${p.spec}</div>

        <div class="swatches-row" aria-label="Cores disponíveis">
          ${p.colors.map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('')}
        </div>

        <div class="product-price-block">
          <div>
            <div class="price-main-row">
              <span class="price-current">${money(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ''}
            </div>
            <div class="price-pix">${money(pixPrice(p.price))} no Pix (5% off)</div>
            <div class="price-installment">${installmentText(p.price)}</div>
          </div>

          <button class="mobile-quick-add" data-quick-add="${p.id}" aria-label="Adicionar ${p.name} à sacola">
            ${icon('plus')}
          </button>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   Render Categories, Drops Carousel, Catalog & Shop The Look
   ========================================================================== */

function renderCategories() {
  const rail = $('#categoriesRail');
  if (!rail) return;
  rail.innerHTML = CATEGORIES.map((c) => {
    const count = CATALOG.filter((p) => p.category === c.id).length;
    const isActive = state.category === c.id;
    return `
      <button class="cat-tile ${isActive ? 'active' : ''}" data-cat="${c.id}">
        <span class="cat-tile-group">${c.group} · ${count} itens</span>
        <strong>${c.label}</strong>
        <span>${c.subtitle}</span>
      </button>
    `;
  }).join('');
}

function renderDrops() {
  const track = $('#dropsTrack');
  if (!track) return;
  const featured = CATALOG.filter((p) => p.badge === 'Lançamento' || p.badge === 'Mais vendido');
  track.innerHTML = featured.map(productCardHtml).join('');
}

function renderCatalog() {
  const grid = $('#products');
  if (!grid) return;

  const list = getFilteredCatalog();
  const titles = {
    Todos: 'Catálogo completo.',
    Esportes: 'Esportes & Performance.',
    Infantil: 'Universo Infantil.',
    Lançamento: 'Novos lançamentos.',
    'Mais vendido': 'Os mais desejados.',
    Favoritos: 'Sua seleção salva.'
  };

  $('#catalogTitle').textContent = titles[state.group] || titles.Todos;
  $('#resultsCount').textContent = `${list.length} ${list.length === 1 ? 'produto' : 'produtos'}`;

  $$('[data-filter-group]').forEach((btn) => {
    const active = btn.dataset.filterGroup === state.group;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  // Active filter chips
  const chips = [];
  if (state.category !== 'Todas') chips.push(`<span class="active-chip">Categoria: ${state.category}</span>`);
  if (state.maxPrice < 500) chips.push(`<span class="active-chip">Até ${money(state.maxPrice)}</span>`);
  if (state.onlyDeals) chips.push(`<span class="active-chip">Somente ofertas</span>`);
  if (state.query) chips.push(`<span class="active-chip">Busca: “${state.query}”</span>`);

  const activeBar = $('#activeFiltersBar');
  if (activeBar) {
    activeBar.innerHTML = chips.length
      ? `${chips.join('')} <button class="clear-filters-btn" data-reset-filters>Limpar filtros</button>`
      : '';
  }

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Nenhum produto com esses filtros.</h3>
        <p>Ajuste a faixa de preço, limpe os filtros ativos ou explore todas as coleções.</p>
        <button class="btn btn--primary" data-reset-filters>Mostrar todos os 16 produtos</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(productCardHtml).join('');
}

function renderLookbook() {
  const look = LOOKS[activeLookIndex];
  const stage = $('#lookStage');
  if (!stage) return;

  $$('[data-look-tab]').forEach((btn, i) => btn.classList.toggle('active', i === activeLookIndex));

  stage.innerHTML = `
    <div class="look-canvas">
      <img src="${look.img}" alt="${look.alt}" width="900" height="640" loading="lazy">
      ${look.hotspots
        .map(
          (h) => `
        <button
          class="hotspot ${h.productId === activeHotspotId ? 'active' : ''}"
          style="left:${h.x}%;top:${h.y}%;"
          data-hotspot="${h.productId}"
          aria-label="Ver ${h.label} no look"
          title="${h.label}"
        >${icon('plus')}</button>
      `
        )
        .join('')}
    </div>

    <div class="look-sidebar">
      <div>
        <div class="kicker">${look.kicker}</div>
        <h3>${look.title}</h3>
        <p>${look.subtitle}</p>
      </div>

      <div class="look-items-list">
        ${look.hotspots
          .map((h) => {
            const p = getProduct(h.productId);
            if (!p) return '';
            return `
              <div class="look-item-card ${p.id === activeHotspotId ? 'active' : ''}">
                <img src="${p.img}" alt="${p.name}" width="64" height="64" loading="lazy">
                <div>
                  <button style="text-align:left" data-detail="${p.id}"><strong>${p.name}</strong></button>
                  <span>${money(p.price)} · ${money(pixPrice(p.price))} no Pix</span>
                </div>
                <button class="look-add-btn" data-quick-add="${p.id}">+ Sacola</button>
              </div>
            `;
          })
          .join('')}
      </div>

      <button class="btn btn--primary btn--full" data-add-look="${look.id}">
        Adicionar look completo (${look.hotspots.length} itens) ${icon('bag')}
      </button>
    </div>
  `;
}

function updateHeaderCounters() {
  const cartTotal = getCartCount();
  const favTotal = state.favs.length;
  const orderTotal = state.orders.length;

  const cBadge = $('#cartCount');
  if (cBadge) {
    cBadge.textContent = cartTotal;
    cBadge.dataset.empty = cartTotal === 0 ? 'true' : 'false';
  }
  const fBadge = $('#favCount');
  if (fBadge) {
    fBadge.textContent = favTotal;
    fBadge.dataset.empty = favTotal === 0 ? 'true' : 'false';
  }
  const oBadge = $('#ordersCount');
  if (oBadge) {
    oBadge.textContent = orderTotal;
    oBadge.dataset.empty = orderTotal === 0 ? 'true' : 'false';
  }
  const favPill = $('#favPillCount');
  if (favPill) favPill.textContent = favTotal > 0 ? favTotal : '';
}

/* ==========================================================================
   Overlays: PDP Modal, Filter Drawer, Bag Drawer, Search & Orders
   ========================================================================== */

function openOverlay(html, mode = 'modal') {
  renderMegaMenu(null);
  const ov = $('#overlay');
  if (!ov) return;
  if (!ov.classList.contains('open')) state.returnFocus = document.activeElement;

  ov.className = 'overlay open';
  if (mode === 'drawer-right') ov.classList.add('drawer-right');
  if (mode === 'drawer-left') ov.classList.add('drawer-left');
  if (mode === 'search-top') ov.classList.add('search-top');

  ov.setAttribute('aria-hidden', 'false');
  ov.innerHTML = html;
  document.body.style.overflow = 'hidden';
  lenisInstance?.stop();

  const firstFocus = ov.querySelector('input, button');
  firstFocus?.focus();
}

function closeOverlay() {
  const ov = $('#overlay');
  if (!ov || !ov.classList.contains('open')) return;
  ov.className = 'overlay';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '';
  document.body.style.overflow = '';
  lenisInstance?.start();
  state.returnFocus?.focus();
  state.returnFocus = null;
}

/* Complete PDP Modal (Gallery Zoom, Colors, Sizes, Guide, CEP, Specs, Reviews, Related) */
function openPdp(id) {
  const p = getProduct(id);
  if (!p) return;

  state.activeDetail = {
    id: p.id,
    variant: p.defaultVariant,
    color: p.colors[0]?.name || 'Padrão'
  };
  state.cepResult = null;
  const isFav = state.favs.includes(p.id);
  const related = (p.relatedIds || []).map(getProduct).filter(Boolean);

  openOverlay(
    `
    <section class="pdp-dialog" role="dialog" aria-modal="true" aria-label="${p.name}">
      <button class="modal-close" data-close aria-label="Fechar detalhes">${icon('close')}</button>

      <div class="pdp-grid">
        <div class="pdp-gallery" id="pdpGallery" title="Clique para ampliar">
          <img src="${p.img}" alt="${p.name}" id="pdpZoomImg" width="640" height="720" loading="lazy">
          <span class="pdp-zoom-hint">Clique para ampliar</span>
        </div>

        <div class="pdp-body">
          <div class="product-meta-top">
            <span class="kicker" style="margin:0">${p.group} / ${p.category} · ${p.sku}</span>
            <span class="product-rating"><span class="star">★</span> ${p.rating.toFixed(1)} (${p.reviewsCount} avaliações)</span>
          </div>

          <h2 class="pdp-title">${p.name}</h2>

          <div class="pdp-pricing">
            <div class="pdp-price-row">
              <span class="pdp-price-main">${money(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ''}
            </div>
            <div class="pdp-pix-line">${money(pixPrice(p.price))} à vista no Pix (5% de desconto)</div>
            <div class="pdp-inst-line">ou ${installmentText(p.price)} · <strong style="color:var(--accent-pine)">${p.stockNote}</strong></div>
          </div>

          <p style="font-size:13.5px;color:var(--ink-secondary);line-height:1.6;">${p.desc}</p>

          ${
            p.colors.length
              ? `
            <div>
              <div class="variant-header">
                <span class="variant-label">Cor: <strong id="pdpColorText">${state.activeDetail.color}</strong></span>
              </div>
              <div class="variant-list">
                ${p.colors
                  .map(
                    (c, i) => `
                  <button class="color-chip ${i === 0 ? 'active' : ''}" data-pdp-color="${c.name}">
                    <span class="swatch-dot" style="background:${c.hex}"></span>
                    ${c.name}
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <div>
            <div class="variant-header">
              <span class="variant-label">${p.variantLabel}: <strong id="pdpVariantText">${state.activeDetail.variant}</strong></span>
              <button class="size-guide-btn" id="toggleSizeGuide">Guia de medidas &amp; idade</button>
            </div>
            <div class="size-guide-box" id="sizeGuideBox" hidden>
              ${
                p.group === 'Esportes'
                  ? 'Modelagem fiel ao padrão brasileiro. Para corrida longa, prefira 1 número acima se gostar de folga extra nos dedos.'
                  : 'Faixas etárias recomendadas com foco em autonomia e segurança. Todos os materiais infantis são livres de BPA e tintas tóxicas.'
              }
            </div>
            <div class="variant-list" role="radiogroup" aria-label="${p.variantLabel}">
              ${p.variants
                .map(
                  (v) => `
                <button
                  class="variant-chip ${v === p.defaultVariant ? 'active' : ''}"
                  data-pdp-variant="${v}"
                  role="radio"
                  aria-checked="${v === p.defaultVariant}"
                >${v}</button>
              `
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex;gap:10px;margin-top:4px;">
            <button class="btn btn--primary btn--full" data-pdp-add="${p.id}">
              Adicionar à sacola ${icon('bag')}
            </button>
            <button
              class="circle-nav ${isFav ? 'active' : ''}"
              style="width:48px;height:48px;flex-shrink:0;${isFav ? 'color:var(--accent-clay);border-color:var(--accent-clay);' : ''}"
              data-fav-pdp="${p.id}"
              aria-label="Favoritar ${p.name}"
            >${icon('heart')}</button>
          </div>

          <!-- CEP Shipping Calculator -->
          <div class="cep-box">
            <span class="variant-label">Calcular prazo e frete</span>
            <form class="cep-form" id="cepForm">
              <input id="cepInput" type="text" inputmode="numeric" maxlength="9" placeholder="00000-000" aria-label="Digite seu CEP">
              <button type="submit">Calcular</button>
            </form>
            <div class="cep-results" id="cepResults"></div>
          </div>

          <!-- Technical Accordion -->
          <div class="pdp-accordion">
            <details open>
              <summary>Especificações &amp; Materiais</summary>
              <table class="specs-table">
                ${p.specsTable.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
              </table>
            </details>
            <details>
              <summary>Avaliações verificadas (${p.reviewsCount})</summary>
              <div style="margin-top:8px;">
                ${p.reviews
                  .map(
                    (r) => `
                  <div class="review-card">
                    <header>
                      <strong>${r.author} <span style="color:var(--accent-clay)">${'★'.repeat(r.rating)}</span></strong>
                      <span style="color:var(--ink-tertiary)">${r.date}</span>
                    </header>
                    <p style="color:var(--ink-secondary)">${r.text}</p>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </details>
          </div>
        </div>
      </div>

      ${
        related.length
          ? `
        <div class="pdp-related">
          <h3>Combine o movimento</h3>
          <div class="related-row">
            ${related
              .map(
                (r) => `
              <button class="related-mini" data-detail="${r.id}">
                <img src="${r.img}" alt="${r.name}" width="56" height="56" loading="lazy">
                <div>
                  <strong>${r.name}</strong>
                  <span>${money(r.price)}</span>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }
    </section>
    `,
    'modal'
  );

  // Interactive Zoom
  const gallery = $('#pdpGallery');
  const zoomImg = $('#pdpZoomImg');
  gallery?.addEventListener('click', () => gallery.classList.toggle('zoomed'));
  gallery?.addEventListener('mousemove', (e) => {
    if (!gallery.classList.contains('zoomed')) return;
    const rect = gallery.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    zoomImg.style.transformOrigin = `${x}% ${y}%`;
  });

  // Size guide toggle
  $('#toggleSizeGuide')?.addEventListener('click', () => {
    const box = $('#sizeGuideBox');
    if (box) box.hidden = !box.hidden;
  });

  // CEP form submit
  $('#cepForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = calculateSimulatedCep($('#cepInput')?.value, p.price);
    const out = $('#cepResults');
    if (!out) return;
    if (!res.ok) {
      out.innerHTML = `<span style="color:var(--accent-clay)">${res.message}</span>`;
      return;
    }
    out.innerHTML = res.options
      .map(
        (opt) => `
      <div class="cep-option">
        <span><strong>${opt.name}</strong> · ${opt.eta}</span>
        <strong>${opt.price === 0 ? '<span style="color:var(--accent-success)">Grátis</span>' : money(opt.price)}</strong>
      </div>
    `
      )
      .join('');
  });
}

/* Faceted Filter Drawer */
function openFilterDrawer() {
  openOverlay(
    `
    <section class="drawer-panel" role="dialog" aria-modal="true" aria-label="Filtros do catálogo">
      <div class="drawer-header">
        <h2>Filtros</h2>
        <button class="icon-btn" data-close aria-label="Fechar filtros">${icon('close')}</button>
      </div>
      <div class="drawer-body" style="display:flex;flex-direction:column;gap:24px;">
        <div>
          <span class="variant-label" style="display:block;margin-bottom:10px;">Modalidade / Fase</span>
          <div class="variant-list">
            <button class="variant-chip ${state.category === 'Todas' ? 'active' : ''}" data-drawer-cat="Todas">Todas</button>
            ${CATEGORIES.map(
              (c) => `
              <button class="variant-chip ${state.category === c.id ? 'active' : ''}" data-drawer-cat="${c.id}">${c.label}</button>
            `
            ).join('')}
          </div>
        </div>

        <div>
          <div class="variant-header">
            <span class="variant-label">Preço máximo</span>
            <strong id="priceSliderLabel">${money(state.maxPrice)}</strong>
          </div>
          <input id="priceSlider" type="range" min="70" max="500" step="10" value="${state.maxPrice}" style="width:100%;accent-color:var(--accent-pine);">
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-tertiary);margin-top:4px;">
            <span>R$ 70</span><span>R$ 500</span>
          </div>
        </div>

        <label style="display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;cursor:pointer;">
          <input id="onlyDealsCheck" type="checkbox" ${state.onlyDeals ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--accent-pine);">
          Mostrar somente produtos em oferta
        </label>
      </div>
      <div class="drawer-footer">
        <button class="btn btn--primary btn--full" data-close>Ver ${getFilteredCatalog().length} resultados</button>
        <button class="btn btn--ghost btn--full" data-reset-filters>Limpar filtros</button>
      </div>
    </section>
    `,
    'drawer-left'
  );

  $('#priceSlider')?.addEventListener('input', (e) => {
    state.maxPrice = Number(e.target.value);
    $('#priceSliderLabel').textContent = money(state.maxPrice);
    renderCatalog();
    const applyBtn = $('.drawer-footer .btn--primary');
    if (applyBtn) applyBtn.textContent = `Ver ${getFilteredCatalog().length} resultados`;
  });

  $('#onlyDealsCheck')?.addEventListener('change', (e) => {
    state.onlyDeals = e.target.checked;
    renderCatalog();
    const applyBtn = $('.drawer-footer .btn--primary');
    if (applyBtn) applyBtn.textContent = `Ver ${getFilteredCatalog().length} resultados`;
  });
}

/* Shared Bag Drawer with Coupon (MOVA10) + Free Shipping + Cross-Sell */
function openBagDrawer() {
  const entries = getCartEntries();
  const totals = getCartTotals();
  const suggestions = CATALOG.filter((p) => !entries.some((e) => e.id === p.id)).slice(0, 2);

  openOverlay(
    `
    <section class="drawer-panel" role="dialog" aria-modal="true" aria-label="Sua sacola">
      <div class="drawer-header">
        <h2>Sacola (${getCartCount()})</h2>
        <button class="icon-btn" data-close aria-label="Fechar sacola">${icon('close')}</button>
      </div>

      ${
        entries.length
          ? `
        <div class="shipping-bar">
          ${
            totals.shippingFree
              ? `<strong>Frete grátis liberado</strong> para esta sacola.`
              : `Faltam <strong>${money(totals.remainingForFreeShipping)}</strong> para ganhar frete grátis.`
          }
          <div class="shipping-track"><div class="shipping-fill" style="width:${totals.progress}%"></div></div>
        </div>
      `
          : ''
      }

      <div class="drawer-body">
        ${
          entries.length
            ? entries
                .map(
                  (e) => `
              <div class="bag-item">
                <img src="${e.product.img}" alt="${e.product.name}" width="84" height="96" loading="lazy">
                <div>
                  <div style="display:flex;justify-content:space-between;gap:8px;">
                    <div>
                      <strong style="font-size:13.5px;display:block;">${e.product.name}</strong>
                      <span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-tertiary);">${e.variant} · ${e.color}</span>
                    </div>
                    <strong style="font-size:14px;">${money(e.product.price * e.qty)}</strong>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;">
                    <div class="qty-control">
                      <button data-dec="${e.key}" aria-label="Diminuir quantidade">−</button>
                      <span>${e.qty}</span>
                      <button data-inc="${e.key}" aria-label="Aumentar quantidade">+</button>
                    </div>
                    <button style="font-size:11.5px;color:var(--ink-tertiary);text-decoration:underline;" data-remove="${e.key}">Remover</button>
                  </div>
                </div>
              </div>
            `
                )
                .join('')
            : `
            <div class="empty-state" style="padding:36px 8px;">
              <h3>Sua sacola está vazia.</h3>
              <p>Combine itens de Esportes e Infantil no mesmo pedido.</p>
            </div>
          `
        }

        ${
          suggestions.length
            ? `
          <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--rule-subtle);">
            <span class="variant-label" style="display:block;margin-bottom:10px;">Complete seu pedido</span>
            ${suggestions
              .map(
                (s) => `
              <div style="display:flex;align-items:center;gap:12px;padding:7px 0;">
                <img src="${s.img}" alt="${s.name}" width="46" height="46" loading="lazy" style="width:46px;height:46px;object-fit:cover;border-radius:4px;">
                <div style="flex:1;min-width:0;">
                  <strong style="font-size:12.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.name}</strong>
                  <span style="font-size:12px;color:var(--ink-secondary);">${money(s.price)}</span>
                </div>
                <button class="look-add-btn" data-drawer-add="${s.id}">+ Adicionar</button>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : ''
        }
      </div>

      <div class="drawer-footer">
        ${
          entries.length
            ? `
          <form class="coupon-row" id="couponForm">
            <input id="couponInput" type="text" placeholder="Cupom (tente MOVA10)" value="${state.couponCode}" aria-label="Código de cupom">
            <button type="submit">${state.couponCode ? 'Atualizar' : 'Aplicar'}</button>
          </form>
        `
            : ''
        }

        <div class="summary-kv"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
        ${
          totals.couponDiscount > 0
            ? `<div class="summary-kv" style="color:var(--accent-success);"><span>Cupom ${state.couponCode}</span><span>− ${money(totals.couponDiscount)}</span></div>`
            : ''
        }
        <div class="summary-kv total"><span>Total no Pix (5% off)</span><span>${money(totals.afterCoupon * 0.95)}</span></div>

        <button class="btn btn--primary btn--full" ${entries.length ? `onclick="goCheckout('produto-1')"` : 'data-close'}>
          ${entries.length ? 'Finalizar pedido' : 'Continuar explorando'} ${icon('arrow')}
        </button>
      </div>
    </section>
    `,
    'drawer-right'
  );

  $('#couponForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = applyCoupon($('#couponInput')?.value);
    showToast(res.message);
    openBagDrawer();
  });
}

/* Checkout Modal (Pix vs Card) */
function openCheckoutModal() {
  const entries = getCartEntries();
  const totals = getCartTotals();

  openOverlay(
    `
    <section class="pdp-dialog" style="width:min(580px,100%);padding:34px;" role="dialog" aria-modal="true" aria-label="Checkout demonstrativo">
      <button class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">${icon('close')}</button>
      <div class="kicker">Checkout demonstrativo</div>
      <h2 class="display-h2" style="margin:6px 0 8px;">Resumo do pedido.</h2>
      <p style="font-size:13px;color:var(--ink-secondary);margin-bottom:16px;">Simulação local completa — nenhuma cobrança real será processada.</p>

      <div style="border-top:1px solid var(--rule-subtle);margin-bottom:16px;">
        ${entries
          .map(
            (e) => `
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--rule-subtle);font-size:13.5px;">
            <span>${e.qty} × ${e.product.name} <small style="color:var(--ink-tertiary)">(${e.variant})</small></span>
            <strong>${money(e.product.price * e.qty)}</strong>
          </div>
        `
          )
          .join('')}
      </div>

      <span class="variant-label">Forma de pagamento</span>
      <div class="pay-toggle">
        <button class="pay-option ${state.paymentMethod === 'pix' ? 'active' : ''}" data-pay="pix">
          <strong>Pix · 5% off</strong>
          <span>${money(totals.afterCoupon * 0.95)} à vista</span>
        </button>
        <button class="pay-option ${state.paymentMethod === 'card' ? 'active' : ''}" data-pay="card">
          <strong>Cartão de crédito</strong>
          <span>${installmentText(totals.afterCoupon)}</span>
        </button>
      </div>

      <div class="summary-kv" style="margin-bottom:4px;"><span>Frete</span><strong>${totals.shippingFree ? 'Grátis' : 'A calcular'}</strong></div>
      ${totals.couponDiscount > 0 ? `<div class="summary-kv" style="color:var(--accent-success);"><span>Cupom ${state.couponCode}</span><span>− ${money(totals.couponDiscount)}</span></div>` : ''}
      <div class="summary-kv total" style="margin:10px 0 20px;"><span>Total final</span><span>${money(totals.total)}</span></div>

      <button class="btn btn--primary btn--full" onclick="goCheckout('produto-1')">
        Confirmar pedido demonstrativo ${icon('arrow')}
      </button>
    </section>
    `,
    'modal'
  );
}

function openOrdersModal() {
  openOverlay(
    `
    <section class="pdp-dialog" style="width:min(560px,100%);padding:34px;" role="dialog" aria-modal="true" aria-label="Meus pedidos">
      <button class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">${icon('close')}</button>
      <div class="kicker">Histórico local</div>
      <h2 class="display-h2" style="margin:6px 0 14px;">Meus pedidos.</h2>
      ${
        state.orders.length
          ? state.orders
              .map(
                (o) => `
            <div style="padding:14px;border-radius:6px;background:var(--bg-canvas);border:1px solid var(--rule-subtle);margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;margin-bottom:6px;">
                <strong>REF. ${o.code}</strong>
                <span>${o.date} · ${o.paymentMethod.toUpperCase()}</span>
              </div>
              <div style="font-size:13px;color:var(--ink-secondary);margin-bottom:6px;">
                ${o.items.map((i) => `${i.qty}× ${i.name} (${i.variant})`).join(' · ')}
              </div>
              <strong style="font-size:14px;color:var(--accent-pine);">Total: ${money(o.total)}</strong>
            </div>
          `
              )
              .join('')
          : `<p style="color:var(--ink-secondary);font-size:14px;">Nenhum pedido simulado ainda. Adicione itens à sacola para testar o fluxo completo.</p>`
      }
    </section>
    `,
    'modal'
  );
}

/* Command Search Overlay */
function openSearchOverlay() {
  openOverlay(
    `
    <section class="search-dialog" role="dialog" aria-modal="true" aria-label="Buscar na loja">
      <div class="search-input-row">
        ${icon('search')}
        <input id="cmdSearchInput" type="search" placeholder="Busque por tênis, bola, bicicleta, mochila, yoga..." value="${state.query}" autocomplete="off">
        <button class="icon-btn" data-close aria-label="Fechar busca">${icon('close')}</button>
      </div>
      <div class="search-results" id="cmdSearchResults"></div>
    </section>
    `,
    'search-top'
  );

  const renderHits = (q) => {
    const matches = getFilteredCatalog({ group: 'Todos', category: 'Todas', maxPrice: 500, onlyDeals: false, query: q });
    const box = $('#cmdSearchResults');
    if (!box) return;
    if (!matches.length) {
      box.innerHTML = `<p style="padding:20px;text-align:center;color:var(--ink-secondary);font-size:14px;">Nenhum produto encontrado para “${q}”.</p>`;
      return;
    }
    box.innerHTML = matches
      .slice(0, 8)
      .map(
        (p) => `
      <button class="search-result-item" data-detail="${p.id}">
        <img src="${p.img}" alt="${p.name}" width="52" height="52" loading="lazy">
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:14px;">${p.name}</strong>
          <span style="font-size:12px;color:var(--ink-secondary);">${p.group} · ${p.category} · ★ ${p.rating.toFixed(1)}</span>
        </div>
        <strong style="font-size:14px;font-variant-numeric:tabular-nums;">${money(p.price)}</strong>
      </button>
    `
      )
      .join('');
  };

  renderHits(state.query);
  $('#cmdSearchInput')?.addEventListener('input', (e) => {
    state.query = e.target.value;
    const inline = $('#inlineSearch');
    if (inline) inline.value = state.query;
    renderHits(state.query);
    renderCatalog();
  });
}

/* ==========================================================================
   Event Wiring & Boot
   ========================================================================== */

function resetAllFilters() {
  state.group = 'Todos';
  state.category = 'Todas';
  state.maxPrice = 500;
  state.onlyDeals = false;
  state.query = '';
  const inline = $('#inlineSearch');
  if (inline) inline.value = '';
  renderCategories();
  renderCatalog();
}

function bindEvents() {
  // Header scroll solid transition
  const header = $('.site-header');
  const syncHeader = () => {
    header?.classList.toggle('solid', window.scrollY > 40);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Mega-menu hover intent & close on leave
  let megaTimeout = null;
  $$('[data-mega-trigger]').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      clearTimeout(megaTimeout);
      renderMegaMenu(btn.dataset.megaTrigger);
    });
    btn.addEventListener('click', () => {
      const dept = btn.dataset.megaTrigger;
      if (activeMega === dept) {
        renderMegaMenu(null);
        state.group = dept;
        state.category = 'Todas';
        renderCategories();
        renderCatalog();
        scrollToElement('#catalogo');
      } else {
        renderMegaMenu(dept);
      }
    });
  });

  const closeMegaDelayed = () => {
    megaTimeout = setTimeout(() => renderMegaMenu(null), 220);
  };

  header?.addEventListener('mouseleave', closeMegaDelayed);
  $('#megaMenu')?.addEventListener('mouseenter', () => clearTimeout(megaTimeout));
  $('#megaMenu')?.addEventListener('mouseleave', closeMegaDelayed);

  // Global click delegation
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;

    if (d.scene !== undefined) {
      setHeroScene(Number(d.scene));
      startHeroAutoplay();
      return;
    }

    if (d.goGroup) {
      renderMegaMenu(null);
      if (btn.closest('#overlay')) closeOverlay();
      state.group = d.goGroup;
      state.category = 'Todas';
      renderCategories();
      renderCatalog();
      scrollToElement('#catalogo');
      return;
    }

    if (d.megaGroup || d.megaCat || d.megaDeals) {
      renderMegaMenu(null);
      state.group = d.megaGroup || 'Todos';
      state.category = d.megaCat || 'Todas';
      state.onlyDeals = Boolean(d.megaDeals);
      renderCategories();
      renderCatalog();
      scrollToElement('#catalogo');
      return;
    }

    if (d.cat) {
      state.category = state.category === d.cat ? 'Todas' : d.cat;
      state.group = 'Todos';
      renderCategories();
      renderCatalog();
      scrollToElement('#catalogo');
      return;
    }

    if (d.drawerCat) {
      state.category = d.drawerCat;
      renderCategories();
      renderCatalog();
      openFilterDrawer();
      return;
    }

    if (d.filterGroup) {
      state.group = d.filterGroup;
      renderCatalog();
      return;
    }

    if ('resetFilters' in d) {
      resetAllFilters();
      if (btn.closest('#overlay')) closeOverlay();
      return;
    }

    if (d.lookTab !== undefined) {
      activeLookIndex = Number(d.lookTab);
      activeHotspotId = LOOKS[activeLookIndex].hotspots[0].productId;
      renderLookbook();
      return;
    }

    if (d.hotspot) {
      activeHotspotId = Number(d.hotspot);
      renderLookbook();
      return;
    }

    if (d.addLook) {
      const look = LOOKS.find((l) => l.id === d.addLook);
      if (look) {
        look.hotspots.forEach((h) => addToCart(h.productId));
        updateHeaderCounters();
        animateCartPulse();
        openBagDrawer();
      }
      return;
    }

    if (d.quickAdd) {
      const added = addToCart(d.quickAdd, d.quickVariant || null);
      if (added) {
        updateHeaderCounters();
        animateCartPulse();
        showToast(`${added.product.name} (${added.variant}) adicionado à sacola.`);
      }
      return;
    }

    if (d.drawerAdd) {
      addToCart(d.drawerAdd);
      updateHeaderCounters();
      animateCartPulse();
      openBagDrawer();
      return;
    }

    if (d.fav) {
      const added = toggleFavorite(d.fav);
      updateHeaderCounters();
      renderCatalog();
      renderDrops();
      showToast(added ? 'Salvo nos favoritos.' : 'Removido dos favoritos.');
      return;
    }

    if (d.favPdp) {
      const added = toggleFavorite(d.favPdp);
      updateHeaderCounters();
      renderCatalog();
      renderDrops();
      openPdp(d.favPdp);
      showToast(added ? 'Salvo nos favoritos.' : 'Removido dos favoritos.');
      return;
    }

    if (d.pdpVariant) {
      state.activeDetail.variant = d.pdpVariant;
      const lbl = $('#pdpVariantText');
      if (lbl) lbl.textContent = d.pdpVariant;
      $$('[data-pdp-variant]').forEach((c) => {
        const active = c.dataset.pdpVariant === d.pdpVariant;
        c.classList.toggle('active', active);
        c.setAttribute('aria-checked', String(active));
      });
      return;
    }

    if (d.pdpColor) {
      state.activeDetail.color = d.pdpColor;
      const lbl = $('#pdpColorText');
      if (lbl) lbl.textContent = d.pdpColor;
      $$('[data-pdp-color]').forEach((c) => c.classList.toggle('active', c.dataset.pdpColor === d.pdpColor));
      return;
    }

    if (d.pdpAdd) {
      addToCart(d.pdpAdd, state.activeDetail.variant, state.activeDetail.color);
      updateHeaderCounters();
      animateCartPulse();
      openBagDrawer();
      return;
    }

    if (d.detail) {
      openPdp(d.detail);
      return;
    }

    if (d.inc) {
      updateCartItemQty(d.inc, 1);
      updateHeaderCounters();
      openBagDrawer();
      return;
    }

    if (d.dec) {
      updateCartItemQty(d.dec, -1);
      updateHeaderCounters();
      openBagDrawer();
      return;
    }

    if (d.remove) {
      removeCartItem(d.remove);
      updateHeaderCounters();
      openBagDrawer();
      return;
    }

    if (d.pay) {
      state.paymentMethod = d.pay;
      openCheckoutModal();
      return;
    }

    if ('checkout' in d) {
      openCheckoutModal();
      return;
    }

    if ('confirmOrder' in d) {
      const order = placeSimulatedOrder();
      updateHeaderCounters();
      if (order) {
        openOverlay(
          `
          <section class="pdp-dialog" style="width:min(520px,100%);padding:40px;text-align:center;" role="dialog" aria-modal="true" aria-label="Pedido confirmado">
            <button class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">${icon('close')}</button>
            <div class="kicker">Pedido demonstrativo registrado</div>
            <h2 class="display-h2" style="margin:8px 0 12px;">Obrigado por viver o movimento.</h2>
            <div style="display:inline-block;padding:6px 14px;border-radius:4px;background:var(--bg-surface);font-family:var(--font-mono);font-size:12px;margin-bottom:14px;">REF. ${order.code}</div>
            <p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:24px;">
              Total de <strong>${money(order.total)}</strong> via ${order.paymentMethod.toUpperCase()} salvo em <strong>Meus Pedidos</strong>. Nenhuma cobrança real foi efetuada.
            </p>
            <button class="btn btn--primary btn--full" data-close>Voltar à loja</button>
          </section>
          `,
          'modal'
        );
      }
      return;
    }

    if ('close' in d) {
      closeOverlay();
    }
  });

  // Drops carousel arrows
  $('#dropsPrev')?.addEventListener('click', () => {
    $('#dropsTrack')?.scrollBy({ left: -320, behavior: 'smooth' });
  });
  $('#dropsNext')?.addEventListener('click', () => {
    $('#dropsTrack')?.scrollBy({ left: 320, behavior: 'smooth' });
  });

  // Inline search & sort
  $('#inlineSearch')?.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalog();
  });
  $('#sort')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  // Buttons
  $('#searchBtn')?.addEventListener('click', openSearchOverlay);
  $('#cartBtn')?.addEventListener('click', openBagDrawer);
  $('#ordersBtn')?.addEventListener('click', openOrdersModal);
  $('#filterDrawerBtn')?.addEventListener('click', openFilterDrawer);
  $('#favBtn')?.addEventListener('click', () => {
    state.group = 'Favoritos';
    renderCatalog();
    scrollToElement('#catalogo');
  });

  // Newsletter form
  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Inscrição confirmada. Use o cupom MOVA10 na sacola.');
  });

  // Overlay backdrop & Keyboard shortcuts
  $('#overlay')?.addEventListener('click', (e) => {
    if (e.target === $('#overlay')) closeOverlay();
  });

  document.addEventListener('keydown', (e) => {
    const ov = $('#overlay');
    const isOpen = ov?.classList.contains('open');

    if (e.key === 'Escape') {
      if (activeMega) renderMegaMenu(null);
      if (isOpen) closeOverlay();
      return;
    }

    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !isOpen && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))) {
      e.preventDefault();
      openSearchOverlay();
      return;
    }

    if (e.key === 'Tab' && isOpen) {
      const focusables = $$('button:not([disabled]), a[href], input, select', ov);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

function init() {
  $$('[data-icon]').forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });

  loadPersistedState();
  setHeroScene(0);
  startHeroAutoplay();
  renderCategories();
  renderDrops();
  renderCatalog();
  renderLookbook();
  updateHeaderCounters();
  bindEvents();

  const { lenis } = initMotionEngine();
  lenisInstance = lenis;
}

init();
