const PUBLIC_CONFIG_KEYS = [
  "brand",
  "skin",
  "gateway_name",
  "gateway_mode",
  "max_installments",
  "interest_pct",
  "free_installments",
  "pix_key",
  "pix_name",
  "pix_city",
  "cnpj",
  "footer_note",
  "pixel_id",
  "mp_public_key",
  "support_whatsapp",
];

/**
 * @param {Object<string, any>} rawConfig
 * @returns {Object<string, any>}
 */
function pickPublicConfig(rawConfig) {
  const src = rawConfig && typeof rawConfig === "object" ? rawConfig : {};
  const out = {};
  for (const key of PUBLIC_CONFIG_KEYS) {
    if (Object.prototype.hasOwnProperty.call(src, key) && src[key] !== undefined) {
      out[key] = src[key];
    }
  }
  return out;
}

/**
 * @param {import("./store").Store} store
 * @returns {Promise<{ config: Object<string, any>, products: import("./store").Product[] }>}
 */
async function getSitePayload(store) {
  const [rawConfig, products] = await Promise.all([
    store.getConfig(),
    store.listActive(),
  ]);
  return {
    config: pickPublicConfig(rawConfig),
    products: Array.isArray(products) ? products : [],
  };
}

/**
 * @param {import("./store").Store} store
 * @returns {Promise<Response>}
 */
async function handleSiteGet(store) {
  const payload = await getSitePayload(store);
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

module.exports = {
  PUBLIC_CONFIG_KEYS,
  pickPublicConfig,
  getSitePayload,
  handleSiteGet,
};
