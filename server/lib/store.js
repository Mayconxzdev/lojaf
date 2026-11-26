/**
 * @typedef {Object} ProductInfo
 * @property {string} [conteudo]
 * @property {string} [modoDeUso]
 * @property {string} [validade]
 * @property {string} [origem]
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {number} price
 * @property {number} [compareAt]
 * @property {string} [image]
 * @property {string} [description]
 * @property {ProductInfo} [info]
 * @property {boolean} [active]
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} [productId]
 * @property {number} [amount]
 * @property {Object<string, any>} [customer]
 * @property {Object<string, any>} [payment]
 * @property {Object<string, any>} [tracking]
 * @property {boolean} [charged]
 * @property {string|null} [chargedAt]
 * @property {string} [createdAt]
 */

/**
 * @typedef {Object} MediaEntry
 * @property {string} key
 * @property {Buffer} data
 * @property {string} [contentType]
 */

/**
 * Contrato de persistência da aplicação.
 *
 * @typedef {Object} Store
 * @property {() => Promise<Object<string, any>>} getConfig
 * @property {(patch: Object<string, any>) => Promise<Object<string, any>>} setConfig
 * @property {() => Promise<Product[]>} listProducts
 * @property {() => Promise<Product[]>} listActive
 * @property {(id: string) => Promise<Product|null>} getProduct
 * @property {(product: Product) => Promise<Product>} createProduct
 * @property {(id: string, patch: Partial<Product>) => Promise<Product|null>} updateProduct
 * @property {(id: string) => Promise<boolean>} deleteProduct
 * @property {(order: Partial<Order>) => Promise<Order>} insertOrder
 * @property {(options?: { limit?: number, offset?: number }) => Promise<Order[]>} listOrders
 * @property {(id: string, charged?: boolean) => Promise<Order|null>} setCharged
 * @property {(key: string, data: Buffer|Uint8Array|string, contentType?: string) => Promise<{ key: string, contentType: string, size: number }>} putMedia
 * @property {(key: string) => Promise<MediaEntry|null>} getMedia
 */

module.exports = {};
