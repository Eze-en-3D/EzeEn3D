import fs from "node:fs";
import { lampProducts } from "./i18n-data.mjs";

export const priceFile = new URL("./lamp-prices.json", import.meta.url);

export function validatePrices({ date, ars }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw new Error("Fecha de precios inválida");
  }
  const models = Object.keys(lampProducts);
  if (Object.keys(ars).length !== models.length) throw new Error("Catálogo de lámparas incompleto");
  for (const key of models) {
    const value = ars[key];
    if (value === null) continue; // Sin precio único disponible. Conservar la ficha sin importe.
    if (!Number.isFinite(value) || value <= 0 || Math.round(value * 100) / 100 !== value) {
      throw new Error(`Precio inválido para ${key}`);
    }
  }
}

export function formatPrice(price) {
  if (price === null) return "";
  return "$" + price.toLocaleString("es-AR", { minimumFractionDigits: Number.isInteger(price) ? 0 : 2 });
}

export const lampPrices = JSON.parse(fs.readFileSync(priceFile, "utf8"));
validatePrices(lampPrices);
