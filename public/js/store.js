/* MOVA Store State Engine — Cart, Favorites, Facets, Coupons, Orders & CEP */
import { CATALOG, FREE_SHIPPING_THRESHOLD, PIX_DISCOUNT_RATE, VALID_COUPONS } from './catalog.js';

const STORAGE_KEYS = {
  cart: 'mova-v2-cart',
  favs: 'mova-v2-favs',
  orders: 'mova-v2-orders',
  coupon: 'mova-v2-coupon'
};

export const state = {
  group: 'Todos',        // 'Todos' | 'Esportes' | 'Infantil' | 'Mais vendido' | 'Lançamento' | 'Favoritos'
  category: 'Todas',     // 'Todas' | 'Corrida' | 'Treino' | 'Quadra' | 'Brincar' | 'Mobilidade' | 'Passeio'
  maxPrice: 500,
  onlyDeals: false,
  query: '',
  sort: 'featured',
  heroSlide: 0,
  cart: {},              // key `${id}::${variant}` -> { id, variant, color, qty }
  favs: [],
  orders: [],
  couponCode: '',
  paymentMethod: 'pix',  // 'pix' | 'card'
  cepResult: null,
  activeDetail: { id: null, variant: null, color: null },
  returnFocus: null
};

export const money = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const pixPrice = (v) => v * (1 - PIX_DISCOUNT_RATE);
export const installmentText = (v) => `6× de ${money(v / 6)} sem juros`;
export const normalize = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function getProduct(id) {
  return CATALOG.find((p) => p.id === Number(id));
}

export function loadPersistedState() {
  try {
    const rawCart = JSON.parse(localStorage.getItem(STORAGE_KEYS.cart) || '{}');
    if (rawCart && typeof rawCart === 'object') state.cart = rawCart;
    const rawFavs = JSON.parse(localStorage.getItem(STORAGE_KEYS.favs) || '[]');
    if (Array.isArray(rawFavs)) {
      state.favs = rawFavs.map(Number).filter((id) => CATALOG.some((p) => p.id === id));
    }
    const rawOrders = JSON.parse(localStorage.getItem(STORAGE_KEYS.orders) || '[]');
    if (Array.isArray(rawOrders)) state.orders = rawOrders;
    const savedCoupon = localStorage.getItem(STORAGE_KEYS.coupon) || '';
    if (VALID_COUPONS[savedCoupon]) state.couponCode = savedCoupon;
  } catch {
    // Sandboxed storage fallback
  }
}

export function persistState() {
  try {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.favs, JSON.stringify(state.favs));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(state.orders));
    localStorage.setItem(STORAGE_KEYS.coupon, state.couponCode);
  } catch {
    // Ignore storage errors
  }
}

export function getCartEntries() {
  return Object.entries(state.cart)
    .map(([key, item]) => ({ key, ...item, product: getProduct(item.id) }))
    .filter((entry) => entry.product && entry.qty > 0);
}

export function getCartCount() {
  return getCartEntries().reduce((sum, e) => sum + e.qty, 0);
}

export function getProductQtyInCart(id) {
  return getCartEntries()
    .filter((e) => e.id === Number(id))
    .reduce((sum, e) => sum + e.qty, 0);
}

export function getCartTotals() {
  const subtotal = getCartEntries().reduce((sum, e) => sum + e.product.price * e.qty, 0);
  const couponObj = VALID_COUPONS[state.couponCode] || null;
  const couponDiscount = couponObj ? subtotal * couponObj.rate : 0;
  const afterCoupon = Math.max(0, subtotal - couponDiscount);
  const pixDiscount = state.paymentMethod === 'pix' ? afterCoupon * PIX_DISCOUNT_RATE : 0;
  const total = Math.max(0, afterCoupon - pixDiscount);
  const shippingFree = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return {
    subtotal,
    couponObj,
    couponDiscount,
    afterCoupon,
    pixDiscount,
    total,
    shippingFree,
    remainingForFreeShipping,
    progress
  };
}

export function getFilteredCatalog(override = {}) {
  const group = override.group ?? state.group;
  const category = override.category ?? state.category;
  const query = normalize((override.query ?? state.query).trim());
  const maxPrice = override.maxPrice ?? state.maxPrice;
  const onlyDeals = override.onlyDeals ?? state.onlyDeals;

  let list = CATALOG.filter((p) => {
    if (group === 'Esportes' && p.group !== 'Esportes') return false;
    if (group === 'Infantil' && p.group !== 'Infantil') return false;
    if (group === 'Favoritos' && !state.favs.includes(p.id)) return false;
    if (group === 'Mais vendido' && p.badge !== 'Mais vendido') return false;
    if (group === 'Lançamento' && p.badge !== 'Lançamento') return false;

    if (category !== 'Todas' && p.category !== category) return false;
    if (p.price > maxPrice) return false;
    if (onlyDeals && !p.oldPrice) return false;

    if (query) {
      const hay = normalize(`${p.name} ${p.group} ${p.category} ${p.type} ${p.spec} ${p.desc}`);
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (state.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
  if (state.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
  if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  return list;
}

export function addToCart(id, variant = null, color = null) {
  const p = getProduct(id);
  if (!p) return null;
  const chosenVariant = variant || p.defaultVariant;
  const chosenColor = color || p.colors[0]?.name || 'Padrão';
  const key = `${p.id}::${chosenVariant}::${chosenColor}`;

  if (state.cart[key]) {
    state.cart[key].qty += 1;
  } else {
    state.cart[key] = { id: p.id, variant: chosenVariant, color: chosenColor, qty: 1 };
  }
  persistState();
  return { product: p, variant: chosenVariant, color: chosenColor };
}

export function updateCartItemQty(key, delta) {
  if (!state.cart[key]) return;
  state.cart[key].qty += delta;
  if (state.cart[key].qty <= 0) delete state.cart[key];
  persistState();
}

export function removeCartItem(key) {
  delete state.cart[key];
  persistState();
}

export function toggleFavorite(id) {
  const numId = Number(id);
  const exists = state.favs.includes(numId);
  state.favs = exists ? state.favs.filter((x) => x !== numId) : [...state.favs, numId];
  persistState();
  return !exists;
}

export function applyCoupon(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    state.couponCode = '';
    persistState();
    return { ok: true, cleared: true, message: 'Cupom removido.' };
  }
  if (!VALID_COUPONS[code]) {
    return { ok: false, message: 'Cupom inválido. Tente MOVA10.' };
  }
  state.couponCode = code;
  persistState();
  return { ok: true, code, message: `Cupom ${code} aplicado (${VALID_COUPONS[code].label}).` };
}

export function calculateSimulatedCep(rawCep, subtotal = 0) {
  const digits = String(rawCep || '').replace(/\D/g, '');
  if (digits.length !== 8) {
    return { ok: false, message: 'Digite um CEP válido com 8 dígitos.' };
  }
  const region = Number(digits[0]);
  const standardDays = region <= 3 ? '2 a 4 dias úteis' : region <= 6 ? '4 a 6 dias úteis' : '5 a 8 dias úteis';
  const expressDays = region <= 3 ? 'Amanhã (1 dia útil)' : '2 a 3 dias úteis';
  const standardCost = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : region <= 3 ? 18.9 : 26.9;
  const expressCost = region <= 3 ? 29.9 : 39.9;

  return {
    ok: true,
    cep: `${digits.slice(0, 5)}-${digits.slice(5)}`,
    options: [
      { name: 'Entrega Padrão', eta: standardDays, price: standardCost },
      { name: 'MOVA Express', eta: expressDays, price: expressCost }
    ]
  };
}

export function placeSimulatedOrder() {
  const entries = getCartEntries();
  if (!entries.length) return null;
  const totals = getCartTotals();
  const code = `MOVA-${Math.floor(1000 + Math.random() * 9000)}`;
  const order = {
    code,
    date: new Date().toLocaleDateString('pt-BR'),
    items: entries.map((e) => ({
      name: e.product.name,
      variant: e.variant,
      qty: e.qty,
      price: e.product.price
    })),
    paymentMethod: state.paymentMethod,
    total: totals.total
  };
  state.orders = [order, ...state.orders].slice(0, 8);
  state.cart = {};
  state.couponCode = '';
  persistState();
  return order;
}
