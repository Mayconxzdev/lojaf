/**
 * @param {string} key
 * @returns {string}
 */
function sanitizeMediaKey(key) {
  const clean = String(key || "")
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/\.\.+/g, "")
    .replace(/[^a-zA-Z0-9._/-]/g, "_");
  if (!clean || clean === "." || clean.endsWith("/")) {
    throw new Error("Invalid media key");
  }
  return clean;
}

function parseJson(raw, fallback) {
  if (raw == null || raw === "") return fallback;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch (_) {
    return fallback;
  }
}

function mapProductRow(row) {
  if (!row) return null;
  const product = {
    id: row.id,
    name: row.name,
    price: Number(row.price),
    active: row.active !== 0,
    createdAt: row.created_at || undefined,
    updatedAt: row.updated_at || undefined,
  };
  if (row.compare_at != null) product.compareAt = Number(row.compare_at);
  if (row.image != null) product.image = row.image;
  if (row.description != null) product.description = row.description;
  const info = parseJson(row.info, null);
  if (info && typeof info === "object") product.info = info;
  return product;
}

function mapOrderRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    productId: row.product_id || undefined,
    amount: row.amount != null ? Number(row.amount) : undefined,
    customer: parseJson(row.customer, {}),
    payment: parseJson(row.payment, {}),
    tracking: parseJson(row.tracking, {}),
    charged: Boolean(row.charged),
    chargedAt: row.charged_at || null,
    createdAt: row.created_at || undefined,
  };
}

/**
 * @param {{ DB: any, MEDIA: any }} env
 * @returns {import("../../server/lib/store").Store}
 */
export function createD1Store(env) {
  const db = env && env.DB;
  const media = env && env.MEDIA;

  if (!db) throw new Error("Missing env.DB binding");

  return {
    async getConfig() {
      const { results } = await db.prepare("SELECT key, value FROM config").all();
      const out = {};
      for (const row of results || []) {
        out[row.key] = parseJson(row.value, row.value);
      }
      return out;
    },

    async setConfig(patch) {
      if (patch && typeof patch === "object" && !Array.isArray(patch)) {
        const entries = Object.entries(patch);
        if (entries.length > 0) {
          const stmts = entries.map(([key, value]) =>
            db
              .prepare(
                "INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
              )
              .bind(String(key), JSON.stringify(value))
          );
          await db.batch(stmts);
        }
      }
      return this.getConfig();
    },

    async listProducts() {
      const { results } = await db
        .prepare(
          "SELECT id, name, price, compare_at, image, description, info, active, created_at, updated_at FROM products ORDER BY rowid ASC"
        )
        .all();
      return (results || []).map(mapProductRow);
    },

    async listActive() {
      const { results } = await db
        .prepare(
          "SELECT id, name, price, compare_at, image, description, info, active, created_at, updated_at FROM products WHERE active != 0 ORDER BY rowid ASC"
        )
        .all();
      return (results || []).map(mapProductRow);
    },

    async getProduct(id) {
      const row = await db
        .prepare(
          "SELECT id, name, price, compare_at, image, description, info, active, created_at, updated_at FROM products WHERE id = ?"
        )
        .bind(String(id))
        .first();
      return mapProductRow(row);
    },

    async createProduct(product) {
      const now = new Date().toISOString();
      const id = product.id || crypto.randomUUID();
      const active = product.active !== undefined ? (product.active ? 1 : 0) : 1;
      const createdAt = product.createdAt || now;
      const updatedAt = now;

      await db
        .prepare(
          "INSERT INTO products (id, name, price, compare_at, image, description, info, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          id,
          product.name ?? "",
          Number(product.price ?? 0),
          product.compareAt != null ? Number(product.compareAt) : null,
          product.image ?? null,
          product.description ?? null,
          product.info != null ? JSON.stringify(product.info) : null,
          active,
          createdAt,
          updatedAt
        )
        .run();

      return this.getProduct(id);
    },

    async updateProduct(id, patch) {
      const existing = await this.getProduct(id);
      if (!existing) return null;

      const merged = {
        ...existing,
        ...patch,
        id,
        updatedAt: new Date().toISOString(),
      };

      await db
        .prepare(
          "UPDATE products SET name = ?, price = ?, compare_at = ?, image = ?, description = ?, info = ?, active = ?, updated_at = ? WHERE id = ?"
        )
        .bind(
          merged.name ?? "",
          Number(merged.price ?? 0),
          merged.compareAt != null ? Number(merged.compareAt) : null,
          merged.image ?? null,
          merged.description ?? null,
          merged.info != null ? JSON.stringify(merged.info) : null,
          merged.active !== false ? 1 : 0,
          merged.updatedAt,
          String(id)
        )
        .run();

      return this.getProduct(id);
    },

    async deleteProduct(id) {
      const res = await db.prepare("DELETE FROM products WHERE id = ?").bind(String(id)).run();
      const changes = res && res.meta && typeof res.meta.changes === "number" ? res.meta.changes : 0;
      return changes > 0;
    },

    async insertOrder(order) {
      const now = new Date().toISOString();
      const id = order.id || crypto.randomUUID();
      const charged = order.charged ? 1 : 0;
      const chargedAt = charged ? order.chargedAt || now : null;
      const createdAt = order.createdAt || now;

      await db
        .prepare(
          "INSERT INTO orders (id, product_id, amount, customer, payment, tracking, charged, charged_at, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(
          id,
          order.productId ?? null,
          order.amount != null ? Number(order.amount) : null,
          JSON.stringify(order.customer || {}),
          JSON.stringify(order.payment || {}),
          JSON.stringify(order.tracking || {}),
          charged,
          chargedAt,
          createdAt
        )
        .run();

      const row = await db
        .prepare(
          "SELECT id, product_id, amount, customer, payment, tracking, charged, charged_at, created_at FROM orders WHERE id = ?"
        )
        .bind(id)
        .first();
      return mapOrderRow(row);
    },

    async listOrders(options = {}) {
      const limit = Number.isInteger(options.limit) && options.limit > 0 ? options.limit : 200;
      const offset = Number.isInteger(options.offset) && options.offset > 0 ? options.offset : 0;
      const { results } = await db
        .prepare(
          "SELECT id, product_id, amount, customer, payment, tracking, charged, charged_at, created_at FROM orders ORDER BY created_at DESC, rowid DESC LIMIT ? OFFSET ?"
        )
        .bind(limit, offset)
        .all();
      return (results || []).map(mapOrderRow);
    },

    async setCharged(id, charged = true) {
      const flag = charged ? 1 : 0;
      const chargedAt = flag ? new Date().toISOString() : null;
      const res = await db
        .prepare("UPDATE orders SET charged = ?, charged_at = ? WHERE id = ?")
        .bind(flag, chargedAt, String(id))
        .run();
      const changes = res && res.meta && typeof res.meta.changes === "number" ? res.meta.changes : 0;
      if (changes === 0) return null;

      const row = await db
        .prepare(
          "SELECT id, product_id, amount, customer, payment, tracking, charged, charged_at, created_at FROM orders WHERE id = ?"
        )
        .bind(String(id))
        .first();
      return mapOrderRow(row);
    },

    async putMedia(key, content, contentType = "application/octet-stream") {
      if (!media) throw new Error("Missing env.MEDIA binding");
      const safeKey = sanitizeMediaKey(key);
      const body = typeof content === "string" ? new TextEncoder().encode(content) : content;
      await media.put(safeKey, body, {
        httpMetadata: { contentType },
      });
      const size = body && typeof body.byteLength === "number" ? body.byteLength : 0;
      return { key: safeKey, contentType, size };
    },

    async getMedia(key) {
      if (!media) throw new Error("Missing env.MEDIA binding");
      const safeKey = sanitizeMediaKey(key);
      const obj = await media.get(safeKey);
      if (!obj) return null;
      const data = new Uint8Array(await obj.arrayBuffer());
      const contentType =
        (obj.httpMetadata && obj.httpMetadata.contentType) || "application/octet-stream";
      return { key: safeKey, data, contentType };
    },
  };
}

export default createD1Store;
