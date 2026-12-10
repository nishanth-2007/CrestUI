const http = require("http");
const fs = require("fs");
const path = require("path");
const {
  loadDotEnv,
  warmUpDb,
  setSecurityHeaders,
  handleConfig,
  handleSignup,
  handleLogin,
  handleLogout,
  handleMe,
  handleGoogle,
} = require("../lib/db-auth");
const handleCatalog = require("../api/catalog");

loadDotEnv();

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const ROOT = path.resolve(__dirname, "..");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
};

const BLOCKED_EXACT = new Set([
  "/package.json",
  "/package-lock.json",
  "/vercel.json",
  "/readme.md",
]);

const BLOCKED_PREFIXES = ["/api/", "/lib/", "/scripts/", "/node_modules/", "/js/catalog/"];

function isBlockedPath(relPath) {
  const lower = relPath.toLowerCase();
  if (lower.split("/").some((seg) => seg.startsWith("."))) return true;
  if (BLOCKED_EXACT.has(lower)) return true;
  return BLOCKED_PREFIXES.some((prefix) => lower === prefix.slice(0, -1) || lower.startsWith(prefix));
}

function sendNotFound(res) {
  res.statusCode = 404;
  setSecurityHeaders(res);
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Not found");
}

const server = http.createServer((req, res) => {
  let reqUrl;
  try {
    reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  } catch {
    return sendNotFound(res);
  }

  let relPath;
  try {
    relPath = decodeURIComponent(reqUrl.pathname);
  } catch {
    return sendNotFound(res);
  }

  if (relPath === "/api/auth/config") return handleConfig(req, res);
  if (relPath === "/api/auth/signup") return handleSignup(req, res);
  if (relPath === "/api/auth/login") return handleLogin(req, res);
  if (relPath === "/api/auth/logout") return handleLogout(req, res);
  if (relPath === "/api/auth/me") return handleMe(req, res);
  if (relPath === "/api/auth/google") return handleGoogle(req, res);
  if (relPath === "/api/catalog" || relPath.startsWith("/api/catalog/")) {
    return handleCatalog(req, res);
  }

  if (relPath === "/") {
    relPath = "/index.html";
  } else if (relPath === "/login") {
    relPath = "/login.html";
  } else if (relPath === "/signup") {
    relPath = "/signup.html";
  }

  const normalizedUrlPath = path.posix.normalize(relPath);
  if (normalizedUrlPath.includes("..") || isBlockedPath(normalizedUrlPath)) {
    return sendNotFound(res);
  }

  const filePath = path.resolve(ROOT, normalizedUrlPath.replace(/^\/+/, ""));
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    return sendNotFound(res);
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      return sendNotFound(res);
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.statusCode = 500;
        setSecurityHeaders(res);
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        res.end("Internal Server Error");
        return;
      }
      res.statusCode = 200;
      setSecurityHeaders(res);
      res.setHeader("Content-Type", contentType);
      if (ext === ".html") {
        res.setHeader("Cache-Control", "no-cache");
      }
      res.end(data);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`CrestUI Template Library running at http://127.0.0.1:${PORT}`);
  warmUpDb();
});
