const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const dns = require("dns");
const https = require("https");
const { Pool } = require("pg");
const { OAuth2Client } = require("google-auth-library");

const SESSION_COOKIE = "crestui_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days
const MAX_BODY_BYTES = 32 * 1024;

const envMtimes = {};

function loadDotEnv(forceCheck = false) {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.join(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    let mtime = 0;
    try {
      mtime = fs.statSync(filePath).mtimeMs;
    } catch {}
    if (!forceCheck && envMtimes[filePath] === mtime) continue;
    if (forceCheck && envMtimes[filePath] === mtime) continue;
    const isUpdate = envMtimes[filePath] !== undefined;
    envMtimes[filePath] = mtime;

    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (process.env[key] === undefined || isUpdate) {
        if (key === "DATABASE_URL" && process.env[key] !== val) {
          if (globalThis.__crestuiPgPool) {
            globalThis.__crestuiPgPool.end().catch(() => {});
            globalThis.__crestuiPgPool = null;
          }
          globalThis.__crestuiSchemaPromise = null;
          globalThis.__crestuiSchemaReady = false;
          globalThis.__crestuiUseNeonHttp = false;
          globalThis.__crestuiNeonDnsCache = null;
        }
        process.env[key] = val;
      }
    }
  }
}

function getDatabaseUrl() {
  loadDotEnv(true);
  return (process.env.DATABASE_URL || "").trim();
}

function getGoogleClientId() {
  loadDotEnv(true);
  return (process.env.GOOGLE_CLIENT_ID || "").trim();
}

function isNeonDatabase(url) {
  try {
    return new URL(url).hostname.endsWith(".neon.tech");
  } catch {
    return false;
  }
}

function isNetworkOrTimeoutError(err) {
  if (!err) return false;
  const msg = String(err.message || "");
  const code = String(err.code || "");
  return (
    code === "ECONNRESET" ||
    code === "ETIMEDOUT" ||
    code === "ECONNREFUSED" ||
    code === "EAI_AGAIN" ||
    code === "ENOTFOUND" ||
    msg.includes("Connection terminated") ||
    msg.includes("timeout") ||
    msg.includes("TLS connection")
  );
}

async function resolveNeonIps(hostname) {
  const cache = globalThis.__crestuiNeonDnsCache;
  if (cache && cache.hostname === hostname && Date.now() - cache.ts < 5 * 60 * 1000 && cache.ips.length) {
    return cache.ips;
  }
  try {
    const addrs = await dns.promises.lookup(hostname, { family: 4, all: true });
    const ips = addrs.map((a) => a.address).filter(Boolean);
    if (ips.length) {
      globalThis.__crestuiNeonDnsCache = { hostname, ips, ts: Date.now() };
      return ips;
    }
  } catch {}
  return [hostname];
}

function neonHttpRequestOnce(ip, hostname, connStr, query, params, timeoutMs) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query, params });
    let settled = false;
    const req = https.request(
      {
        host: ip,
        port: 443,
        servername: hostname,
        path: "/sql",
        method: "POST",
        agent: false,
        headers: {
          Host: hostname,
          "Neon-Connection-String": connStr,
          "Content-Type": "application/json",
          "Neon-Array-Mode": "false",
          "Neon-Raw-Text-Output": "false",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => {
          data += chunk;
        });
        res.on("end", () => {
          if (settled) return;
          settled = true;
          clearTimeout(hardTimer);
          let parsed = null;
          try {
            parsed = JSON.parse(data);
          } catch {}
          if (res.statusCode >= 200 && res.statusCode < 300 && parsed) {
            return resolve({
              rows: Array.isArray(parsed.rows) ? parsed.rows : [],
              rowCount: typeof parsed.rowCount === "number" ? parsed.rowCount : (parsed.rows ? parsed.rows.length : 0),
            });
          }
          const err = new Error((parsed && parsed.message) || `Neon HTTP SQL error (${res.statusCode})`);
          if (parsed && parsed.code) err.code = parsed.code;
          err.isSqlError = res.statusCode >= 400 && res.statusCode < 500 && Boolean(parsed && parsed.code);
          reject(err);
        });
      }
    );
    const hardTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      const err = new Error("Neon HTTPS SQL timeout");
      err.code = "ETIMEDOUT";
      req.destroy(err);
      reject(err);
    }, timeoutMs);
    req.on("error", (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(hardTimer);
      reject(err);
    });
    req.write(body);
    req.end();
  });
}

async function neonHttpQuery(text, params = []) {
  const url = getDatabaseUrl();
  const hostname = new URL(url).hostname;
  const ips = await resolveNeonIps(hostname);
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    const ip = ips[attempt % ips.length];
    try {
      return await neonHttpRequestOnce(ip, hostname, url, text, params, 7500);
    } catch (err) {
      if (err && err.isSqlError) throw err;
      lastErr = err;
    }
  }
  throw lastErr;
}

function getPool() {
  const url = getDatabaseUrl();
  if (!url) {
    const err = new Error(
      "DATABASE_URL is not configured. Add your Neon PostgreSQL connection string to .env or Vercel Environment Variables."
    );
    err.statusCode = 503;
    throw err;
  }

  if (!globalThis.__crestuiPgPool) {
    const isLocal = url.includes("localhost") || url.includes("127.0.0.1");
    const disableSsl = url.includes("sslmode=disable");
    const isNeon = isNeonDatabase(url);
    globalThis.__crestuiPgPool = new Pool({
      connectionString: url,
      max: 3,
      idleTimeoutMillis: 5000,
      connectionTimeoutMillis: isNeon ? 2500 : 8000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 5000,
      allowExitOnIdle: true,
      ssl: disableSsl || (isLocal && !url.includes("sslmode=require")) ? false : { rejectUnauthorized: false },
    });
    globalThis.__crestuiPgPool.on("error", () => {
      globalThis.__crestuiPgPool = null;
    });
  }
  return globalThis.__crestuiPgPool;
}

async function execSql(text, params = []) {
  const url = getDatabaseUrl();
  if (!url) {
    const err = new Error(
      "DATABASE_URL is not configured. Add your Neon PostgreSQL connection string to .env or Vercel Environment Variables."
    );
    err.statusCode = 503;
    throw err;
  }
  const isNeon = isNeonDatabase(url);
  if (isNeon && globalThis.__crestuiUseNeonHttp) {
    return neonHttpQuery(text, params);
  }
  try {
    return await getPool().query(text, params);
  } catch (err) {
    if (isNetworkOrTimeoutError(err)) {
      if (globalThis.__crestuiPgPool) {
        globalThis.__crestuiPgPool.end().catch(() => {});
        globalThis.__crestuiPgPool = null;
      }
      if (isNeon) {
        globalThis.__crestuiUseNeonHttp = true;
        return neonHttpQuery(text, params);
      }
      return await getPool().query(text, params);
    }
    throw err;
  }
}

async function ensureSchema() {
  if (globalThis.__crestuiSchemaReady) return;
  if (!globalThis.__crestuiSchemaPromise) {
    globalThis.__crestuiSchemaPromise = (async () => {
      const check = await execSql(
        `SELECT
           to_regclass('public.users') AS users_tbl,
           to_regclass('public.sessions') AS sessions_tbl,
           EXISTS (
             SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'username'
           ) AS has_username_col,
           to_regclass('public.idx_users_username_lower') AS username_idx`
      );
      const row = (check.rows && check.rows[0]) || {};
      if (!row.users_tbl) {
        await execSql(`
          CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            username TEXT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT,
            provider TEXT NOT NULL DEFAULT 'local',
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `);
      } else if (!row.has_username_col) {
        await execSql(`ALTER TABLE users ADD COLUMN IF NOT EXISTS username TEXT`);
      }
      if (!row.username_idx) {
        await execSql(`CREATE UNIQUE INDEX IF NOT EXISTS idx_users_username_lower ON users (LOWER(username)) WHERE username IS NOT NULL`);
      }
      if (!row.sessions_tbl) {
        await execSql(`
          CREATE TABLE IF NOT EXISTS sessions (
            id TEXT PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            expires_at TIMESTAMPTZ NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
          )
        `);
        await execSql(`CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id)`);
      }
      globalThis.__crestuiSchemaReady = true;
    })().catch((err) => {
      globalThis.__crestuiSchemaPromise = null;
      throw err;
    });
  }
  await globalThis.__crestuiSchemaPromise;
}

async function runQuery(text, params = []) {
  await ensureSchema();
  return execSql(text, params);
}

async function warmUpDb() {
  if (!getDatabaseUrl()) return;
  try {
    await ensureSchema();
  } catch {}
}

function hashPassword(password) {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString("hex");
    crypto.scrypt(password, salt, 64, (err, derived) => {
      if (err) return reject(err);
      resolve(`${salt}:${derived.toString("hex")}`);
    });
  });
}

function verifyPassword(password, storedHash) {
  return new Promise((resolve, reject) => {
    const parts = String(storedHash || "").split(":");
    if (parts.length !== 2) return resolve(false);
    const [salt, keyHex] = parts;
    const expected = Buffer.from(keyHex, "hex");
    crypto.scrypt(password, salt, 64, (err, derived) => {
      if (err) return reject(err);
      if (derived.length !== expected.length) return resolve(false);
      resolve(crypto.timingSafeEqual(derived, expected));
    });
  });
}

function hashToken(rawToken) {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) out[key] = decodeURIComponent(val);
  }
  return out;
}

function isSecureRequest(req) {
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  return proto === "https" || Boolean(req.socket && req.socket.encrypted);
}

function setSecurityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
}

function getClientIp(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || (req.socket && req.socket.remoteAddress) || "unknown";
}

function checkRateLimit(bucket, req, maxRequests = 15, windowMs = 5 * 60 * 1000) {
  if (!globalThis.__crestuiRateLimits) globalThis.__crestuiRateLimits = new Map();
  const store = globalThis.__crestuiRateLimits;
  const now = Date.now();
  const key = `${bucket}:${getClientIp(req)}`;
  const prev = store.get(key) || [];
  const recent = prev.filter((ts) => now - ts < windowMs);
  if (recent.length >= maxRequests) {
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - recent[0])) / 1000));
    return { allowed: false, retryAfterSec };
  }
  recent.push(now);
  store.set(key, recent);
  if (store.size > 2000) {
    for (const [k, list] of store.entries()) {
      if (!list.length || now - list[list.length - 1] >= windowMs) store.delete(k);
    }
  }
  return { allowed: true };
}

function verifySameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const expectedHost = String(req.headers["x-forwarded-host"] || req.headers.host || "").trim().toLowerCase();
  if (!expectedHost) return false;
  try {
    return new URL(origin).host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}

function setSessionCookie(req, res, rawToken, maxAgeSeconds = SESSION_TTL_SECONDS) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(rawToken)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isSecureRequest(req)) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  setSecurityHeaders(res);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    if (Buffer.byteLength(req.body, "utf8") > MAX_BODY_BYTES) {
      const err = new Error("Request body too large.");
      err.statusCode = 413;
      throw err;
    }
    try {
      return JSON.parse(req.body || "{}");
    } catch {
      const err = new Error("Invalid JSON request body.");
      err.statusCode = 400;
      throw err;
    }
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    let size = 0;
    let tooLarge = false;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        tooLarge = true;
        return;
      }
      raw += chunk.toString("utf8");
    });
    req.on("end", () => {
      if (tooLarge) {
        const err = new Error("Request body too large.");
        err.statusCode = 413;
        return reject(err);
      }
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        const err = new Error("Invalid JSON request body.");
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

async function createSession(userId, userObj = null) {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  await runQuery(
    `WITH cleaned AS (
       DELETE FROM sessions WHERE user_id = $2 AND expires_at <= NOW()
     )
     INSERT INTO sessions (id, user_id, expires_at)
     VALUES ($1, $2, NOW() + ($3 || ' seconds')::interval)`,
    [tokenHash, userId, String(SESSION_TTL_SECONDS)]
  );
  if (userObj) cacheSessionUser(tokenHash, userObj);
  return rawToken;
}

function getSessionCache() {
  if (!globalThis.__crestuiSessionCache) globalThis.__crestuiSessionCache = new Map();
  return globalThis.__crestuiSessionCache;
}

function getSessionInFlight() {
  if (!globalThis.__crestuiSessionInFlight) globalThis.__crestuiSessionInFlight = new Map();
  return globalThis.__crestuiSessionInFlight;
}

function cacheSessionUser(tokenHash, user) {
  if (!tokenHash) return;
  const cache = getSessionCache();
  cache.set(tokenHash, { user: user || null, cachedUntil: Date.now() + 60 * 1000 });
  if (cache.size > 2000) {
    const now = Date.now();
    for (const [k, v] of cache.entries()) {
      if (v.cachedUntil <= now) cache.delete(k);
    }
  }
}

function invalidateSessionCache(tokenHash) {
  if (!tokenHash) return;
  getSessionCache().delete(tokenHash);
}

function handleError(res, err) {
  const status = err.statusCode || 500;
  const message = status >= 500 && !err.statusCode ? "Internal server error." : err.message;
  if (status >= 500) console.error("[auth]", err);
  if (status === 413) res.setHeader("Connection", "close");
  sendJson(res, status, { error: message });
}

function validatePassword(rawPassword, { required = true } = {}) {
  const password = String(rawPassword || "");
  if (!password) {
    return required ? { error: "Password must be at least 8 characters." } : { password: "" };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }
  if (password.length > 128) {
    return { error: "Password must be 128 characters or fewer." };
  }
  if (!/\S/.test(password)) {
    return { error: "Password cannot be only spaces." };
  }
  return { password };
}

function validateUsername(raw) {
  const username = String(raw || "").trim();
  if (!username) {
    return { error: "Please choose a username." };
  }
  if (!/^[a-zA-Z0-9._-]{3,30}$/.test(username)) {
    return { error: "Username must be 3 to 30 characters using only letters, numbers, '.', '_', or '-'." };
  }
  return { username };
}

function isDuplicateUsernameError(dbErr) {
  const txt = `${(dbErr && dbErr.constraint) || ""} ${(dbErr && dbErr.message) || ""}`.toLowerCase();
  return txt.includes("username");
}

async function handleSignup(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!verifySameOrigin(req)) return sendJson(res, 403, { error: "Cross-origin request blocked." });
  const rate = checkRateLimit("signup", req, 12, 10 * 60 * 1000);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    return sendJson(res, 429, { error: "Too many signup attempts. Please wait a few minutes and try again." });
  }
  try {
    const body = await readJsonBody(req);
    const { username, error: usernameErr } = validateUsername(body.username || body.name);
    const email = String(body.email || "").trim().toLowerCase();
    const { password, error: pwErr } = validatePassword(body.password, { required: true });
    const confirmPassword = String(body.confirmPassword || "");

    if (usernameErr) return sendJson(res, 400, { error: usernameErr });
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return sendJson(res, 400, { error: "Please enter a valid email address." });
    }
    if (pwErr) return sendJson(res, 400, { error: pwErr });
    if (password !== confirmPassword) {
      return sendJson(res, 400, { error: "Passwords do not match. Please enter the same password in both fields." });
    }

    const passwordHash = await hashPassword(password);
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = hashToken(rawToken);
    let inserted;
    try {
      const result = await runQuery(
        `WITH created_user AS (
           INSERT INTO users (name, username, email, password_hash, provider)
           VALUES ($1, $1, $2, $3, 'local')
           RETURNING id, name, username, email, provider
         ),
         created_session AS (
           INSERT INTO sessions (id, user_id, expires_at)
           SELECT $4, id, NOW() + ($5 || ' seconds')::interval
           FROM created_user
           RETURNING user_id
         )
         SELECT u.id, u.name, u.username, u.email, u.provider
         FROM created_user u
         JOIN created_session s ON s.user_id = u.id`,
        [username, email, passwordHash, tokenHash, String(SESSION_TTL_SECONDS)]
      );
      inserted = result.rows[0];
    } catch (dbErr) {
      if (dbErr && dbErr.code === "23505") {
        if (isDuplicateUsernameError(dbErr)) {
          return sendJson(res, 409, { error: "That username is already taken. Please choose another." });
        }
        return sendJson(res, 409, { error: "An account with this email already exists. Please log in instead." });
      }
      throw dbErr;
    }

    cacheSessionUser(tokenHash, inserted);
    setSessionCookie(req, res, rawToken);
    return sendJson(res, 201, { user: inserted });
  } catch (err) {
    return handleError(res, err);
  }
}

async function handleLogin(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!verifySameOrigin(req)) return sendJson(res, 403, { error: "Cross-origin request blocked." });
  const rate = checkRateLimit("login", req, 15, 5 * 60 * 1000);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    return sendJson(res, 429, { error: "Too many login attempts. Please wait a few minutes and try again." });
  }
  try {
    const body = await readJsonBody(req);
    const identifier = String(body.identifier ?? body.email ?? "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!identifier || !password || password.length > 128) {
      return sendJson(res, 400, { error: "Please enter a valid email or username and password." });
    }

    const result = await runQuery(
      `SELECT id, name, username, email, password_hash, provider
       FROM users
       WHERE email = $1 OR LOWER(username) = $1
       LIMIT 1`,
      [identifier]
    );
    const user = result.rows[0];
    if (!user) {
      return sendJson(res, 401, { error: "No account registered. Try signing up." });
    }
    if (!user.password_hash) {
      return sendJson(res, 401, { error: "No password set for this account. Try Continue with Google or sign up." });
    }

    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return sendJson(res, 401, { error: "Incorrect password. Please check your password and try again." });
    }

    const publicUser = {
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      provider: user.provider,
    };
    const rawToken = await createSession(user.id, publicUser);
    setSessionCookie(req, res, rawToken);
    return sendJson(res, 200, { user: publicUser });
  } catch (err) {
    return handleError(res, err);
  }
}

async function handleLogout(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!verifySameOrigin(req)) return sendJson(res, 403, { error: "Cross-origin request blocked." });
  try {
    const cookies = parseCookies(req);
    const rawToken = cookies[SESSION_COOKIE];
    if (rawToken) {
      const tokenHash = hashToken(rawToken);
      invalidateSessionCache(tokenHash);
      if (getDatabaseUrl()) {
        await runQuery(`DELETE FROM sessions WHERE id = $1`, [tokenHash]);
      }
    }
    setSessionCookie(req, res, "", 0);
    return sendJson(res, 200, { ok: true });
  } catch (err) {
    return handleError(res, err);
  }
}

async function handleConfig(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed." });
  return sendJson(res, 200, {
    dbConfigured: Boolean(getDatabaseUrl()),
    googleClientId: getGoogleClientId() || null,
  });
}

async function getSessionUser(req) {
  if (!getDatabaseUrl()) return null;
  const cookies = parseCookies(req);
  const rawToken = cookies[SESSION_COOKIE];
  if (!rawToken) return null;
  const tokenHash = hashToken(rawToken);

  const cached = getSessionCache().get(tokenHash);
  if (cached && cached.cachedUntil > Date.now()) {
    return cached.user;
  }

  const inFlight = getSessionInFlight();
  if (inFlight.has(tokenHash)) {
    return inFlight.get(tokenHash);
  }

  const lookupPromise = runQuery(
    `SELECT u.id, u.name, u.username, u.email, u.provider
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.id = $1 AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  )
    .then((result) => {
      const user = result.rows[0] || null;
      if (user) cacheSessionUser(tokenHash, user);
      return user;
    })
    .finally(() => {
      inFlight.delete(tokenHash);
    });

  inFlight.set(tokenHash, lookupPromise);
  return lookupPromise;
}

async function handleMe(req, res) {
  if (req.method !== "GET") return sendJson(res, 405, { error: "Method not allowed." });
  const googleClientId = getGoogleClientId() || null;
  try {
    if (!getDatabaseUrl()) {
      return sendJson(res, 200, { user: null, dbConfigured: false, googleClientId });
    }
    const user = await getSessionUser(req);
    return sendJson(res, 200, { user, dbConfigured: true, googleClientId });
  } catch (err) {
    console.error("[auth:me]", err.message || err);
    return sendJson(res, 200, { user: null, dbConfigured: Boolean(getDatabaseUrl()), googleClientId });
  }
}

async function verifyGoogleAccessToken(accessToken, expectedClientId) {
  const signal = typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined;
  const [infoRes, userRes] = await Promise.all([
    fetch(`https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`, { signal }),
    fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal,
    }),
  ]);
  if (!infoRes.ok || !userRes.ok) return null;
  const [info, user] = await Promise.all([
    infoRes.json().catch(() => null),
    userRes.json().catch(() => null),
  ]);
  if (!info || !user) return null;
  const aud = info.aud || info.issued_to || info.azp;
  if (aud !== expectedClientId) return null;
  return user;
}

async function handleGoogle(req, res) {
  if (req.method !== "POST") return sendJson(res, 405, { error: "Method not allowed." });
  if (!verifySameOrigin(req)) return sendJson(res, 403, { error: "Cross-origin request blocked." });
  const rate = checkRateLimit("google", req, 20, 5 * 60 * 1000);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    return sendJson(res, 429, { error: "Too many authentication attempts. Please wait a few minutes and try again." });
  }
  try {
    const clientId = getGoogleClientId();
    if (!clientId) {
      return sendJson(res, 503, {
        error: "GOOGLE_CLIENT_ID is not configured. Add it to .env or Vercel Environment Variables.",
      });
    }

    const body = await readJsonBody(req);
    const credential = String(body.credential || "").trim();
    const accessToken = String(body.accessToken || "").trim();
    if (!credential && !accessToken) {
      return sendJson(res, 400, { error: "Missing Google credential token." });
    }

    let payload = null;
    try {
      if (credential) {
        const client = new OAuth2Client(clientId);
        const ticket = await client.verifyIdToken({ idToken: credential, audience: clientId });
        payload = ticket.getPayload();
      } else {
        payload = await verifyGoogleAccessToken(accessToken, clientId);
      }
    } catch {
      return sendJson(res, 401, { error: "Google sign-in verification failed. Please try again." });
    }

    const emailVerified = payload && (payload.email_verified === true || payload.email_verified === "true");
    if (!payload || !payload.email || !emailVerified) {
      return sendJson(res, 401, { error: "Google account email is not verified." });
    }

    const email = String(payload.email).trim().toLowerCase();
    const requestedUsername = body.username !== undefined ? String(body.username).trim() : "";

    if (!requestedUsername) {
      const existing = await runQuery(
        `SELECT id, name, username, email, password_hash, provider
         FROM users
         WHERE email = $1
         LIMIT 1`,
        [email]
      );
      const user = existing.rows[0];
      if (!user || !user.username) {
        return sendJson(res, 200, {
          needsUsername: true,
          email,
          hasPassword: Boolean(user && user.password_hash),
        });
      }
      const publicUser = {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        provider: user.provider,
      };
      const rawToken = await createSession(user.id, publicUser);
      setSessionCookie(req, res, rawToken);
      return sendJson(res, 200, { user: publicUser });
    }

    const { username, error: usernameErr } = validateUsername(requestedUsername);
    if (usernameErr) {
      return sendJson(res, 400, { error: usernameErr });
    }

    const { password, error: pwErr } = validatePassword(body.password, { required: false });
    const confirmPassword = String(body.confirmPassword || "");
    let passwordHash = null;
    if (pwErr) {
      return sendJson(res, 400, { error: pwErr });
    }
    if (password) {
      if (password !== confirmPassword) {
        return sendJson(res, 400, { error: "Passwords do not match. Please enter the same password in both fields." });
      }
      passwordHash = await hashPassword(password);
    }

    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = hashToken(rawToken);
    let user;
    try {
      const result = await runQuery(
        `WITH upserted AS (
           INSERT INTO users (name, username, email, password_hash, provider)
           VALUES ($1, $1, $2, $3, 'google')
           ON CONFLICT (email) DO UPDATE SET
             username = COALESCE(NULLIF(users.username, ''), EXCLUDED.username),
             name = COALESCE(NULLIF(users.username, ''), EXCLUDED.username),
             password_hash = COALESCE(users.password_hash, EXCLUDED.password_hash)
           RETURNING id, name, username, email, provider
         ),
         cleaned AS (
           DELETE FROM sessions WHERE user_id IN (SELECT id FROM upserted) AND expires_at <= NOW()
         ),
         created_session AS (
           INSERT INTO sessions (id, user_id, expires_at)
           SELECT $4, id, NOW() + ($5 || ' seconds')::interval
           FROM upserted
           RETURNING user_id
         )
         SELECT u.id, u.name, u.username, u.email, u.provider
         FROM upserted u
         JOIN created_session s ON s.user_id = u.id`,
        [username, email, passwordHash, tokenHash, String(SESSION_TTL_SECONDS)]
      );
      user = result.rows[0];
    } catch (dbErr) {
      if (dbErr && dbErr.code === "23505" && isDuplicateUsernameError(dbErr)) {
        return sendJson(res, 409, { error: "That username is already taken. Please choose another." });
      }
      throw dbErr;
    }

    cacheSessionUser(tokenHash, user);
    setSessionCookie(req, res, rawToken);
    return sendJson(res, 200, { user });
  } catch (err) {
    return handleError(res, err);
  }
}

module.exports = {
  loadDotEnv,
  warmUpDb,
  setSecurityHeaders,
  sendJson,
  getSessionUser,
  handleConfig,
  handleSignup,
  handleLogin,
  handleLogout,
  handleMe,
  handleGoogle,
};
