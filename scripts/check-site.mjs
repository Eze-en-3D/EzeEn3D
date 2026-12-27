import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BASE_URL, lampProducts, locales, pages, urlFor } from "./i18n-data.mjs";
import { lampPrices, formatPrice } from "./lamp-prices.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origin = new URL(BASE_URL).origin;
const ignoredDirectories = new Set([".git", "node_modules", "dist"]);
const errors = new Set();
const files = await listFiles(root);
const fileSet = new Set(files);
if ((await fs.readFile(path.join(root, "CNAME"), "utf8")).trim() !== new URL(BASE_URL).hostname) {
  fail("CNAME", "el dominio no coincide con el sitio");
}
const documents = new Map();
const svgDocuments = new Map();
let referenceCount = 0;

// Explicit runtime contract: site.js creates #mobile-menu inside the shared
// header when .menu-button, .site-header and its .nav exist. This is the only
// permitted non-static ID; adding another requires documenting its conditions.
// This contract does not execute JavaScript: browser smoke checks remain useful.
const generatedIds = {
  "mobile-menu": (document) =>
    document.tags.some((tag) => tag.name === "script" && hasLocalPath(tag.attrs.src, "/site.js")) &&
    document.tags.some((tag) => hasClass(tag, "menu-button") && tag.attrs["aria-controls"] === "mobile-menu") &&
    document.tags.some((tag) => hasClass(tag, "nav") && hasAncestorClass(tag, "site-header")),
};

const registeredPages = new Map();
for (const [pageKey, page] of Object.entries(pages)) {
  for (const [locale, route] of Object.entries(page.routes)) {
    const file = fileForRoute(route);
    if (registeredPages.has(file)) fail(file, "ruta repetida en i18n-data.mjs");
    registeredPages.set(file, { pageKey, page, locale });
    if (!fileSet.has(file)) fail(file, "falta la página declarada en i18n-data.mjs");
  }
}

for (const file of files.filter((file) => file.endsWith(".html"))) {
  documents.set(file, parseHtml(await fs.readFile(path.join(root, file), "utf8")));
}

for (const [file, document] of documents) {
  for (const [id, count] of document.ids) {
    if (count > 1) fail(file, `ID duplicado: ${id} (${count} veces)`);
  }

  const pageInfo = registeredPages.get(file);
  if (pageInfo) {
    const headings = document.tags.filter((tag) => tag.name === "h1").length;
    if (headings !== 1) fail(file, `se esperaba un H1; hay ${headings}`);
    checkLocalization(file, document, pageInfo);
    checkStoreNavigation(file, document, pageInfo);
    if (pageInfo.pageKey === "home") {
      const images = document.tags.filter(tag => tag.name === "img" && hasAncestorClass(tag, "model-drawing"));
      const viewer = document.tags.some(tag => tag.name === "script" && tag.attrs.type === "module" &&
        hasLocalPath(tag.attrs.src, "/public/modelos/visor.js"));
      if (!viewer || images.length !== 3 || images.some(tag => !tag.attrs.alt ||
          !hasLocalPath(tag.attrs["data-turn"], tag.attrs.src?.replace(/\.png$/, ".mesh")))) {
        fail(file, "Verificar los tres modelos, sus imágenes de respaldo y sus giros");
      }
    }
    if (["home", "shop"].includes(pageInfo.pageKey)) {
      checkLampPrices(file, document, pageInfo.pageKey);
    }
  } else if (document.tags.some((tag) => tag.name === "html")) {
    fail(file, "página HTML sin registrar en scripts/i18n-data.mjs");
  }

  checkStructuredData(file, document, pageInfo);
  for (const tag of document.tags) {
    for (const attribute of ["href", "xlink:href", "src", "poster", "action", "formaction", "data-turn"]) {
      if (tag.attrs[attribute]) await checkReference(file, tag.attrs[attribute], attribute);
    }
    if (tag.name === "object" && tag.attrs.data) await checkReference(file, tag.attrs.data, "data");
    if (tag.name === "meta" && ["og:image", "og:image:url", "og:image:secure_url", "twitter:image"].includes(tag.attrs.property || tag.attrs.name)) {
      await checkReference(file, tag.attrs.content, "meta image");
    }
    if (tag.attrs.srcset) {
      // Data URLs contain commas and do not refer to a local file.
      if (!tag.attrs.srcset.trim().startsWith("data:")) {
        for (const candidate of tag.attrs.srcset.split(",")) {
          await checkReference(file, candidate.trim().split(/\s+/)[0], "srcset");
        }
      }
    }
    if (tag.attrs.style) await checkCss(file, tag.attrs.style);
    if (tag.name === "style") await checkCss(file, tag.content);

    for (const attribute of ["aria-controls", "aria-labelledby", "aria-describedby", "aria-owns", "aria-activedescendant", "for", "list", "headers"]) {
      for (const id of (tag.attrs[attribute] || "").split(/\s+/).filter(Boolean)) {
        if (!hasId(document, id)) fail(file, `${attribute} apunta a un ID inexistente: ${id}`);
      }
    }
  }
}

for (const file of files) {
  if (file.endsWith(".css")) await checkCss(file, await fs.readFile(path.join(root, file), "utf8"));
  if (file.endsWith(".webmanifest")) {
    try {
      const manifest = JSON.parse(await fs.readFile(path.join(root, file), "utf8"));
      for (const icon of manifest.icons || []) await checkReference(file, icon.src, "manifest icon");
      if (manifest.start_url) await checkReference(file, manifest.start_url, "manifest start_url");
    } catch (error) {
      fail(file, `manifest inválido: ${error.message}`);
    }
  }
}

if (errors.size) {
  console.error(`Falló la validación (${errors.size} problemas):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Sitio válido: ${registeredPages.size} páginas de contenido, ${documents.size} HTML y ${referenceCount} referencias locales verificadas.`);
  console.log("Canonical, hreflang, JSON-LD/FAQ, H1, IDs, enlaces y assets: OK.");
}

async function listFiles(directory) {
  const result = [];
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory() && !ignoredDirectories.has(entry.name)) {
      result.push(...await listFiles(absolute));
    } else if (entry.isFile()) {
      result.push(path.relative(root, absolute).split(path.sep).join("/"));
    }
  }
  return result.sort();
}

function fileForRoute(route) {
  const pathname = decodeURIComponent(new URL(route, BASE_URL).pathname).replace(/^\//, "");
  return pathname.endsWith("/") || !pathname ? `${pathname}index.html` : pathname;
}

function fail(file, message) {
  errors.add(`${file}: ${message}`);
}

function decodeEntities(value) {
  const named = { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: "\u00a0" };
  return value.replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, name) => {
    if (name[0] !== "#") return named[name.toLowerCase()] ?? entity;
    const point = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    return point <= 0x10ffff ? String.fromCodePoint(point) : entity;
  });
}

function parseAttributes(source) {
  const attrs = {};
  const expression = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of source.matchAll(expression)) {
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return attrs;
}

function parseHtml(html) {
  const tags = [];
  const ids = new Map();
  const stack = [];
  const voidElements = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
  // Keep raw script/style contents out of the tag scan. Inline JavaScript may
  // contain HTML strings whose IDs are not part of the static document.
  const expression = /<!--[\s\S]*?-->|<(script|style)\b((?:"[^"]*"|'[^']*'|[^'">])*)>([\s\S]*?)<\/\1\s*>|<(\/?)([a-z][\w:-]*)\b((?:"[^"]*"|'[^']*'|[^'">])*)>|([^<]+)/gi;
  for (const match of html.matchAll(expression)) {
    if (match[0].startsWith("<!--")) continue;
    if (match[7]) {
      for (const tag of stack) tag.textContent += decodeEntities(match[7]);
      continue;
    }
    if (match[4]) {
      const index = stack.findLastIndex((tag) => tag.name === match[5].toLowerCase());
      if (index >= 0) stack.length = index;
      continue;
    }
    const tag = {
      name: (match[1] || match[5]).toLowerCase(),
      attrs: parseAttributes(match[2] ?? match[6]),
      content: match[3] || "",
      textContent: "",
      parent: stack.at(-1),
    };
    tags.push(tag);
    if (tag.name === "br") {
      for (const parent of stack) parent.textContent += " ";
    }
    if (!match[1] && !voidElements.has(tag.name) && !/\/\s*>$/.test(match[0])) stack.push(tag);
    if (Object.hasOwn(tag.attrs, "id")) {
      if (!tag.attrs.id) continue;
      ids.set(tag.attrs.id, (ids.get(tag.attrs.id) || 0) + 1);
    }
  }
  return { tags, ids };
}

function hasClass(tag, name) {
  return (tag.attrs.class || "").split(/\s+/).includes(name);
}

function hasLocalPath(value, pathname) {
  if (!value) return false;
  try {
    const url = new URL(value, BASE_URL);
    return url.origin === origin && url.pathname === pathname;
  } catch {
    return false;
  }
}

function hasAncestorClass(tag, name) {
  for (let parent = tag.parent; parent; parent = parent.parent) {
    if (hasClass(parent, name)) return true;
  }
  return false;
}

function hasId(document, id) {
  return document.ids.has(id) || Boolean(Object.hasOwn(generatedIds, id) && generatedIds[id](document));
}

function checkLocalization(file, document, { pageKey, page, locale }) {
  const canonical = document.tags.filter((tag) => tag.name === "link" && (tag.attrs.rel || "").split(/\s+/).includes("canonical"));
  const expectedCanonical = urlFor(pageKey, locale);
  if (canonical.length !== 1 || canonical[0].attrs.href !== expectedCanonical) {
    fail(file, `canonical debe ser único y apuntar a ${expectedCanonical}`);
  }
  const html = document.tags.find((tag) => tag.name === "html");
  if (html?.attrs.lang !== locales[locale].lang) fail(file, `html lang debe ser ${locales[locale].lang}`);

  const expected = new Map(Object.keys(page.routes).map((language) => [locales[language].lang, urlFor(pageKey, language)]));
  expected.set("x-default", urlFor(pageKey, "es"));
  const actual = new Map();
  for (const tag of document.tags.filter((tag) => tag.name === "link" && tag.attrs.hreflang)) {
    const language = tag.attrs.hreflang;
    if (actual.has(language)) fail(file, `hreflang duplicado: ${language}`);
    actual.set(language, tag.attrs.href);
    if (!(tag.attrs.rel || "").split(/\s+/).includes("alternate")) fail(file, `hreflang ${language} debe tener rel="alternate"`);
  }
  for (const [language, href] of expected) {
    if (actual.get(language) !== href) fail(file, `hreflang ${language} debe apuntar a ${href}`);
  }
  for (const language of actual.keys()) {
    if (!expected.has(language)) fail(file, `hreflang sin ruta declarada: ${language}`);
  }
}

function checkStoreNavigation(file, document, { pageKey, locale }) {
  const links = document.tags.filter((tag) => tag.name === "a" && !tag.attrs.hreflang);
  const header = links.filter((tag) => hasClass(tag, "nav-action") && hasAncestorClass(tag, "site-header"));
  const destination = pageKey === "calculator" ? "#como-usarla" : "https://ezeen3d.mitiendanube.com/";
  if (header.length !== 1 || header[0].attrs.href !== destination || header[0].attrs["aria-current"]) {
    fail(file, `El botón del encabezado debe apuntar a ${destination}`);
  }
  const local = links.filter((tag) => tag.attrs.href === pages.shop.routes[locale]);
  if (local.length !== (pageKey === "home" ? 2 : 1) || !local.some((tag) => hasAncestorClass(tag, "site-footer")) ||
      (pageKey === "home" && !local.some((tag) => hasAncestorClass(tag, "collection-heading")))) {
    fail(file, "Conservar los accesos a la tienda local en el pie y en la colección de la portada");
  }
}

function checkStructuredData(file, document, pageInfo) {
  const scripts = document.tags.filter((tag) => tag.name === "script" && tag.attrs.type === "application/ld+json");
  if (pageInfo && !pageInfo.page.noindex && !scripts.length) fail(file, "falta JSON-LD en la página indexable");
  const nodes = [];
  for (const script of scripts) {
    try {
      const data = JSON.parse(script.content);
      const roots = Array.isArray(data) ? data : [data];
      if (!roots.length) throw new Error("documento vacío");
      for (const item of roots) {
        if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error("la raíz debe ser un objeto JSON-LD");
        if (!item["@context"]) throw new Error("falta @context");
        const graph = item["@graph"] ?? [item];
        if (!Array.isArray(graph) || !graph.length) throw new Error("@graph debe ser una lista no vacía");
        for (const node of graph) {
          if (!node || typeof node !== "object" || !node["@type"]) throw new Error("cada entidad debe declarar @type");
          nodes.push(node);
        }
      }
    } catch (error) {
      fail(file, `JSON-LD inválido: ${error.message}`);
    }
  }
  if (pageInfo && !pageInfo.page.noindex && nodes.length) {
    const { pageKey, locale } = pageInfo;
    const pageNodes = nodes.filter((node) => [node["@type"]].flat().includes("WebPage"));
    if (!pageNodes.some((node) => node.url === urlFor(pageKey, locale) && node.inLanguage === locales[locale].lang)) {
      fail(file, "JSON-LD debe describir la URL canónica y el idioma de esta WebPage");
    }
  }
  if (pageInfo?.pageKey === "home") checkHomeFaq(file, document, nodes);
}

function isDescendant(tag, ancestor) {
  for (let parent = tag.parent; parent; parent = parent.parent) {
    if (parent === ancestor) return true;
  }
  return false;
}

function normalizedText(value) {
  return String(value ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
}

function structuredText(value) {
  if (typeof value !== "string") return "";
  // JSON-LD Answer.text may contain simple HTML. Compare the readable text,
  // treating paragraph breaks as spaces, rather than comparing source markup.
  const html = value.replace(/<\/(?:p|div|li)\s*>/gi, " ");
  const wrapper = parseHtml(`<div>${html}</div>`).tags[0];
  return normalizedText(wrapper.textContent);
}

function checkLampPrices(file, document, pageKey) {
  const date = document.tags.find((tag) => tag.name === "time" && "data-price-date" in tag.attrs);
  if (date?.attrs.datetime !== lampPrices.date) fail(file, "Falta la fecha de referencia de los precios o no coincide");
  const cards = document.tags.filter((tag) => hasClass(tag, pageKey === "home" ? "featured-product" : "product-card"));
  const expected = new Set(pageKey === "home" ? ["kumo", "aria", "amanita", "orbita"] : Object.keys(lampProducts));
  for (const card of cards) {
    const children = document.tags.filter((tag) => isDescendant(tag, card));
    const model = children.find((tag) => tag.name === "img")?.attrs.src?.match(/-3d-([a-z]+)\.webp$/)?.[1];
    if (!expected.delete(model)) {
      fail(file, `Modelo desconocido o repetido: ${model}`);
      continue;
    }
    const prices = children.filter((tag) => hasClass(tag, "price"));
    const price = lampPrices.ars[model];
    if (prices.length !== 1 || prices[0].attrs["data-price"] !== model ||
        ("hidden" in prices[0].attrs) !== (price === null) || prices[0].textContent !== formatPrice(price)) {
      fail(file, `Precio ausente o incorrecto para ${model || "lámpara sin identificar"}`);
    }
    const links = [card, ...children].filter((tag) => tag.name === "a");
    if (!links.length || links.some((tag) => tag.attrs.href !== lampProducts[model])) fail(file, `Verificar el enlace de compra de ${model}`);
  }
  if (expected.size) fail(file, `Faltan productos: ${[...expected].join(", ")}`);
}

function checkHomeFaq(file, document, nodes) {
  const details = document.tags.filter((tag) => tag.name === "details" && hasClass(tag, "faq-item"));
  const schemas = nodes.filter((node) => [node["@type"]].flat().includes("FAQPage"));
  if (!details.length) fail(file, "falta la FAQ visible de la portada");
  if (schemas.length !== 1 || !Array.isArray(schemas[0]?.mainEntity)) {
    fail(file, "la portada debe tener un FAQPage con mainEntity para su FAQ visible");
    return;
  }

  const visible = new Map();
  for (const detail of details) {
    const summary = document.tags.find((tag) => tag.name === "summary" && tag.parent === detail);
    const question = document.tags.find((tag) => tag.name === "span" && tag.parent === summary && tag.attrs["aria-hidden"] !== "true");
    const answer = document.tags.find((tag) => hasClass(tag, "faq-answer") && tag.parent === detail);
    const name = normalizedText(question?.textContent);
    const text = document.tags
      .filter((tag) => tag.name === "p" && isDescendant(tag, answer))
      .map((tag) => normalizedText(tag.textContent))
      .join(" ");
    if (!name || !text) {
      fail(file, `FAQ ${detail.attrs.id || "sin ID"} debe tener pregunta y párrafos de respuesta`);
      continue;
    }
    if (visible.has(name)) fail(file, `pregunta duplicada en FAQ visible: ${name}`);
    visible.set(name, text);
  }

  const structured = new Map();
  for (const question of schemas[0].mainEntity) {
    const name = structuredText(question?.name);
    const text = structuredText(question?.acceptedAnswer?.text);
    if (!name || !text) {
      fail(file, "cada pregunta de FAQPage debe tener name y acceptedAnswer.text");
      continue;
    }
    if (structured.has(name)) fail(file, `pregunta duplicada en FAQPage: ${name}`);
    structured.set(name, text);
  }
  for (const [name, text] of visible) {
    if (!structured.has(name)) fail(file, `FAQPage no incluye una pregunta visible: ${name}`);
    else if (structured.get(name) !== text) fail(file, `FAQPage tiene una respuesta desactualizada: ${name}`);
  }
  for (const name of structured.keys()) {
    if (!visible.has(name)) fail(file, `FAQPage incluye una pregunta que no se muestra: ${name}`);
  }
}

async function checkReference(sourceFile, value, attribute) {
  if (!value || /^(?:data|mailto|tel|javascript|blob):/i.test(value)) return;
  let url;
  try {
    url = new URL(value, `${BASE_URL}/${sourceFile}`);
  } catch {
    fail(sourceFile, `${attribute} contiene una URL inválida: ${value}`);
    return;
  }
  if (url.origin !== origin) return;
  referenceCount++;
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname).replace(/^\//, "");
  } catch {
    fail(sourceFile, `${attribute} contiene un escape de URL inválido: ${value}`);
    return;
  }
  const targetFile = fileSet.has(pathname) ? pathname : `${pathname.replace(/\/$/, "")}${pathname ? "/" : ""}index.html`;
  if (!fileSet.has(targetFile)) {
    fail(sourceFile, `${attribute} apunta a un archivo inexistente: ${value}`);
    return;
  }
  if (!url.hash || url.hash === "#") return;
  // Text fragments are browser search directives, not IDs.
  const fragment = url.hash.slice(1).split(":~:text=")[0];
  if (!fragment) return;
  let id;
  try {
    id = decodeURIComponent(fragment);
  } catch {
    fail(sourceFile, `fragmento inválido: ${value}`);
    return;
  }
  let target = documents.get(targetFile) || svgDocuments.get(targetFile);
  if (!target && targetFile.endsWith(".svg")) {
    target = parseHtml(await fs.readFile(path.join(root, targetFile), "utf8"));
    svgDocuments.set(targetFile, target);
  }
  if (target && !hasId(target, id)) fail(sourceFile, `${attribute} apunta a un ancla inexistente: ${value}`);
}

async function checkCss(file, css) {
  const source = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of source.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^\s)]*))\s*\)/gi)) {
    await checkReference(file, match[1] ?? match[2] ?? match[3], "CSS url()");
  }
  for (const match of source.matchAll(/@import\s+["']([^"']+)["']/gi)) {
    await checkReference(file, match[1], "CSS @import");
  }
}
