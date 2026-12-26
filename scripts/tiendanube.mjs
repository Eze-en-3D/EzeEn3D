import { lampProducts } from "./i18n-data.mjs";

const catalog = "https://ezeen3d.mitiendanube.com/lamparas-veladores/";
const models = new Map(Object.entries(lampProducts).map(([key, url]) => [url, key]));

function readJSON(text) {
  // JSON.parse can include arbitrary parts of the response in its error message.
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Tiendanube devolvió datos de producto ilegibles");
  }
}

function readPrice(value) {
  if ((typeof value !== "number" && typeof value !== "string") ||
      !/^\d+(?:\.\d{1,2})?$/.test(value) || Number(value) <= 0 ||
      !Number.isSafeInteger(Math.round(Number(value) * 100))) {
    throw new Error("Precio de Tiendanube inválido");
  }
  return Number(value);
}

function cardPrice(card, product, model) {
  const offer = product.offers;
  if (product["@type"] !== "Product" || product.mainEntityOfPage?.["@id"] !== lampProducts[model] ||
      offer["@type"] !== "Offer" || offer.priceCurrency !== "ARS" ||
      !["https://schema.org/InStock", "https://schema.org/OutOfStock"].includes(offer.availability)) {
    throw new Error(`Oferta inválida para ${model}`);
  }

  const price = readPrice(offer.price);
  const id = card.match(/^[^>]*\bdata-product-id=["'](\d+)["']/i)?.[1];
  const encoded = card.match(/\bdata-variants="([^"]+)"/i)?.[1];
  const variants = readJSON(encoded?.replaceAll("&quot;", '"'));
  if (!id || !Array.isArray(variants) || !variants.length) {
    throw new Error(`Faltan variantes de ${model}`);
  }
  const prices = new Set();
  for (const variant of variants) {
    if (variant?.product_id !== Number(id) || typeof variant.is_visible !== "boolean" ||
        typeof variant.available !== "boolean" || typeof variant.contact !== "boolean" ||
        (variant.stock !== null && !Number.isSafeInteger(variant.stock))) {
      throw new Error(`Variante inválida de ${model}`);
    }
    if (!variant.is_visible || !variant.available || variant.contact || (variant.stock ?? 1) <= 0) continue;
    // The general sale price excludes payment-specific discounts and crossed-out prices.
    const amount = readPrice(variant.price_number);
    if (variant.price_number_raw !== Math.round(amount * 100)) {
      throw new Error(`Importe en centavos incorrecto para ${model}`);
    }
    prices.add(amount);
  }
  if (offer.availability.endsWith("/OutOfStock") || prices.size !== 1) return null;
  if (!prices.has(price)) throw new Error(`Precio inconsistente para ${model}`);
  return price;
}

export function parsePrices(html) {
  const ars = Object.fromEntries(Object.keys(lampProducts).map((model) => [model, undefined]));
  // Each list item contains its own variants and JSON-LD. Never join by list position.
  const cards = html.split(/<div\b(?=[^>]*\bdata-component=["']product-list-item["'])/i).slice(1);
  for (const card of cards) {
    const json = card.match(/<script\b[^>]*\bdata-component=["']structured-data\.item["'][^>]*>([\s\S]*?)<\/script>/i)?.[1];
    const product = readJSON(json);
    const model = models.get(product?.offers?.url);
    if (!model) continue;
    if (ars[model] !== undefined) throw new Error(`Producto duplicado: ${model}`);
    ars[model] = cardPrice(card, product, model);
  }
  for (const model of Object.keys(lampProducts)) {
    if (ars[model] === undefined) throw new Error(`Falta el producto ${model} en Tiendanube`);
  }
  return ars;
}

export async function fetchPrices() {
  const response = await fetch(catalog, { redirect: "error", signal: AbortSignal.timeout(20_000) });
  if (!response.ok || !response.headers.get("content-type")?.startsWith("text/html")) {
    throw new Error(`No se pudo leer el catálogo de Tiendanube (HTTP ${response.status})`);
  }
  return parsePrices(await response.text());
}
