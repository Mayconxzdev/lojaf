/* Stylecompany Flagship Storefront Engine — Powered by window.STORE (content/site.json) */
(function () {
  var S = window.STORE || {};
  var PRODUCTS = Array.isArray(S.products) ? S.products : [];
  var FREE_SHIPPING = Number(S.freeShippingFrom) > 0 ? Number(S.freeShippingFrom) : 250;
  var MAX_INST = Number(S.installmentMax) > 0 ? Number(S.installmentMax) : 6;
  var PIX_RATE = 0.05;

  var COUPONS = {
    STYLE10: { rate: 0.1, label: "10% OFF Stylecompany" },
    MOVA10: { rate: 0.1, label: "10% OFF na primeira compra" },
    BEMVINDO: { rate: 0.1, label: "10% OFF de boas-vindas" }
  };

  var CATEGORIES = [
    { id: "Corrida", group: "Esportes", label: "Corrida", subtitle: "Leveza e ritmo" },
    { id: "Treino", group: "Esportes", label: "Treino & Força", subtitle: "Mobilidade e casa" },
    { id: "Quadra", group: "Esportes", label: "Quadra & Campo", subtitle: "Futebol e basquete" },
    { id: "Brincar", group: "Infantil", label: "Brincar Criativo", subtitle: "Madeira e linho" },
    { id: "Mobilidade", group: "Infantil", label: "Rodas & Parque", subtitle: "Equilíbrio ao ar livre" },
    { id: "Passeio", group: "Infantil", label: "Passeio & Escola", subtitle: "Rotina diária" }
  ];

  var LOOKS = [
    {
      id: "look-pista",
      kicker: "Look 01 · Performance Matinal",
      title: "Ritmo leve antes das sete.",
      subtitle: "Combinação de rodagem diária pensada para transitar da pista de atletismo ao café sem trocar de equipamento.",
      img: "/assets/esporte.webp",
      alt: "Atleta correndo em pista de atletismo ao amanhecer",
      hotspots: [
        { productId: "tenis-corrida-pista-01", x: 70, y: 84, label: "Tênis de Corrida Pista 01" },
        { productId: "bone-running-aero-ultraleve", x: 64, y: 12, label: "Boné Running Aero" },
        { productId: "garrafa-termica-inox-750ml", x: 35, y: 58, label: "Garrafa Térmica 750 ml" }
      ]
    },
    {
      id: "look-casa",
      kicker: "Look 02 · Tarde de Descoberta",
      title: "Construir fora das telas.",
      subtitle: "Madeira maciça reflorestada, formas orgânicas e tecidos naturais feitos para atravessar gerações.",
      img: "/assets/brincar.webp",
      alt: "Crianças construindo com blocos de madeira no tapete",
      hotspots: [
        { productId: "blocos-montar-madeira", x: 47, y: 66, label: "Blocos de Montar em Madeira" },
        { productId: "arcos-montanhas-montessori", x: 26, y: 76, label: "Arcos & Montanhas Montessori" },
        { productId: "raposa-pelucia-boucle", x: 78, y: 42, label: "Raposa de Pelúcia Bouclé" }
      ]
    }
  ];

  var HERO_SCENES = [
    {
      eyebrow: "Coleção Performance · Drop 01",
      title: "Ritmo que atravessa o <em>dia</em>.",
      sub: "Tênis leves, hidratação térmica e equipamentos de treino pensados para quem corre cedo e vive em movimento.",
      primaryLabel: "Explorar Esportes",
      primaryGroup: "Esportes",
      secondaryLabel: "Ver lançamentos",
      secondaryGroup: "Lançamento"
    },
    {
      eyebrow: "Universo Infantil · Ateliê Livre",
      title: "Brincar longe das <em>telas</em>.",
      sub: "Madeira reflorestada, linho natural e bicicletas de equilíbrio que acompanham cada fase da descoberta.",
      primaryLabel: "Explorar Infantil",
      primaryGroup: "Infantil",
      secondaryLabel: "Ver mais vendidos",
      secondaryGroup: "Mais vendido"
    }
  ];

  var ICONS = {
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
    starFilled: '<path d="m10 1.6 2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.5l-5.1 2.7 1-5.6-4.1-4 5.7-.8L10 1.6z"/>'
  };

  function icon(name) {
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function starSvg() {
    return '<svg viewBox="0 0 20 20" aria-hidden="true">' + ICONS.starFilled + "</svg>";
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function money(v) {
    var n = Number(v);
    if (!isFinite(n)) n = 0;
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }).replace(/\u00a0/g, " ");
  }
  function pixPrice(v) { return Number(v) * (1 - PIX_RATE); }
  function instText(v) { return "até " + MAX_INST + "x de " + money(Number(v) / MAX_INST) + " sem juros"; }
  function norm(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (String(PRODUCTS[i].id) === String(id)) return PRODUCTS[i];
    }
    return null;
  }

  var STORAGE_KEYS = {
    cart: "sc_v3_cart",
    favs: "sc_v3_favs",
    orders: "sc_v3_orders",
    coupon: "sc_v3_coupon"
  };

  var state = {
    group: "Todos",
    category: "Todas",
    maxPrice: 500,
    onlyDeals: false,
    query: "",
    sort: "featured",
    heroSlide: 0,
    cart: {},
    favs: [],
    orders: [],
    couponCode: "",
    paymentMethod: "pix",
    activeDetail: { id: null, variant: null, color: null, imgIdx: 0 },
    returnFocus: null
  };

  var toastTimer = null;
  var heroInterval = null;
  var activeLookIndex = 0;
  var activeHotspotId = LOOKS[0].hotspots[0].productId;
  var lenisInstance = null;
  var activeMega = null;

  function loadState() {
    try {
      var rawCart = JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || "{}");
      if (rawCart && typeof rawCart === "object") state.cart = rawCart;
      var rawFavs = JSON.parse(localStorage.getItem(STORAGE_KEYS.favs) || "[]");
      if (Array.isArray(rawFavs)) {
        state.favs = rawFavs.map(String).filter(function (id) { return Boolean(getProduct(id)); });
      }
      var rawOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || "[]");
      if (Array.isArray(rawOrders)) state.orders = rawOrders;
      var savedCoupon = localStorage.getItem(STORAGE_KEYS.coupon) || "";
      if (COUPONS[savedCoupon]) state.couponCode = savedCoupon;
    } catch (e) {}
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      localStorage.setItem(STORAGE_KEYS.favs, JSON.stringify(state.favs));
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.orders));
      localStorage.setItem(STORAGE_KEYS.coupon, state.couponCode);
    } catch (e) {}
  }

  function showToast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }

  function scrollToEl(sel) {
    var target = $(sel);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -76 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  function getCartEntries() {
    return Object.keys(state.cart)
      .map(function (k) {
        var item = state.cart[k];
        return { key: k, id: item.id, variant: item.variant, color: item.color, qty: item.qty, product: getProduct(item.id) };
      })
      .filter(function (e) { return e.product && e.qty > 0; });
  }

  function getCartCount() {
    return getCartEntries().reduce(function (sum, e) { return sum + e.qty; }, 0);
  }

  function getCartTotals() {
    var subtotal = getCartEntries().reduce(function (s, e) { return s + Number(e.product.price) * e.qty; }, 0);
    var couponObj = COUPONS[state.couponCode] || null;
    var couponDiscount = couponObj ? subtotal * couponObj.rate : 0;
    var afterCoupon = Math.max(0, subtotal - couponDiscount);
    var pixDiscount = state.paymentMethod === "pix" ? afterCoupon * PIX_RATE : 0;
    var total = Math.max(0, afterCoupon - pixDiscount);
    var shippingFree = subtotal >= FREE_SHIPPING;
    return {
      subtotal: subtotal,
      couponObj: couponObj,
      couponDiscount: couponDiscount,
      afterCoupon: afterCoupon,
      pixDiscount: pixDiscount,
      total: total,
      shippingFree: shippingFree,
      remaining: Math.max(0, FREE_SHIPPING - subtotal),
      progress: Math.min(100, (subtotal / FREE_SHIPPING) * 100)
    };
  }

  function addToCart(id, variant, color) {
    var p = getProduct(id);
    if (!p) return null;
    var v = variant || p.defaultVariant || (p.variants && p.variants[0]) || "Único";
    var c = color || (p.colors && p.colors[0] && p.colors[0].name) || "Padrão";
    var key = p.id + "::" + v + "::" + c;
    if (state.cart[key]) state.cart[key].qty += 1;
    else state.cart[key] = { id: p.id, variant: v, color: c, qty: 1 };
    saveState();
    return { product: p, variant: v, color: c };
  }

  function updateQty(key, delta) {
    if (!state.cart[key]) return;
    state.cart[key].qty += delta;
    if (state.cart[key].qty <= 0) delete state.cart[key];
    saveState();
  }

  function toggleFav(id) {
    var sid = String(id);
    var exists = state.favs.indexOf(sid) !== -1;
    state.favs = exists
      ? state.favs.filter(function (x) { return x !== sid; })
      : state.favs.concat([sid]);
    saveState();
    return !exists;
  }

  function applyCoupon(raw) {
    var code = String(raw || "").trim().toUpperCase();
    if (!code) {
      state.couponCode = "";
      saveState();
      return { ok: true, message: "Cupom removido." };
    }
    if (!COUPONS[code]) {
      return { ok: false, message: "Cupom inválido. Use STYLE10 ou MOVA10." };
    }
    state.couponCode = code;
    saveState();
    return { ok: true, message: "Cupom " + code + " aplicado (" + COUPONS[code].label + ")." };
  }

  function calcCep(rawCep, subtotal) {
    var digits = String(rawCep || "").replace(/\D/g, "");
    if (digits.length !== 8) return { ok: false, message: "Informe um CEP válido com 8 dígitos." };
    var reg = Number(digits[0]);
    var stdEta = reg <= 3 ? "2 a 4 dias úteis" : reg <= 6 ? "4 a 6 dias úteis" : "5 a 8 dias úteis";
    var expEta = reg <= 3 ? "1 dia útil (Express)" : "2 a 3 dias úteis";
    var stdCost = subtotal >= FREE_SHIPPING ? 0 : reg <= 3 ? 18.9 : 26.9;
    var expCost = reg <= 3 ? 29.9 : 39.9;
    return {
      ok: true,
      cep: digits.slice(0, 5) + "-" + digits.slice(5),
      options: [
        { name: "Entrega Padrão", eta: stdEta, price: stdCost },
        { name: "Stylecompany Express", eta: expEta, price: expCost }
      ]
    };
  }

  function getFiltered(override) {
    var ov = override || {};
    var group = ov.group !== undefined ? ov.group : state.group;
    var cat = ov.category !== undefined ? ov.category : state.category;
    var q = norm((ov.query !== undefined ? ov.query : state.query).trim());
    var maxP = ov.maxPrice !== undefined ? ov.maxPrice : state.maxPrice;
    var deals = ov.onlyDeals !== undefined ? ov.onlyDeals : state.onlyDeals;

    var list = PRODUCTS.filter(function (p) {
      var pGroup = p.group || "Esportes";
      if (group === "Esportes" && pGroup !== "Esportes") return false;
      if (group === "Infantil" && pGroup !== "Infantil") return false;
      if (group === "Favoritos" && state.favs.indexOf(String(p.id)) === -1) return false;
      if (group === "Mais vendido" && p.badge !== "Mais vendido") return false;
      if (group === "Lançamento" && p.badge !== "Lançamento") return false;
      if (cat !== "Todas" && p.category !== cat) return false;
      if (Number(p.price) > maxP) return false;
      if (deals && !(p.compareAt && Number(p.compareAt) > Number(p.price))) return false;
      if (q) {
        var descStr = Array.isArray(p.description) ? p.description.join(" ") : (p.description || "");
        var hay = norm([p.name, p.group, p.category, p.type, p.spec, descStr].join(" "));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sort === "low") list = list.slice().sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "high") list = list.slice().sort(function (a, b) { return b.price - a.price; });
    if (state.sort === "rating") list = list.slice().sort(function (a, b) { return (b.rating || 5) - (a.rating || 5); });
    if (state.sort === "name") list = list.slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name), "pt-BR"); });
    return list;
  }

  /* ==========================================================================
     Renderers (Home Storefront)
     ========================================================================== */

  function setHeroScene(index) {
    var slides = $$(".hero-slide-img");
    if (!slides.length) return;
    state.heroSlide = index % HERO_SCENES.length;
    var sc = HERO_SCENES[state.heroSlide];
    slides.forEach(function (img, i) { img.classList.toggle("active", i === state.heroSlide); });
    $$(".scene-card").forEach(function (card, i) {
      card.classList.remove("active");
      card.setAttribute("aria-selected", String(i === state.heroSlide));
      if (i === state.heroSlide) {
        void card.offsetWidth;
        card.classList.add("active");
      }
    });
    var eb = $("#heroEyebrow"); if (eb) eb.textContent = sc.eyebrow;
    var tt = $("#heroTitle"); if (tt) tt.innerHTML = sc.title;
    var sb = $("#heroSub"); if (sb) sb.textContent = sc.sub;
    var pBtn = $("#heroPrimaryCta");
    if (pBtn) {
      pBtn.setAttribute("data-go-group", sc.primaryGroup);
      pBtn.innerHTML = esc(sc.primaryLabel) + " " + icon("arrow");
    }
    var sBtn = $("#heroSecondaryCta");
    if (sBtn) {
      sBtn.setAttribute("data-go-group", sc.secondaryGroup);
      sBtn.textContent = sc.secondaryLabel;
    }
  }

  function startHeroAutoplay() {
    clearInterval(heroInterval);
    if (!$(".hero-cinema")) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    heroInterval = setInterval(function () { setHeroScene(state.heroSlide + 1); }, 6800);
  }

  function renderMegaMenu(dept) {
    var menu = $("#megaMenu");
    var header = $(".site-header");
    if (!menu) return;
    if (!dept) {
      activeMega = null;
      menu.classList.remove("open");
      if (header) header.classList.remove("mega-open");
      return;
    }
    activeMega = dept;
    var cats = CATEGORIES.filter(function (c) { return c.group === dept; });
    var featured = PRODUCTS.filter(function (p) { return (p.group || "Esportes") === dept; }).slice(0, 2);
    var deptTotal = PRODUCTS.filter(function (p) { return (p.group || "Esportes") === dept; }).length;

    menu.innerHTML =
      '<div class="container mega-grid">' +
        '<div class="mega-col">' +
          '<h3>Por modalidade · ' + esc(dept) + '</h3>' +
          '<div class="mega-links">' +
            '<button type="button" data-mega-group="' + esc(dept) + '">Ver tudo em ' + esc(dept) + ' <span>' + deptTotal + '</span></button>' +
            cats.map(function (c) {
              var cnt = PRODUCTS.filter(function (p) { return p.category === c.id; }).length;
              return '<button type="button" data-mega-cat="' + esc(c.id) + '" data-mega-group="' + esc(dept) + '">' + esc(c.label) + ' <span>' + cnt + '</span></button>';
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="mega-col">' +
          '<h3>Curadoria</h3>' +
          '<div class="mega-links">' +
            '<button type="button" data-mega-group="Lançamento">Lançamentos <span>' + PRODUCTS.filter(function (p) { return p.badge === "Lançamento"; }).length + '</span></button>' +
            '<button type="button" data-mega-group="Mais vendido">Mais vendidos <span>' + PRODUCTS.filter(function (p) { return p.badge === "Mais vendido"; }).length + '</span></button>' +
            '<button type="button" data-mega-deals="1">Ofertas do dia <span>' + PRODUCTS.filter(function (p) { return p.compareAt && p.compareAt > p.price; }).length + '</span></button>' +
            '<a href="/paginas/quem-somos.html">Sobre a Stylecompany <span>↗</span></a>' +
          '</div>' +
        '</div>' +
        '<div class="mega-col">' +
          '<h3>Em destaque · ' + esc(dept) + '</h3>' +
          '<div class="mega-featured">' +
            featured.map(function (p) {
              return (
                '<button type="button" class="mega-card" data-detail="' + esc(p.id) + '">' +
                  '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="74" height="74" loading="lazy">' +
                  '<div>' +
                    '<strong>' + esc(p.name) + '</strong>' +
                    '<span>' + esc(p.spec || "") + '</span>' +
                    '<em>' + esc(money(p.price)) + '</em>' +
                  '</div>' +
                '</button>'
              );
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>';

    menu.classList.add("open");
    if (header) header.classList.add("mega-open");
  }

  function productCardHtml(p) {
    var isFav = state.favs.indexOf(String(p.id)) !== -1;
    var hasDeal = p.compareAt && Number(p.compareAt) > Number(p.price);
    var discountPct = hasDeal ? Math.round((1 - Number(p.price) / Number(p.compareAt)) * 100) : 0;
    var badgeLabel = p.badge || (discountPct > 0 ? "-" + discountPct + "%" : "");
    var badgeClass = badgeLabel === "Lançamento" ? "new" : hasDeal ? "deal" : "";
    var variants = Array.isArray(p.variants) && p.variants.length ? p.variants.slice(0, 6) : ["Único"];
    var colors = Array.isArray(p.colors) ? p.colors : [];
    var hoverImg = p.hoverImage ? '<img class="img-hover" src="' + esc(p.hoverImage) + '" alt="" width="480" height="540" loading="lazy">' : "";
    var ratingVal = Number(p.rating || 4.9).toFixed(1);
    var revCount = p.reviewsCount || 24;

    return (
      '<article class="product-card">' +
        '<div class="product-media">' +
          (badgeLabel ? '<span class="product-badge ' + badgeClass + '">' + esc(badgeLabel) + '</span>' : '') +
          '<button type="button" class="product-fav ' + (isFav ? 'active' : '') + '" data-fav="' + esc(p.id) + '" aria-label="Favoritar ' + esc(p.name) + '" aria-pressed="' + isFav + '">' + icon("heart") + '</button>' +
          '<a class="product-media-btn" href="/produto/' + esc(p.id) + '.html" data-detail-link="' + esc(p.id) + '" aria-label="Ver ' + esc(p.name) + '">' +
            '<img class="img-primary" src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="480" height="540" loading="lazy">' +
            hoverImg +
          '</a>' +
          '<div class="quick-size-tray">' +
            '<div class="quick-size-head"><span>Adicionar rápido</span><span>' + esc(p.variantLabel || "Opção") + '</span></div>' +
            '<div class="quick-size-grid">' +
              variants.map(function (v) {
                return '<button type="button" class="qsize-btn" data-quick-add="' + esc(p.id) + '" data-quick-variant="' + esc(v) + '">' + esc(String(v).split(" ")[0]) + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="product-info">' +
          '<div class="product-meta-top">' +
            '<span>' + esc((p.group || "Loja") + (p.type ? " · " + p.type : "")) + '</span>' +
            '<span class="product-rating">' + starSvg() + ' ' + ratingVal + ' (' + revCount + ')</span>' +
          '</div>' +
          '<a class="product-name" href="/produto/' + esc(p.id) + '.html" data-detail-link="' + esc(p.id) + '">' + esc(p.name) + '</a>' +
          (p.spec ? '<div class="product-spec">' + esc(p.spec) + '</div>' : '') +
          (colors.length ? '<div class="swatches-row">' + colors.map(function (c) { return '<span class="swatch-dot" style="background:' + esc(c.hex) + '" title="' + esc(c.name) + '"></span>'; }).join("") + '</div>' : '') +
          '<div class="product-price-block">' +
            '<div>' +
              '<div class="price-main-row">' +
                '<span class="price-current">' + esc(money(p.price)) + '</span>' +
                (hasDeal ? '<span class="price-old">' + esc(money(p.compareAt)) + '</span>' : '') +
              '</div>' +
              '<div class="price-pix">' + esc(money(pixPrice(p.price))) + ' no Pix (5% OFF)</div>' +
              '<div class="price-installment">' + esc(instText(p.price)) + '</div>' +
            '</div>' +
            '<button type="button" class="mobile-quick-add" data-quick-add="' + esc(p.id) + '" aria-label="Adicionar ' + esc(p.name) + '">' + icon("plus") + '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function syncUniversePills() {
    $$("[data-cat]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-cat") === state.category);
    });
  }

  function renderDrops() {
    var track = $("#dropsTrack");
    if (!track) return;
    var featured = PRODUCTS.filter(function (p) { return p.badge === "Lançamento" || p.badge === "Mais vendido"; });
    if (!featured.length) featured = PRODUCTS.slice(0, 6);
    track.innerHTML = featured.map(productCardHtml).join("");
  }

  function renderCatalog() {
    var grid = $("#products");
    if (!grid) return;
    var list = getFiltered();
    var titles = {
      Todos: "Catálogo completo.",
      Esportes: "Esportes & Performance.",
      Infantil: "Universo Infantil.",
      Lançamento: "Novos lançamentos.",
      "Mais vendido": "Os mais desejados.",
      Favoritos: "Sua seleção salva."
    };
    var titleEl = $("#catalogTitle");
    if (titleEl) titleEl.textContent = titles[state.group] || titles.Todos;
    var countEl = $("#resultsCount");
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? " produto" : " produtos");

    $$("[data-filter-group]").forEach(function (btn) {
      var active = btn.getAttribute("data-filter-group") === state.group;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    syncUniversePills();

    var chips = [];
    if (state.category !== "Todas") chips.push('<span class="active-chip">Modalidade: ' + esc(state.category) + '</span>');
    if (state.maxPrice < 500) chips.push('<span class="active-chip">Até ' + esc(money(state.maxPrice)) + '</span>');
    if (state.onlyDeals) chips.push('<span class="active-chip">Somente ofertas</span>');
    if (state.query) chips.push('<span class="active-chip">Busca: “' + esc(state.query) + '”</span>');

    var bar = $("#activeFiltersBar");
    if (bar) {
      bar.innerHTML = chips.length
        ? chips.join("") + ' <button type="button" class="clear-filters-btn" data-reset-filters>Limpar filtros</button>'
        : "";
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<h3>Nenhum item com esses filtros.</h3>' +
          '<p>Limpe os filtros ativos ou explore todas as coleções da Stylecompany.</p>' +
          '<button type="button" class="btn btn--primary" data-reset-filters>Mostrar todos os ' + PRODUCTS.length + ' produtos</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(productCardHtml).join("");
  }

  function renderLookbook() {
    var stage = $("#lookStage");
    if (!stage) return;
    var look = LOOKS[activeLookIndex];
    $$("[data-look-tab]").forEach(function (btn, i) { btn.classList.toggle("active", i === activeLookIndex); });

    var validHotspots = look.hotspots.filter(function (h) { return Boolean(getProduct(h.productId)); });
    if (!validHotspots.length) return;
    if (!validHotspots.some(function (h) { return h.productId === activeHotspotId; })) {
      activeHotspotId = validHotspots[0].productId;
    }

    stage.innerHTML =
      '<div class="look-canvas">' +
        '<img src="' + esc(look.img) + '" alt="' + esc(look.alt) + '" width="900" height="640" loading="lazy">' +
        validHotspots.map(function (h) {
          return '<button type="button" class="hotspot ' + (h.productId === activeHotspotId ? 'active' : '') + '" style="left:' + h.x + '%;top:' + h.y + '%;" data-hotspot="' + esc(h.productId) + '" aria-label="Selecionar ' + esc(h.label) + '" title="' + esc(h.label) + '">' + icon("plus") + '</button>';
        }).join("") +
      '</div>' +
      '<div class="look-sidebar">' +
        '<div>' +
          '<div class="kicker">' + esc(look.kicker) + '</div>' +
          '<h3>' + esc(look.title) + '</h3>' +
          '<p>' + esc(look.subtitle) + '</p>' +
        '</div>' +
        '<div class="look-items-list">' +
          validHotspots.map(function (h) {
            var p = getProduct(h.productId);
            return (
              '<div class="look-item-card ' + (p.id === activeHotspotId ? 'active' : '') + '">' +
                '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="58" height="58" loading="lazy">' +
                '<div>' +
                  '<button type="button" style="text-align:left" data-detail="' + esc(p.id) + '"><strong>' + esc(p.name) + '</strong></button>' +
                  '<span>' + esc(money(p.price)) + ' · ' + esc(money(pixPrice(p.price))) + ' no Pix</span>' +
                '</div>' +
                '<button type="button" class="look-add-btn" data-quick-add="' + esc(p.id) + '">+ Sacola</button>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
        '<button type="button" class="btn btn--primary btn--full" data-add-look="' + esc(look.id) + '">Adicionar look completo (' + validHotspots.length + ' itens) ' + icon("bag") + '</button>' +
      '</div>';
  }

  function updateCounters() {
    var cartTotal = getCartCount();
    var favTotal = state.favs.length;
    var orderTotal = state.orders.length;
    var cB = $("#cartCount"); if (cB) { cB.textContent = cartTotal; cB.setAttribute("data-empty", cartTotal === 0 ? "true" : "false"); }
    var fB = $("#favCount"); if (fB) { fB.textContent = favTotal; fB.setAttribute("data-empty", favTotal === 0 ? "true" : "false"); }
    var oB = $("#ordersCount"); if (oB) { oB.textContent = orderTotal; oB.setAttribute("data-empty", orderTotal === 0 ? "true" : "false"); }
    var fp = $("#favPillCount"); if (fp) fp.textContent = favTotal > 0 ? favTotal : "";
  }

  function pulseCart() {
    var b = $("#cartCount");
    if (b && window.gsap) {
      window.gsap.fromTo(b, { scale: 1.55 }, { scale: 1, duration: 0.42, ease: "back.out(2.2)" });
    }
  }

  /* ==========================================================================
     Overlays (PDP Sheet, Bag Drawer, Filter Drawer, Search, Checkout, Orders)
     ========================================================================== */

  function openOverlay(html, mode) {
    renderMegaMenu(null);
    var ov = $("#overlay");
    if (!ov) return;
    if (!ov.classList.contains("open")) state.returnFocus = document.activeElement;
    ov.className = "overlay open" + (mode ? " " + mode : "");
    ov.setAttribute("aria-hidden", "false");
    ov.innerHTML = html;
    document.body.style.overflow = "hidden";
    if (lenisInstance) lenisInstance.stop();
    var first = ov.querySelector("input, button, a");
    if (first) first.focus();
  }

  function closeOverlay() {
    var ov = $("#overlay");
    if (!ov || !ov.classList.contains("open")) return;
    ov.className = "overlay";
    ov.setAttribute("aria-hidden", "true");
    ov.innerHTML = "";
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();
    if (state.returnFocus && state.returnFocus.focus) state.returnFocus.focus();
    state.returnFocus = null;
  }

  function openPdp(id) {
    var p = getProduct(id);
    if (!p) return;
    var gallery = Array.isArray(p.gallery) && p.gallery.length ? p.gallery : [p.image];
    var variants = Array.isArray(p.variants) && p.variants.length ? p.variants : ["Único"];
    var colors = Array.isArray(p.colors) ? p.colors : [];
    var specs = Array.isArray(p.specsTable) ? p.specsTable : [];
    var reviews = Array.isArray(p.reviews) ? p.reviews : [];
    var related = (p.relatedIds || []).map(getProduct).filter(Boolean);
    var isFav = state.favs.indexOf(String(p.id)) !== -1;
    var hasDeal = p.compareAt && Number(p.compareAt) > Number(p.price);
    var descParagraphs = Array.isArray(p.description) ? p.description : [p.description || ""];

    state.activeDetail = {
      id: p.id,
      variant: p.defaultVariant || variants[0],
      color: (colors[0] && colors[0].name) || "Padrão",
      imgIdx: 0
    };

    openOverlay(
      '<section class="pdp-dialog" role="dialog" aria-modal="true" aria-label="' + esc(p.name) + '">' +
        '<button type="button" class="modal-close" data-close aria-label="Fechar detalhes">' + icon("close") + '</button>' +
        '<div class="pdp-grid">' +
          '<div class="pdp-gallery-col">' +
            '<div class="pdp-gallery" id="pdpGallery" title="Clique para ampliar">' +
              '<img src="' + esc(gallery[0]) + '" alt="' + esc(p.name) + '" id="pdpZoomImg" width="640" height="680">' +
              '<span class="pdp-zoom-hint">Clique para ampliar</span>' +
            '</div>' +
            (gallery.length > 1
              ? '<div class="pdp-thumbs">' +
                  gallery.map(function (src, idx) {
                    return '<button type="button" class="pdp-thumb ' + (idx === 0 ? 'active' : '') + '" data-pdp-img="' + esc(src) + '" aria-label="Foto ' + (idx + 1) + '"><img src="' + esc(src) + '" alt=""></button>';
                  }).join("") +
                '</div>'
              : '') +
          '</div>' +
          '<div class="pdp-body">' +
            '<div class="product-meta-top">' +
              '<span class="kicker" style="margin:0">' + esc((p.group || "Catálogo") + " / " + (p.category || "Geral") + (p.sku ? " · " + p.sku : "")) + '</span>' +
              '<span class="product-rating">' + starSvg() + ' ' + Number(p.rating || 4.9).toFixed(1) + ' (' + (p.reviewsCount || 24) + ')</span>' +
            '</div>' +
            '<h2 class="pdp-title">' + esc(p.name) + '</h2>' +
            '<div class="pdp-pricing">' +
              '<div class="pdp-price-row">' +
                '<span class="pdp-price-main">' + esc(money(p.price)) + '</span>' +
                (hasDeal ? '<span class="price-old">' + esc(money(p.compareAt)) + '</span>' : '') +
              '</div>' +
              '<div class="pdp-pix-line">' + esc(money(pixPrice(p.price))) + ' à vista no Pix (5% de desconto)</div>' +
              '<div class="pdp-inst-line">ou ' + esc(instText(p.price)) + ' · <strong style="color:var(--accent-pine)">' + esc(p.stockNote || "Em estoque") + '</strong></div>' +
            '</div>' +
            '<p style="font-size:13.5px;color:var(--ink-secondary);line-height:1.62;">' + esc(descParagraphs[0]) + '</p>' +
            (colors.length
              ? '<div>' +
                  '<div class="variant-header"><span class="variant-label">Cor: <strong id="pdpColorText">' + esc(state.activeDetail.color) + '</strong></span></div>' +
                  '<div class="variant-list">' +
                    colors.map(function (c, i) {
                      return '<button type="button" class="color-chip ' + (i === 0 ? 'active' : '') + '" data-pdp-color="' + esc(c.name) + '"><span class="swatch-dot" style="background:' + esc(c.hex) + '"></span>' + esc(c.name) + '</button>';
                    }).join("") +
                  '</div>' +
                '</div>'
              : '') +
            '<div>' +
              '<div class="variant-header">' +
                '<span class="variant-label">' + esc(p.variantLabel || "Opção") + ': <strong id="pdpVariantText">' + esc(state.activeDetail.variant) + '</strong></span>' +
                '<button type="button" class="size-guide-btn" id="toggleSizeGuide">Guia de medidas &amp; uso</button>' +
              '</div>' +
              '<div class="size-guide-box" id="sizeGuideBox" hidden>' +
                (p.group === "Infantil"
                  ? "Faixas etárias projetadas para autonomia infantil com materiais atóxicos e livres de BPA."
                  : "Modelagem fiel ao padrão brasileiro. Para treinos de longa distância, considere 1 numeração acima se preferir folga extra.") +
              '</div>' +
              '<div class="variant-list" role="radiogroup">' +
                variants.map(function (v) {
                  var act = v === state.activeDetail.variant;
                  return '<button type="button" class="variant-chip ' + (act ? 'active' : '') + '" data-pdp-variant="' + esc(v) + '" role="radio" aria-checked="' + act + '">' + esc(v) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<button type="button" class="btn btn--primary" style="flex:1" data-pdp-add="' + esc(p.id) + '">Adicionar à sacola ' + icon("bag") + '</button>' +
              '<button type="button" class="btn btn--ghost" onclick="goCheckout(\'' + esc(p.id) + '\')">Comprar agora</button>' +
              '<button type="button" class="circle-nav ' + (isFav ? 'active' : '') + '" style="width:46px;height:46px;' + (isFav ? 'color:var(--accent-clay);border-color:var(--accent-clay);' : '') + '" data-fav-pdp="' + esc(p.id) + '" aria-label="Favoritar">' + icon("heart") + '</button>' +
            '</div>' +
            '<div style="font-family:var(--font-mono);font-size:11.5px;"><a href="/produto/' + esc(p.id) + '.html" style="text-decoration:underline;color:var(--ink-secondary);">Abrir página dedicada do produto ↗</a></div>' +
            '<div class="cep-box">' +
              '<span class="variant-label">Simular prazo e frete</span>' +
              '<form class="cep-form" id="cepForm">' +
                '<input id="cepInput" type="text" inputmode="numeric" maxlength="9" placeholder="01310-100" aria-label="Digite seu CEP">' +
                '<button type="submit">Calcular</button>' +
              '</form>' +
              '<div class="cep-results" id="cepResults"></div>' +
            '</div>' +
            '<div class="pdp-accordion">' +
              (specs.length
                ? '<details open><summary>Especificações &amp; Materiais</summary><table class="specs-table">' +
                    specs.map(function (kv) { return '<tr><td>' + esc(kv[0]) + '</td><td>' + esc(kv[1]) + '</td></tr>'; }).join("") +
                  '</table></details>'
                : '') +
              (reviews.length
                ? '<details><summary>Avaliações verificadas (' + reviews.length + ')</summary><div style="margin-top:8px;">' +
                    reviews.map(function (r) {
                      return '<div style="padding:8px 0;border-bottom:1px solid var(--rule-subtle);font-size:12.5px;"><div style="display:flex;justify-content:space-between;margin-bottom:3px;"><strong>' + esc(r.author) + '</strong><span style="color:var(--ink-tertiary)">' + esc(r.date) + '</span></div><p style="color:var(--ink-secondary)">' + esc(r.text) + '</p></div>';
                    }).join("") +
                  '</div></details>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +
        (related.length
          ? '<div class="pdp-related"><h3>Combine o movimento</h3><div class="related-row">' +
              related.map(function (r) {
                return '<button type="button" class="related-mini" data-detail="' + esc(r.id) + '"><img src="' + esc(r.image) + '" alt="' + esc(r.name) + '" width="50" height="50"><div><strong>' + esc(r.name) + '</strong><span>' + esc(money(r.price)) + '</span></div></button>';
              }).join("") +
            '</div></div>'
          : '') +
      '</section>',
      ""
    );

    var gal = $("#pdpGallery");
    var zImg = $("#pdpZoomImg");
    if (gal && zImg) {
      gal.addEventListener("click", function () { gal.classList.toggle("zoomed"); });
      gal.addEventListener("mousemove", function (ev) {
        if (!gal.classList.contains("zoomed")) return;
        var rect = gal.getBoundingClientRect();
        zImg.style.transformOrigin = (((ev.clientX - rect.left) / rect.width) * 100) + "% " + (((ev.clientY - rect.top) / rect.height) * 100) + "%";
      });
    }
    var sgBtn = $("#toggleSizeGuide");
    if (sgBtn) sgBtn.addEventListener("click", function () {
      var box = $("#sizeGuideBox");
      if (box) box.hidden = !box.hidden;
    });
    var cepForm = $("#cepForm");
    if (cepForm) cepForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var res = calcCep($("#cepInput").value, p.price);
      var out = $("#cepResults");
      if (!res.ok) { out.innerHTML = '<span style="color:var(--accent-clay-deep)">' + esc(res.message) + '</span>'; return; }
      out.innerHTML = res.options.map(function (o) {
        return '<div class="cep-option"><span><strong>' + esc(o.name) + '</strong> · ' + esc(o.eta) + '</span><strong>' + (o.price === 0 ? '<span style="color:var(--accent-success)">Grátis</span>' : esc(money(o.price))) + '</strong></div>';
      }).join("");
    });
  }

  function openBagDrawer() {
    var entries = getCartEntries();
    var totals = getCartTotals();
    var suggestions = PRODUCTS.filter(function (p) {
      return !entries.some(function (e) { return e.id === p.id; });
    }).slice(0, 2);

    openOverlay(
      '<section class="drawer-panel" role="dialog" aria-modal="true" aria-label="Sua sacola">' +
        '<div class="drawer-header"><h2>Sacola (' + getCartCount() + ')</h2><button type="button" class="icon-btn" data-close aria-label="Fechar sacola">' + icon("close") + '</button></div>' +
        (entries.length
          ? '<div class="shipping-bar">' +
              (totals.shippingFree
                ? '<strong>Frete grátis liberado</strong> neste pedido.'
                : 'Faltam <strong>' + esc(money(totals.remaining)) + '</strong> para liberar frete grátis.') +
              '<div class="shipping-track"><div class="shipping-fill" style="width:' + totals.progress + '%"></div></div>' +
            '</div>'
          : '') +
        '<div class="drawer-body">' +
          (entries.length
            ? entries.map(function (e) {
                return (
                  '<div class="bag-item">' +
                    '<img src="' + esc(e.product.image) + '" alt="' + esc(e.product.name) + '" width="74" height="86">' +
                    '<div>' +
                      '<div style="display:flex;justify-content:space-between;gap:8px;">' +
                        '<div><strong style="font-size:13.5px;display:block;">' + esc(e.product.name) + '</strong><span style="font-family:var(--font-mono);font-size:11px;color:var(--ink-tertiary);">' + esc(e.variant + " · " + e.color) + '</span></div>' +
                        '<strong style="font-size:14px;white-space:nowrap;">' + esc(money(e.product.price * e.qty)) + '</strong>' +
                      '</div>' +
                      '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;">' +
                        '<div class="qty-control"><button type="button" data-dec="' + esc(e.key) + '" aria-label="Diminuir">−</button><span>' + e.qty + '</span><button type="button" data-inc="' + esc(e.key) + '" aria-label="Aumentar">+</button></div>' +
                        '<button type="button" style="font-size:11.5px;color:var(--ink-tertiary);text-decoration:underline;" data-remove="' + esc(e.key) + '">Remover</button>' +
                      '</div>' +
                    '</div>' +
                  '</div>'
                );
              }).join("")
            : '<div class="empty-state" style="padding:36px 8px;"><h3>Sua sacola está vazia.</h3><p>Combine equipamentos de Esportes e criações do Universo Infantil no mesmo pedido.</p></div>') +
          (suggestions.length
            ? '<div style="margin-top:18px;padding-top:14px;border-top:1px solid var(--rule-subtle);"><span class="variant-label" style="display:block;margin-bottom:10px;">Complete seu pedido</span>' +
                suggestions.map(function (s) {
                  return '<div style="display:flex;align-items:center;gap:12px;padding:6px 0;"><img src="' + esc(s.image) + '" alt="' + esc(s.name) + '" width="44" height="44" style="width:44px;height:44px;object-fit:cover;border-radius:4px;"><div style="flex:1;min-width:0;"><strong style="font-size:12.5px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(s.name) + '</strong><span style="font-size:12px;color:var(--ink-secondary);">' + esc(money(s.price)) + '</span></div><button type="button" class="look-add-btn" data-drawer-add="' + esc(s.id) + '">+ Adicionar</button></div>';
                }).join("") +
              '</div>'
            : '') +
        '</div>' +
        '<div class="drawer-footer">' +
          (entries.length
            ? '<form class="coupon-row" id="couponForm"><input id="couponInput" type="text" placeholder="Cupom (use STYLE10)" value="' + esc(state.couponCode) + '" aria-label="Código de cupom"><button type="submit">' + (state.couponCode ? 'Atualizar' : 'Aplicar') + '</button></form>'
            : '') +
          '<div class="summary-kv"><span>Subtotal</span><span>' + esc(money(totals.subtotal)) + '</span></div>' +
          (totals.couponDiscount > 0 ? '<div class="summary-kv" style="color:var(--accent-success);"><span>Cupom ' + esc(state.couponCode) + '</span><span>− ' + esc(money(totals.couponDiscount)) + '</span></div>' : '') +
          '<div class="summary-kv total"><span>Total no Pix (5% OFF)</span><span>' + esc(money(totals.afterCoupon * (1 - PIX_RATE))) + '</span></div>' +
          '<button type="button" class="btn btn--primary btn--full" ' + (entries.length ? 'data-checkout' : 'data-close') + '>' + (entries.length ? 'Revisar &amp; Finalizar' : 'Continuar explorando') + ' ' + icon("arrow") + '</button>' +
        '</div>' +
      '</section>',
      "drawer-right"
    );

    var cf = $("#couponForm");
    if (cf) cf.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var res = applyCoupon($("#couponInput").value);
      showToast(res.message);
      openBagDrawer();
    });
  }

  function openFilterDrawer() {
    openOverlay(
      '<section class="drawer-panel" role="dialog" aria-modal="true" aria-label="Filtros">' +
        '<div class="drawer-header"><h2>Filtros</h2><button type="button" class="icon-btn" data-close aria-label="Fechar filtros">' + icon("close") + '</button></div>' +
        '<div class="drawer-body" style="display:flex;flex-direction:column;gap:24px;">' +
          '<div><span class="variant-label" style="display:block;margin-bottom:10px;">Modalidade / Fase</span><div class="variant-list">' +
            '<button type="button" class="variant-chip ' + (state.category === "Todas" ? "active" : "") + '" data-drawer-cat="Todas">Todas</button>' +
            CATEGORIES.map(function (c) {
              return '<button type="button" class="variant-chip ' + (state.category === c.id ? "active" : "") + '" data-drawer-cat="' + esc(c.id) + '">' + esc(c.label) + '</button>';
            }).join("") +
          '</div></div>' +
          '<div><div class="variant-header"><span class="variant-label">Preço máximo</span><strong id="priceSliderLabel">' + esc(money(state.maxPrice)) + '</strong></div>' +
            '<input id="priceSlider" type="range" min="70" max="500" step="10" value="' + state.maxPrice + '" style="width:100%;accent-color:var(--accent-pine);">' +
          '</div>' +
          '<label style="display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;cursor:pointer;"><input id="onlyDealsCheck" type="checkbox" ' + (state.onlyDeals ? "checked" : "") + ' style="width:18px;height:18px;accent-color:var(--accent-pine);"> Mostrar somente itens em oferta</label>' +
        '</div>' +
        '<div class="drawer-footer">' +
          '<button type="button" class="btn btn--primary btn--full" data-close id="applyFilterCount">Ver ' + getFiltered().length + ' resultados</button>' +
          '<button type="button" class="btn btn--ghost btn--full" data-reset-filters>Limpar filtros</button>' +
        '</div>' +
      '</section>',
      "drawer-left"
    );

    var ps = $("#priceSlider");
    if (ps) ps.addEventListener("input", function (ev) {
      state.maxPrice = Number(ev.target.value);
      $("#priceSliderLabel").textContent = money(state.maxPrice);
      renderCatalog();
      $("#applyFilterCount").textContent = "Ver " + getFiltered().length + " resultados";
    });
    var od = $("#onlyDealsCheck");
    if (od) od.addEventListener("change", function (ev) {
      state.onlyDeals = ev.target.checked;
      renderCatalog();
      $("#applyFilterCount").textContent = "Ver " + getFiltered().length + " resultados";
    });
  }

  function openCheckoutModal() {
    var entries = getCartEntries();
    if (!entries.length) return;
    var totals = getCartTotals();
    var primaryId = entries[0].id;
    var isPlaceholderCheckout = !S.checkout || !S.checkout.url || S.checkout.url.indexOf("SEU-LINK") !== -1;

    openOverlay(
      '<section class="pdp-dialog" style="width:min(580px,100%);padding:32px;" role="dialog" aria-modal="true" aria-label="Finalização de pedido">' +
        '<button type="button" class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">' + icon("close") + '</button>' +
        '<div class="kicker">Stylecompany Checkout</div>' +
        '<h2 class="display-h2" style="margin:4px 0 12px;">Resumo do pedido.</h2>' +
        '<div style="border-top:1px solid var(--rule-subtle);margin-bottom:14px;">' +
          entries.map(function (e) {
            return '<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--rule-subtle);font-size:13.5px;"><span>' + e.qty + '× ' + esc(e.product.name) + ' <small style="color:var(--ink-tertiary)">(' + esc(e.variant) + ')</small></span><strong>' + esc(money(e.product.price * e.qty)) + '</strong></div>';
          }).join("") +
        '</div>' +
        '<span class="variant-label">Forma de pagamento</span>' +
        '<div class="pay-toggle">' +
          '<button type="button" class="pay-option ' + (state.paymentMethod === "pix" ? "active" : "") + '" data-pay="pix"><strong>Pix · 5% OFF</strong><span>' + esc(money(totals.afterCoupon * (1 - PIX_RATE))) + ' à vista</span></button>' +
          '<button type="button" class="pay-option ' + (state.paymentMethod === "card" ? "active" : "") + '" data-pay="card"><strong>Cartão de crédito</strong><span>' + esc(instText(totals.afterCoupon)) + '</span></button>' +
        '</div>' +
        '<div class="summary-kv"><span>Frete</span><strong>' + (totals.shippingFree ? "Grátis" : "A calcular") + '</strong></div>' +
        (totals.couponDiscount > 0 ? '<div class="summary-kv" style="color:var(--accent-success);"><span>Cupom ' + esc(state.couponCode) + '</span><span>− ' + esc(money(totals.couponDiscount)) + '</span></div>' : '') +
        '<div class="summary-kv total" style="margin:10px 0 18px;"><span>Total final</span><span>' + esc(money(totals.total)) + '</span></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          (isPlaceholderCheckout
            ? '<button type="button" class="btn btn--primary btn--full" data-confirm-order>Confirmar pedido na loja ' + icon("arrow") + '</button>'
            : '<button type="button" class="btn btn--primary btn--full" onclick="goCheckout(\'' + esc(primaryId) + '\')">Prosseguir para pagamento seguro ' + icon("arrow") + '</button>') +
        '</div>' +
      '</section>',
      ""
    );
  }

  function openOrdersModal() {
    openOverlay(
      '<section class="pdp-dialog" style="width:min(560px,100%);padding:32px;" role="dialog" aria-modal="true" aria-label="Meus pedidos">' +
        '<button type="button" class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">' + icon("close") + '</button>' +
        '<div class="kicker">Histórico neste dispositivo</div>' +
        '<h2 class="display-h2" style="margin:4px 0 14px;">Meus pedidos.</h2>' +
        (state.orders.length
          ? state.orders.map(function (o) {
              return '<div style="padding:14px;border-radius:6px;background:var(--bg-canvas);border:1px solid var(--rule-subtle);margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:12px;margin-bottom:6px;"><strong>REF. ' + esc(o.code) + '</strong><span>' + esc(o.date + " · " + o.paymentMethod.toUpperCase()) + '</span></div><div style="font-size:13px;color:var(--ink-secondary);margin-bottom:6px;">' + esc(o.items.join(" · ")) + '</div><strong style="font-size:14px;color:var(--accent-pine);">Total: ' + esc(money(o.total)) + '</strong></div>';
            }).join("")
          : '<p style="color:var(--ink-secondary);font-size:14px;">Nenhum pedido registrado ainda neste navegador.</p>') +
      '</section>',
      ""
    );
  }

  function openSearchOverlay() {
    openOverlay(
      '<section class="search-dialog" role="dialog" aria-modal="true" aria-label="Buscar na Stylecompany">' +
        '<div class="search-input-row">' + icon("search") + '<input id="cmdSearchInput" type="search" placeholder="Busque por tênis, bola, bicicleta, mochila, yoga, blocos..." value="' + esc(state.query) + '" autocomplete="off"><button type="button" class="icon-btn" data-close aria-label="Fechar busca">' + icon("close") + '</button></div>' +
        '<div class="search-results" id="cmdSearchResults"></div>' +
      '</section>',
      "search-top"
    );

    function renderHits(q) {
      var matches = getFiltered({ group: "Todos", category: "Todas", maxPrice: 500, onlyDeals: false, query: q });
      var box = $("#cmdSearchResults");
      if (!box) return;
      if (!matches.length) {
        box.innerHTML = '<p style="padding:20px;text-align:center;color:var(--ink-secondary);font-size:14px;">Nenhum produto encontrado para “' + esc(q) + '”.</p>';
        return;
      }
      box.innerHTML = matches.slice(0, 8).map(function (p) {
        return '<button type="button" class="search-result-item" data-detail="' + esc(p.id) + '"><img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" width="52" height="52"><div style="flex:1;min-width:0;"><strong style="display:block;font-size:14px;">' + esc(p.name) + '</strong><span style="font-size:12px;color:var(--ink-secondary);">' + esc((p.group || "") + " · " + (p.category || "")) + '</span></div><strong style="font-size:14px;font-variant-numeric:tabular-nums;">' + esc(money(p.price)) + '</strong></button>';
      }).join("");
    }
    renderHits(state.query);
    var inp = $("#cmdSearchInput");
    if (inp) inp.addEventListener("input", function (ev) {
      state.query = ev.target.value;
      var inl = $("#inlineSearch"); if (inl) inl.value = state.query;
      renderHits(state.query);
      renderCatalog();
    });
  }

  /* ==========================================================================
     Motion Engine (Lenis + GSAP + Static Page Lightbox/TOC/Drawer)
     ========================================================================== */

  function initMotion() {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && typeof window.Lenis === "function") {
      lenisInstance = new window.Lenis({
        duration: 1.02,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true
      });
      if (window.gsap && window.ScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add(function (time) { lenisInstance.raf(time * 1000); });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        var raf = function (t) { lenisInstance.raf(t); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    }

    if (!reduced && window.gsap && $(".hero-cinema")) {
      var gsap = window.gsap;
      if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
      gsap.from(".hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
      if (window.ScrollTrigger) {
        gsap.to(".hero-stage-media img", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: ".hero-cinema", start: "top top", end: "bottom top", scrub: true }
        });
      }
    }
  }

  function initSharedPageControls() {
    /* Header scroll solid */
    var header = $(".site-header");
    if (header && !header.hasAttribute("data-always-solid")) {
      var syncH = function () { header.classList.toggle("solid", window.scrollY > 36); };
      window.addEventListener("scroll", syncH, { passive: true });
      syncH();
    }

    /* Mobile nav drawer */
    var toggleBtn = $("[data-nav-toggle]");
    var drawer = $("#mobileNav");
    function setDrawer(open) {
      if (!drawer || !toggleBtn) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", function () { setDrawer(!drawer.classList.contains("open")); });
      $$("[data-nav-close]").forEach(function (b) { b.addEventListener("click", function () { setDrawer(false); }); });
      $$("#mobileNav a, #mobileNav button[data-go-group]").forEach(function (el) {
        el.addEventListener("click", function () { setDrawer(false); });
      });
    }

    /* Static PDP gallery thumbs + Lightbox + CEP calculator */
    $$("[data-static-thumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = btn.getAttribute("data-static-thumb");
        var mainImg = $("#prodImg");
        if (mainImg && src) mainImg.src = src;
        $$("[data-static-thumb]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      });
    });

    var zoomTrig = $("[data-zoom-trigger]");
    var lb = $("#imgLightbox");
    var lbImg = $("#lightboxImg");
    var lbClose = $("[data-zoom-close]");
    function closeLb() {
      if (!lb) return;
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    if (zoomTrig && lb && lbImg) {
      zoomTrig.addEventListener("click", function () {
        var pImg = $("#prodImg");
        if (pImg) { lbImg.src = pImg.src; lbImg.alt = pImg.alt; }
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
      if (lbClose) lbClose.addEventListener("click", closeLb);
      lb.addEventListener("click", function (ev) { if (ev.target === lb) closeLb(); });
    }

    var staticCep = $("#staticCepForm");
    if (staticCep) {
      staticCep.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var price = Number(staticCep.getAttribute("data-price") || 100);
        var res = calcCep($("#staticCepInput").value, price);
        var out = $("#staticCepResults");
        if (!res.ok) { out.innerHTML = '<span style="color:var(--accent-clay-deep)">' + esc(res.message) + '</span>'; return; }
        out.innerHTML = res.options.map(function (o) {
          return '<div class="cep-option"><span><strong>' + esc(o.name) + '</strong> · ' + esc(o.eta) + '</span><strong>' + (o.price === 0 ? '<span style="color:var(--accent-success)">Grátis</span>' : esc(money(o.price))) + '</strong></div>';
        }).join("");
      });
    }

    /* Legal TOC */
    var toc = $("#legalToc");
    var art = $(".legal-article");
    if (toc && art) {
      $$("h2", art).forEach(function (h2, idx) {
        if (!h2.id) h2.id = "sec-" + (idx + 1);
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + h2.id;
        a.textContent = h2.textContent;
        li.appendChild(a);
        toc.appendChild(li);
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (activeMega) renderMegaMenu(null);
        if (lb && lb.classList.contains("open")) closeLb();
        if (drawer && drawer.classList.contains("open")) setDrawer(false);
        if ($("#overlay") && $("#overlay").classList.contains("open")) closeOverlay();
      }
      if ((ev.key === "k" && (ev.metaKey || ev.ctrlKey)) || (ev.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement || {}).tagName))) {
        if ($("#overlay")) {
          ev.preventDefault();
          openSearchOverlay();
        }
      }
    });
  }

  function bindStorefrontEvents() {
    var megaTimer = null;
    $$("[data-mega-trigger]").forEach(function (btn) {
      btn.addEventListener("mouseenter", function () {
        clearTimeout(megaTimer);
        renderMegaMenu(btn.getAttribute("data-mega-trigger"));
      });
      btn.addEventListener("click", function () {
        var dept = btn.getAttribute("data-mega-trigger");
        if (activeMega === dept) {
          renderMegaMenu(null);
          state.group = dept;
          state.category = "Todas";
          renderCatalog();
          scrollToEl("#catalogo");
        } else {
          renderMegaMenu(dept);
        }
      });
    });

    var closeMega = function () { megaTimer = setTimeout(function () { renderMegaMenu(null); }, 220); };
    var header = $(".site-header");
    var mega = $("#megaMenu");
    if (header) header.addEventListener("mouseleave", closeMega);
    if (mega) {
      mega.addEventListener("mouseenter", function () { clearTimeout(megaTimer); });
      mega.addEventListener("mouseleave", closeMega);
    }

    document.addEventListener("click", function (ev) {
      /* Intercept card detail links on Home to open fast PDP sheet (while preserving middle-click/Ctrl-click to /produto/{id}.html!) */
      var dLink = ev.target.closest("[data-detail-link]");
      if (dLink && $("#overlay") && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey && ev.button === 0) {
        ev.preventDefault();
        openPdp(dLink.getAttribute("data-detail-link"));
        return;
      }

      var btn = ev.target.closest("button");
      if (!btn) return;
      var d = btn.dataset;

      if (d.scene !== undefined) {
        setHeroScene(Number(d.scene));
        startHeroAutoplay();
        return;
      }
      if (d.goGroup) {
        renderMegaMenu(null);
        if (btn.closest("#overlay")) closeOverlay();
        state.group = d.goGroup;
        state.category = "Todas";
        renderCatalog();
        scrollToEl("#catalogo");
        return;
      }
      if (d.megaGroup || d.megaCat || d.megaDeals) {
        renderMegaMenu(null);
        state.group = d.megaGroup || "Todos";
        state.category = d.megaCat || "Todas";
        state.onlyDeals = Boolean(d.megaDeals);
        renderCatalog();
        scrollToEl("#catalogo");
        return;
      }
      if (d.cat) {
        state.category = state.category === d.cat ? "Todas" : d.cat;
        state.group = d.parentGroup || "Todos";
        renderCatalog();
        scrollToEl("#catalogo");
        return;
      }
      if (d.drawerCat) {
        state.category = d.drawerCat;
        renderCatalog();
        openFilterDrawer();
        return;
      }
      if (d.filterGroup) {
        state.group = d.filterGroup;
        renderCatalog();
        return;
      }
      if ("resetFilters" in d) {
        state.group = "Todos";
        state.category = "Todas";
        state.maxPrice = 500;
        state.onlyDeals = false;
        state.query = "";
        var inl = $("#inlineSearch"); if (inl) inl.value = "";
        renderCatalog();
        if (btn.closest("#overlay")) closeOverlay();
        return;
      }
      if (d.lookTab !== undefined) {
        activeLookIndex = Number(d.lookTab);
        activeHotspotId = LOOKS[activeLookIndex].hotspots[0].productId;
        renderLookbook();
        return;
      }
      if (d.hotspot) {
        activeHotspotId = d.hotspot;
        renderLookbook();
        return;
      }
      if (d.addLook) {
        var lk = LOOKS.filter(function (l) { return l.id === d.addLook; })[0];
        if (lk) {
          lk.hotspots.forEach(function (h) { addToCart(h.productId); });
          updateCounters();
          pulseCart();
          openBagDrawer();
        }
        return;
      }
      if (d.quickAdd) {
        var res = addToCart(d.quickAdd, d.quickVariant || null);
        if (res) {
          updateCounters();
          pulseCart();
          showToast(res.product.name + " (" + res.variant + ") adicionado à sacola.");
        }
        return;
      }
      if (d.drawerAdd) {
        addToCart(d.drawerAdd);
        updateCounters();
        pulseCart();
        openBagDrawer();
        return;
      }
      if (d.fav) {
        var on = toggleFav(d.fav);
        updateCounters();
        renderCatalog();
        renderDrops();
        showToast(on ? "Salvo nos favoritos." : "Removido dos favoritos.");
        return;
      }
      if (d.favPdp) {
        var onP = toggleFav(d.favPdp);
        updateCounters();
        renderCatalog();
        renderDrops();
        openPdp(d.favPdp);
        showToast(onP ? "Salvo nos favoritos." : "Removido dos favoritos.");
        return;
      }
      if (d.pdpImg) {
        var z = $("#pdpZoomImg");
        if (z) z.src = d.pdpImg;
        $$("[data-pdp-img]").forEach(function (t) { t.classList.toggle("active", t === btn); });
        return;
      }
      if (d.pdpVariant) {
        state.activeDetail.variant = d.pdpVariant;
        var vt = $("#pdpVariantText"); if (vt) vt.textContent = d.pdpVariant;
        $$("[data-pdp-variant]").forEach(function (c) {
          var a = c.dataset.pdpVariant === d.pdpVariant;
          c.classList.toggle("active", a);
          c.setAttribute("aria-checked", String(a));
        });
        return;
      }
      if (d.pdpColor) {
        state.activeDetail.color = d.pdpColor;
        var ct = $("#pdpColorText"); if (ct) ct.textContent = d.pdpColor;
        $$("[data-pdp-color]").forEach(function (c) { c.classList.toggle("active", c.dataset.pdpColor === d.pdpColor); });
        return;
      }
      if (d.pdpAdd) {
        addToCart(d.pdpAdd, state.activeDetail.variant, state.activeDetail.color);
        updateCounters();
        pulseCart();
        openBagDrawer();
        return;
      }
      if (d.detail) {
        openPdp(d.detail);
        return;
      }
      if (d.inc) { updateQty(d.inc, 1); updateCounters(); openBagDrawer(); return; }
      if (d.dec) { updateQty(d.dec, -1); updateCounters(); openBagDrawer(); return; }
      if (d.remove) { delete state.cart[d.remove]; saveState(); updateCounters(); openBagDrawer(); return; }
      if (d.pay) { state.paymentMethod = d.pay; openCheckoutModal(); return; }
      if ("checkout" in d) { openCheckoutModal(); return; }
      if ("confirmOrder" in d) {
        var entries = getCartEntries();
        if (!entries.length) return;
        var totals = getCartTotals();
        var code = "SC-" + Math.floor(1000 + Math.random() * 9000);
        var order = {
          code: code,
          date: new Date().toLocaleDateString("pt-BR"),
          items: entries.map(function (e) { return e.qty + "× " + e.product.name + " (" + e.variant + ")"; }),
          paymentMethod: state.paymentMethod,
          total: totals.total
        };
        state.orders = [order].concat(state.orders).slice(0, 10);
        state.cart = {};
        state.couponCode = "";
        saveState();
        updateCounters();
        if (window.loadPixel) window.loadPixel();
        if (window.track) window.track("InitiateCheckout", { content_ids: entries.map(function (e) { return e.id; }), currency: S.currency || "BRL" });
        openOverlay(
          '<section class="pdp-dialog" style="width:min(520px,100%);padding:38px;text-align:center;" role="dialog" aria-modal="true" aria-label="Pedido confirmado">' +
            '<button type="button" class="modal-close" style="position:absolute;margin:0;top:14px;right:14px;" data-close aria-label="Fechar">' + icon("close") + '</button>' +
            '<div class="kicker">Pedido registrado na Stylecompany</div>' +
            '<h2 class="display-h2" style="margin:6px 0 12px;">Movimento confirmado.</h2>' +
            '<div style="display:inline-block;padding:6px 14px;border-radius:4px;background:var(--bg-surface);font-family:var(--font-mono);font-size:12px;margin-bottom:14px;">REF. ' + esc(order.code) + '</div>' +
            '<p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:24px;">Total de <strong>' + esc(money(order.total)) + '</strong> via ' + esc(order.paymentMethod.toUpperCase()) + ' salvo em <strong>Meus Pedidos</strong>.</p>' +
            '<button type="button" class="btn btn--primary btn--full" data-close>Voltar à loja</button>' +
          '</section>',
          ""
        );
        return;
      }
      if ("close" in d) { closeOverlay(); }
    });

    var dp = $("#dropsPrev"); if (dp) dp.addEventListener("click", function () { var t = $("#dropsTrack"); if (t) t.scrollBy({ left: -340, behavior: "smooth" }); });
    var dn = $("#dropsNext"); if (dn) dn.addEventListener("click", function () { var t = $("#dropsTrack"); if (t) t.scrollBy({ left: 340, behavior: "smooth" }); });

    var inl = $("#inlineSearch");
    if (inl) inl.addEventListener("input", function (ev) { state.query = ev.target.value; renderCatalog(); });
    var srt = $("#sort");
    if (srt) srt.addEventListener("change", function (ev) { state.sort = ev.target.value; renderCatalog(); });

    var sb = $("#searchBtn"); if (sb) sb.addEventListener("click", openSearchOverlay);
    var cb = $("#cartBtn"); if (cb) cb.addEventListener("click", openBagDrawer);
    var ob = $("#ordersBtn"); if (ob) ob.addEventListener("click", openOrdersModal);
    var fb = $("#filterDrawerBtn"); if (fb) fb.addEventListener("click", openFilterDrawer);
    var fvb = $("#favBtn"); if (fvb) fvb.addEventListener("click", function () { state.group = "Favoritos"; renderCatalog(); scrollToEl("#catalogo"); });

    var nf = $("#newsletterForm");
    if (nf) nf.addEventListener("submit", function (ev) {
      ev.preventDefault();
      nf.reset();
      showToast("Inscrição confirmada. Use o cupom STYLE10 na sacola.");
    });

    var ov = $("#overlay");
    if (ov) ov.addEventListener("click", function (ev) { if (ev.target === ov) closeOverlay(); });
  }

  function boot() {
    $$("[data-icon]").forEach(function (el) { el.innerHTML = icon(el.getAttribute("data-icon")); });
    loadState();
    initSharedPageControls();

    if ($("#products")) {
      setHeroScene(0);
      startHeroAutoplay();
      renderDrops();
      renderCatalog();
      renderLookbook();
      updateCounters();
      bindStorefrontEvents();
    }
    initMotion();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
