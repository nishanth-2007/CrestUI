const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { getSessionUser, sendJson, setSecurityHeaders } = require("../lib/db-auth");

const ALLOWED_FILES = new Set([
  "bundle.js",
  "builder.js",
  "components.js",
  "full-websites.js",
  "sections-ui.js",
  "shaders.js",
  "templates-free.js",
  "templates-premium.js",
  "websites-commerce.js",
  "websites-factory.js",
  "websites-lifestyle.js",
]);

function wrapModule(baseName, extraImports = "", exportNames = []) {
  const txtName = baseName.replace(/\.js$/, ".txt");
  let src = fs.readFileSync(path.join(__dirname, "_catalog", txtName), "utf8");
  src = src.replace(/^\s*import\s+[^;]+;\s*$/gm, "");
  src = src.replace(/\bexport\s+(?=(?:const|let|var|function)\b)/g, "");
  return `(() => {\n${extraImports}\n${src}\nreturn { ${exportNames.join(", ")} };\n})()`;
}

function getCompiledBundle() {
  if (globalThis.__crestuiCatalogBundle) return globalThis.__crestuiCatalogBundle;

  const wf = wrapModule("websites-factory.js", "", ["buildFullWebsiteTemplate"]);
  const wc = wrapModule("websites-commerce.js", "const { buildFullWebsiteTemplate } = _wf;", ["COMMERCE_WEBSITES"]);
  const wl = wrapModule("websites-lifestyle.js", "const { buildFullWebsiteTemplate } = _wf;", ["LIFESTYLE_WEBSITES"]);
  const fw = wrapModule(
    "full-websites.js",
    "const { COMMERCE_WEBSITES } = _wc;\nconst { LIFESTYLE_WEBSITES } = _wl;",
    ["FULL_WEBSITES"]
  );
  const tf = wrapModule("templates-free.js", "", ["FREE_TEMPLATES"]);
  const tp = wrapModule("templates-premium.js", "", ["PREMIUM_TEMPLATES"]);
  const sh = wrapModule("shaders.js", "", ["SHADERS"]);
  const co = wrapModule("components.js", "", ["COMPONENTS"]);
  const su = wrapModule("sections-ui.js", "", ["SECTIONS_AND_UI"]);
  const bu = wrapModule("builder.js", "", ["buildStandaloneHtml", "buildProjectFiles", "pascalName"]);

  const code = `
const _wf = ${wf};
const _wc = ${wc};
const _wl = ${wl};
export const { FULL_WEBSITES } = ${fw};
export const { FREE_TEMPLATES } = ${tf};
export const { PREMIUM_TEMPLATES } = ${tp};
export const { SHADERS } = ${sh};
export const { COMPONENTS } = ${co};
export const { SECTIONS_AND_UI } = ${su};
export const { buildStandaloneHtml, buildProjectFiles, pascalName } = ${bu};
`;
  const gzip = zlib.gzipSync(Buffer.from(code, "utf8"));
  globalThis.__crestuiCatalogBundle = { code, gzip };
  return globalThis.__crestuiCatalogBundle;
}

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  let file = "";
  if (req.query && typeof req.query.file === "string") {
    file = req.query.file;
  } else {
    try {
      const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
      const qFile = reqUrl.searchParams.get("file");
      if (qFile) {
        file = qFile;
      } else if (reqUrl.pathname.startsWith("/api/catalog/")) {
        file = reqUrl.pathname.slice("/api/catalog/".length);
      }
    } catch {}
  }

  file = String(file || "").trim();
  if (!ALLOWED_FILES.has(file)) {
    return sendJson(res, 404, { error: "Catalog module not found." });
  }

  try {
    const user = await getSessionUser(req);
    if (!user) {
      return sendJson(res, 401, { error: "Authentication required to access templates and source code." });
    }

    res.statusCode = 200;
    setSecurityHeaders(res);
    res.setHeader("Content-Type", "application/javascript; charset=utf-8");
    res.setHeader("Cache-Control", "private, no-store");

    if (file === "bundle.js") {
      const bundle = getCompiledBundle();
      const acceptEnc = String(req.headers["accept-encoding"] || "");
      if (acceptEnc.includes("gzip")) {
        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Vary", "Accept-Encoding");
        return res.end(bundle.gzip);
      }
      return res.end(bundle.code);
    }

    const txtFile = file.replace(/\.js$/, ".txt");
    const filePath = path.join(__dirname, "_catalog", txtFile);
    const content = await fs.promises.readFile(filePath, "utf8");
    res.end(content);
  } catch (err) {
    console.error("[catalog]", err.message || err);
    return sendJson(res, 500, { error: "Failed to load catalog module." });
  }
};
