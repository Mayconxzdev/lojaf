const fs = require("fs");
const fsp = fs.promises;
const path = require("path");
const crypto = require("crypto");

const ROOT_DIR = path.resolve(__dirname, "..", "..");
const DEFAULT_DATA_FILE = path.join(ROOT_DIR, ".dev", "data.json");
const DEFAULT_MEDIA_DIR = path.join(ROOT_DIR, ".dev", "media");
const DEFAULT_SEED_FILE = path.join(ROOT_DIR, "content", "site.json");

/**
 * @param {string} filePath
 * @param {string|Buffer} content
 */
async function atomicWrite(filePath, content) {
  await fsp.mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  try {
    await fsp.writeFile(tmpPath, content);
    await fsp.rename(tmpPath, filePath);
  } catch (err) {
    try {
      await fsp.unlink(tmpPath);
    } catch (_) {}
    throw err;
  }
}

/**
 * @param {string} filePath
 * @returns {Promise<Object<string, any>>}
 */
async function readJsonFallback(filePath) {
  try {
    const raw = await fsp.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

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

/**
 * @param {{ dataFile?: string, mediaDir?: string, seedFile?: string }} [options]
 * @returns {import("./store").Store}
 */
function createFileStore(options = {}) {
  const dataFile = options.dataFile || DEFAULT_DATA_FILE;
  const mediaDir = options.mediaDir || DEFAULT_MEDIA_DIR;
  const seedFile = options.seedFile || DEFAULT_SEED_FILE;

  let writeQueue = Promise.resolve();

  function enqueue(fn) {
    const run = writeQueue.then(fn, fn);
    writeQueue = run.then(
      () => {},
      () => {}
    );
    return run;
  }

  async function ensureSeeded() {
    try {
      await fsp.access(dataFile, fs.constants.F_OK);
      return;
    } catch (_) {}

    const site = await readJsonFallback(seedFile);
    const seedProducts = Array.isArray(site.products)
      ? site.products.map((p) => ({
          ...p,
          active: p.active !== undefined ? Boolean(p.active) : true,
        }))
      : [];

    const initial = {
      config: {},
      products: seedProducts,
      orders: [],
    };

    await atomicWrite(dataFile, JSON.stringify(initial, null, 2));
  }

  async function loadData() {
    await ensureSeeded();
    const raw = await readJsonFallback(dataFile);
    return {
      config: raw.config && typeof raw.config === "object" && !Array.isArray(raw.config) ? raw.config : {},
      products: Array.isArray(raw.products) ? raw.products : [],
      orders: Array.isArray(raw.orders) ? raw.orders : [],
    };
  }

  async function saveData(data) {
    await atomicWrite(dataFile, JSON.stringify(data, null, 2));
  }

  return {
    async getConfig() {
      const data = await loadData();
      return { ...data.config };
    },

    async setConfig(patch) {
      return enqueue(async () => {
        const data = await loadData();
        const next = patch && typeof patch === "object" && !Array.isArray(patch) ? { ...data.config, ...patch } : data.config;
        data.config = next;
        await saveData(data);
        return { ...data.config };
      });
    },

    async listProducts() {
      const data = await loadData();
      return data.products.map((p) => ({ ...p }));
    },

    async listActive() {
      const data = await loadData();
      return data.products.filter((p) => p.active !== false).map((p) => ({ ...p }));
    },

    async getProduct(id) {
      const data = await loadData();
      const found = data.products.find((p) => p.id === id);
      return found ? { ...found } : null;
    },

    async createProduct(product) {
      return enqueue(async () => {
        const data = await loadData();
        const now = new Date().toISOString();
        const id = product.id || crypto.randomUUID();
        if (data.products.some((p) => p.id === id)) {
          throw new Error(`Product already exists: ${id}`);
        }
        const created = {
          ...product,
          id,
          active: product.active !== undefined ? Boolean(product.active) : true,
          createdAt: product.createdAt || now,
          updatedAt: now,
        };
        data.products.push(created);
        await saveData(data);
        return { ...created };
      });
    },

    async updateProduct(id, patch) {
      return enqueue(async () => {
        const data = await loadData();
        const idx = data.products.findIndex((p) => p.id === id);
        if (idx === -1) return null;
        const updated = {
          ...data.products[idx],
          ...patch,
          id,
          updatedAt: new Date().toISOString(),
        };
        data.products[idx] = updated;
        await saveData(data);
        return { ...updated };
      });
    },

    async deleteProduct(id) {
      return enqueue(async () => {
        const data = await loadData();
        const before = data.products.length;
        data.products = data.products.filter((p) => p.id !== id);
        if (data.products.length === before) return false;
        await saveData(data);
        return true;
      });
    },

    async insertOrder(order) {
      return enqueue(async () => {
        const data = await loadData();
        const now = new Date().toISOString();
        const created = {
          ...order,
          id: order.id || crypto.randomUUID(),
          charged: Boolean(order.charged),
          chargedAt: order.charged ? order.chargedAt || now : null,
          createdAt: order.createdAt || now,
        };
        data.orders.unshift(created);
        await saveData(data);
        return { ...created };
      });
    },

    async listOrders(options = {}) {
      const data = await loadData();
      const offset = Number.isInteger(options.offset) && options.offset > 0 ? options.offset : 0;
      const limit = Number.isInteger(options.limit) && options.limit > 0 ? options.limit : data.orders.length;
      return data.orders.slice(offset, offset + limit).map((o) => ({ ...o }));
    },

    async setCharged(id, charged = true) {
      return enqueue(async () => {
        const data = await loadData();
        const idx = data.orders.findIndex((o) => o.id === id);
        if (idx === -1) return null;
        const flag = Boolean(charged);
        const updated = {
          ...data.orders[idx],
          charged: flag,
          chargedAt: flag ? new Date().toISOString() : null,
        };
        data.orders[idx] = updated;
        await saveData(data);
        return { ...updated };
      });
    },

    async putMedia(key, content, contentType = "application/octet-stream") {
      const safeKey = sanitizeMediaKey(key);
      const targetPath = path.resolve(mediaDir, safeKey);
      if (!targetPath.startsWith(path.resolve(mediaDir) + path.sep)) {
        throw new Error("Invalid media path");
      }
      const buf = Buffer.isBuffer(content) ? content : Buffer.from(content);
      await atomicWrite(targetPath, buf);
      await atomicWrite(`${targetPath}.meta.json`, JSON.stringify({ key: safeKey, contentType }));
      return { key: safeKey, contentType, size: buf.length };
    },

    async getMedia(key) {
      const safeKey = sanitizeMediaKey(key);
      const targetPath = path.resolve(mediaDir, safeKey);
      if (!targetPath.startsWith(path.resolve(mediaDir) + path.sep)) {
        return null;
      }
      try {
        const data = await fsp.readFile(targetPath);
        const meta = await readJsonFallback(`${targetPath}.meta.json`);
        return {
          key: safeKey,
          data,
          contentType: typeof meta.contentType === "string" ? meta.contentType : "application/octet-stream",
        };
      } catch (_) {
        return null;
      }
    },
  };
}

const defaultStore = createFileStore();

module.exports = {
  ...defaultStore,
  createFileStore,
};
