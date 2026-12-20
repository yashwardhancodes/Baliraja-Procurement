// Baliraja Farm Fresh — supplier sheet backend (Express + PostgreSQL), for Render.
// Stores each entry in Postgres (Supabase). Also serves /public, so it works without a separate frontend.
//
// Env vars:
//   DATABASE_URL     Postgres connection string. Supabase: use the Session pooler string
//                    (Connect > Session pooler, host *.pooler.supabase.com, port 5432);
//                    the "Direct connection" host is IPv6-only and Render can't reach it.
//   ADMIN_KEY        long random string; needed to list or export submissions
//   ALLOWED_ORIGINS  comma-separated frontend origins allowed to call the API,
//                    e.g. https://baliraja-supplier-form.vercel.app
//   PORT             set by Render automatically

const path = require("path");
const express = require("express");
const { Pool } = require("pg");
// One field list per form: frozen vegetables and spices.
const FORM_SECTIONS = { veg: require("./public/fields.js"), spices: require("./public/spice-fields.js") };

const { DATABASE_URL, ADMIN_KEY, PORT = 3000 } = process.env;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim().replace(/\/+$/, "")).filter(Boolean);
if (!DATABASE_URL) { console.error("DATABASE_URL is not set"); process.exit(1); }
if (!ADMIN_KEY || ADMIN_KEY.length < 16) { console.error("ADMIN_KEY must be set (16+ characters)"); process.exit(1); }

const isLocal = /localhost|127\.0\.0\.1/.test(DATABASE_URL);
const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: isLocal ? false : { rejectUnauthorized: false },
  max: 5,                       // stay well under Supabase pooler limits
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});
pool.on("error", e => console.error("Postgres pool error", e.message));

const toFields = sections => sections.flatMap(s => s.fields.map(([id, label, type, extra]) => ({ id, label: label.replace(/\*$/, ""), req: label.endsWith("*"), type, extra })));
const FORMS = Object.fromEntries(Object.entries(FORM_SECTIONS).map(([k, v]) => [k, toFields(v)]));

async function migrate() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS supplier_submissions (
      id          BIGSERIAL PRIMARY KEY,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
      product     TEXT NOT NULL,
      supplier    TEXT NOT NULL,
      mobile      TEXT NOT NULL,
      state       TEXT,
      price_kg    NUMERIC,
      employee    TEXT NOT NULL,
      entry_date  DATE,
      data        JSONB NOT NULL
    );
    CREATE INDEX IF NOT EXISTS supplier_submissions_product_idx  ON supplier_submissions (lower(product));
    CREATE INDEX IF NOT EXISTS supplier_submissions_supplier_idx ON supplier_submissions (lower(supplier));
    -- Which form the entry came from. Entries made before the spice form existed are vegetables.
    ALTER TABLE supplier_submissions ADD COLUMN IF NOT EXISTS form TEXT NOT NULL DEFAULT 'veg';
    CREATE INDEX IF NOT EXISTS supplier_submissions_form_idx ON supplier_submissions (form, created_at DESC);
  `);
}

// Keep only known fields, with the right shape, and check the required ones.
function clean(input, fields) {
  if (!input || typeof input !== "object") return { error: "Missing data" };
  const out = {}, missing = [];
  for (const f of fields) {
    let v = input[f.id];
    if (f.type === "m") v = Array.isArray(v) ? v.filter(x => typeof x === "string" && f.extra.includes(x)) : [];
    else if (f.type === "sign") v = v === true;
    else if (f.type === "n") { v = v === null || v === "" || v === undefined ? null : Number(v); if (v !== null && (!Number.isFinite(v) || v < 0)) v = null; }
    else if (f.type === "yn") v = v === "Yes" || v === "No" ? v : "";
    else if (f.type === "s") v = typeof v === "string" && f.extra.includes(v) ? v : "";
    else if (f.type === "d") v = typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
    else v = typeof v === "string" ? v.trim().slice(0, f.type === "ta" ? 4000 : 300) : "";
    out[f.id] = v;
    const empty = Array.isArray(v) ? !v.length : v === "" || v === null || v === false;
    if (f.req && empty) missing.push(f.label);
  }
  if (missing.length) return { error: "Please fill: " + missing.join(", ") };
  if (!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(out.mobile.replace(/[\s-]/g, ""))) return { error: "Mobile number looks wrong" };
  return { data: out };
}

// Small in-memory rate limit: 30 submissions per IP per 10 minutes.
const hits = new Map();
function rateLimit(req, res, next) {
  const ip = req.ip, now = Date.now(), win = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter(t => now - t < win);
  if (list.length >= 30) return res.status(429).json({ error: "Too many submissions. Try again in a few minutes." });
  list.push(now); hits.set(ip, list); next();
}

function requireAdmin(req, res, next) {
  const key = req.get("x-admin-key") || "";
  const a = Buffer.from(key), b = Buffer.from(ADMIN_KEY);
  if (a.length !== b.length || !require("crypto").timingSafeEqual(a, b)) return res.status(401).json({ error: "Unauthorized" });
  next();
}

const app = express();
app.set("trust proxy", 1); // Render sits behind a proxy
app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));
app.use((req, res, next) => { res.set("X-Content-Type-Options", "nosniff"); res.set("Referrer-Policy", "same-origin"); next(); });

// CORS: let the Vercel-hosted frontend call /api/*.
app.use("/api", (req, res, next) => {
  const origin = req.get("origin");
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Vary", "Origin");
    res.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type, x-admin-key");
    res.set("Access-Control-Max-Age", "600");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  next();
});
app.use(express.static(path.join(__dirname, "public")));

app.get("/healthz", (req, res) => res.send("ok"));

app.post("/api/submissions", rateLimit, async (req, res) => {
  const form = (req.body && req.body.form) || "veg"; // older pages send no form: those are vegetables
  if (!FORMS[form]) return res.status(400).json({ error: "Unknown form" });
  const { data, error } = clean(req.body.data, FORMS[form]);
  if (error) return res.status(400).json({ error });
  const price = data.price_kg ?? data.whole_price_kg ?? data.powder_price_kg ?? null;
  try {
    const { rows } = await pool.query(
      `INSERT INTO supplier_submissions (form, product, supplier, mobile, state, price_kg, employee, entry_date, data)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id, created_at`,
      [form, data.product, data.supplier, data.mobile, data.state || null, price, data.employee_name, data.entry_date || null, data]
    );
    res.status(201).json(rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: "Couldn't save. Try again." }); }
});

app.get("/api/submissions", requireAdmin, async (req, res) => {
  try {
    const form = req.query.form;
    if (form && !FORMS[form]) return res.status(400).json({ error: "Unknown form" });
    const { rows } = form
      ? await pool.query(`SELECT id, form, created_at, data FROM supplier_submissions WHERE form = $1 ORDER BY created_at DESC LIMIT 2000`, [form])
      : await pool.query(`SELECT id, form, created_at, data FROM supplier_submissions ORDER BY created_at DESC LIMIT 2000`);
    res.json(rows);
  } catch (e) { console.error(e); res.status(500).json({ error: "Couldn't load" }); }
});

app.delete("/api/submissions/:id", requireAdmin, async (req, res) => {
  if (!/^\d+$/.test(req.params.id)) return res.status(400).json({ error: "Bad id" });
  try { await pool.query(`DELETE FROM supplier_submissions WHERE id = $1`, [req.params.id]); res.status(204).end(); }
  catch (e) { console.error(e); res.status(500).json({ error: "Couldn't delete" }); }
});

migrate()
  .then(() => app.listen(PORT, () => console.log("Listening on " + PORT)))
  .catch(e => { console.error("Migration failed", e); process.exit(1); });
