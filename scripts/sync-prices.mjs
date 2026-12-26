import fs from "node:fs";
import { fetchPrices } from "./tiendanube.mjs";
import { lampPrices, priceFile, validatePrices } from "./lamp-prices.mjs";
import { lampProducts } from "./i18n-data.mjs";

const prices = await fetchPrices();
const ars = Object.fromEntries(Object.keys(lampProducts).map(key => [key, prices[key]]));
const date = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Argentina/Buenos_Aires" });
validatePrices({ date, ars });
const changes = Object.keys(ars).filter(key => ars[key] !== lampPrices.ars[key]);
if (changes.length || date !== lampPrices.date) {
  const tmp = new URL("./lamp-prices.json.tmp", priceFile);
  fs.writeFileSync(tmp, JSON.stringify({ date, ars }, null, 2) + "\n");
  fs.renameSync(tmp, priceFile);
}
console.log(`Tiendanube · ${date} · ${Object.keys(ars).length} modelos revisados · Cambios: ${changes.join(", ") || "ninguno"}`);
