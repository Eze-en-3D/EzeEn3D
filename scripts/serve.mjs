import { realpathSync } from "node:fs";
import { readFile, realpath, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { pages } from "./i18n-data.mjs";

const routes = new Set(Object.values(pages).flatMap(page => Object.values(page.routes)));
const files = new Set([...routes].map(route => route.endsWith("/") ? route + "index.html" : route));
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".txt": "text/plain", ".xml": "application/xml", ".webmanifest": "application/manifest+json",
  ".ico": "image/x-icon", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".woff2": "font/woff2", ".mesh": "application/octet-stream",
};

// La raíz del repositorio también contiene credenciales y herramientas locales.
function isPublic(path) {
  return files.has(path) ||
    /^\/(?:site\.js|styles\.css|favicon\.ico|logo(?:-256)?\.png|robots\.txt|sitemap\.xml|google[a-f0-9]+\.html)$/.test(path) ||
    /^\/public\/(?:favicon|fonts|fotos|modelos)\/[a-z0-9_-]+\.(?:png|webp|woff2|ico|svg|webmanifest|mesh)$/.test(path) ||
    path === "/public/modelos/visor.js";
}

export function createPreviewServer(root = new URL("../", import.meta.url)) {
  const base = realpathSync(root);
  return createServer(async (req, res) => {
    if (!["GET", "HEAD"].includes(req.method)) return res.writeHead(405, { Allow: "GET, HEAD" }).end();
    const raw = req.url.split("?", 1)[0];
    let path;
    try {
      path = decodeURIComponent(raw);
    } catch {
      return res.writeHead(400).end();
    }
    if (routes.has(path + "/")) {
      return res.writeHead(308, { Location: path + "/" + req.url.slice(raw.length) }).end();
    }
    if (path.endsWith("/")) path += "index.html";
    if (!isPublic(path)) return res.writeHead(404).end();

    try {
      const file = join(base, path);
      if (await realpath(file) !== file) return res.writeHead(404).end();
      const info = await stat(file);
      if (!info.isFile()) return res.writeHead(404).end();
      const body = req.method === "GET" ? await readFile(file) : undefined;
      res.writeHead(200, {
        "Content-Type": types[extname(path)], "Content-Length": info.size,
        "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
      }).end(body);
    } catch (error) {
      res.writeHead(["ENOENT", "ENOTDIR"].includes(error.code) ? 404 : 500).end();
    }
  });
}

if (import.meta.main) {
  createPreviewServer().listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173/"));
}
