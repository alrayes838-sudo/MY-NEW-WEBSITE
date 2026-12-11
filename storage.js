const fs = require("node:fs");
const path = require("node:path");

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const USE_POSTGRES = Boolean(process.env.DATABASE_URL);
const defaults = {
  settings: {
    storeName: "AL-RAYES",
    currency: "LKR",
    heroEyebrow: "CAR RENTAL & MODIFICATION",
    heroTitle: "DRIVE YOUR WAY.",
    heroDescription: "Find the right modification parts, or enquire about a rental for your next drive. Al-Rayes keeps the details simple and the experience personal.",
    aboutText: "From a sharper stance to a more engaging drive, we help you find the modification parts that fit your plans.",
    logoUrl: "/assets/al-rayes-logo.jpeg"
  },
  products: []
};

let pool;

function filePath(key) {
  return path.join(DATA_DIR, `${key}.json`);
}

function readFile(key, fallback) {
  try { return JSON.parse(fs.readFileSync(filePath(key), "utf8")); }
  catch { return fallback; }
}

function writeFile(key, value) {
  const target = filePath(key);
  const temporary = `${target}.tmp`;
  fs.writeFileSync(temporary, JSON.stringify(value, null, 2), { mode: 0o600 });
  fs.renameSync(temporary, target);
}

async function initStorage() {
  if (USE_POSTGRES) {
    const { Pool } = require("pg");
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 10, connectionTimeoutMillis: 10000 });
    await pool.query(`
      CREATE TABLE IF NOT EXISTS alrayes_store_data (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL
      );
      CREATE TABLE IF NOT EXISTS alrayes_orders (
        id TEXT PRIMARY KEY,
        reference TEXT NOT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL,
        status TEXT NOT NULL,
        payload JSONB NOT NULL
      );
      CREATE INDEX IF NOT EXISTS alrayes_orders_created_at_idx
        ON alrayes_orders (created_at DESC);
    `);

    // On the first database-backed start, keep any existing local catalogue,
    // admin hash, and orders. A hosted install with no local files gets defaults.
    for (const [key, value] of Object.entries({ settings: defaults.settings, products: defaults.products, admin: null })) {
      const existingFile = readFile(key, undefined);
      const initialValue = existingFile === undefined ? value : existingFile;
      await pool.query(
        "INSERT INTO alrayes_store_data (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING",
        [key, JSON.stringify(initialValue)]
      );
    }
    const localOrders = readFile("orders", []);
    for (const order of localOrders) {
      await pool.query(
        "INSERT INTO alrayes_orders (id, reference, created_at, status, payload) VALUES ($1, $2, $3, $4, $5::jsonb) ON CONFLICT (id) DO NOTHING",
        [order.id, order.reference, order.createdAt, order.status || "new", JSON.stringify(order)]
      );
    }
    await pool.query("SELECT 1");
    return;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("DATABASE_URL is required in production. Add a PostgreSQL database and set DATABASE_URL.");
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(filePath("settings"))) writeFile("settings", defaults.settings);
  else {
    const settings = readFile("settings", defaults.settings);
    if (settings.storeName === "RØUGE") writeFile("settings", defaults.settings);
  }
  if (!fs.existsSync(filePath("products"))) writeFile("products", defaults.products);
  if (!fs.existsSync(filePath("orders"))) writeFile("orders", []);
}

async function getData(key, fallback) {
  if (!USE_POSTGRES) return readFile(key, fallback);
  const result = await pool.query("SELECT value FROM alrayes_store_data WHERE key = $1", [key]);
  return result.rowCount ? result.rows[0].value : fallback;
}

async function setData(key, value) {
  if (!USE_POSTGRES) return writeFile(key, value);
  await pool.query(
    "INSERT INTO alrayes_store_data (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value",
    [key, JSON.stringify(value)]
  );
}

async function createAdminIfMissing(admin) {
  if (!USE_POSTGRES) {
    if (readFile("admin", null)) return false;
    writeFile("admin", admin);
    return true;
  }
  const result = await pool.query(
    "UPDATE alrayes_store_data SET value = $1::jsonb WHERE key = 'admin' AND value = 'null'::jsonb RETURNING key",
    [JSON.stringify(admin)]
  );
  return result.rowCount > 0;
}

async function getOrders() {
  if (!USE_POSTGRES) return readFile("orders", []);
  const result = await pool.query("SELECT payload FROM alrayes_orders ORDER BY created_at DESC");
  return result.rows.map(row => row.payload);
}

async function addOrder(order) {
  if (!USE_POSTGRES) {
    const orders = readFile("orders", []);
    orders.push(order);
    writeFile("orders", orders);
    return;
  }
  await pool.query(
    "INSERT INTO alrayes_orders (id, reference, created_at, status, payload) VALUES ($1, $2, $3, $4, $5::jsonb)",
    [order.id, order.reference, order.createdAt, order.status, JSON.stringify(order)]
  );
}

async function updateOrderStatus(id, status) {
  if (!USE_POSTGRES) {
    const orders = readFile("orders", []);
    const order = orders.find(item => item.id === id);
    if (!order) return false;
    order.status = status;
    writeFile("orders", orders);
    return true;
  }
  const result = await pool.query(
    "UPDATE alrayes_orders SET status = $2, payload = jsonb_set(payload, '{status}', to_jsonb($2::text), false) WHERE id = $1",
    [id, status]
  );
  return result.rowCount > 0;
}

async function closeStorage() {
  if (pool) await pool.end();
}

module.exports = {
  defaults,
  initStorage,
  getData,
  setData,
  createAdminIfMissing,
  getOrders,
  addOrder,
  updateOrderStatus,
  closeStorage,
  isPostgres: USE_POSTGRES
};
