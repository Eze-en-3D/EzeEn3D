import assert from "node:assert/strict";
import test from "node:test";
import { lampProducts } from "./i18n-data.mjs";
import { parsePrices } from "./tiendanube.mjs";

function variant(price = 100, overrides = {}) {
  return {
    product_id: 42, price_number: price, price_number_raw: Math.round(price * 100),
    stock: 1, available: true, is_visible: true, contact: false, ...overrides,
  };
}

function card(url, { variants = [variant()], offer = {} } = {}) {
  const product = {
    "@type": "Product", mainEntityOfPage: { "@id": url },
    offers: {
      "@type": "Offer", url, price: "100", priceCurrency: "ARS",
      availability: "https://schema.org/InStock", ...offer,
    },
  };
  return `<div data-product-id="42" data-component="product-list-item">
    <div data-variants="${JSON.stringify(variants).replaceAll('"', "&quot;")}"></div>
    <script type="application/ld+json" data-component='structured-data.item'>${JSON.stringify(product)}</script>
  </div>`;
}

const others = Object.entries(lampProducts).filter(([key]) => key !== "kumo")
  .map(([, url]) => card(url)).join("");
const catalog = (options) => others + card(lampProducts.kumo, options);

test("lee por URL, admite ofertas con centavos e ignora productos ajenos y descuentos por pago", () => {
  const html = card("https://example.com/otro/") + catalog({
    offer: { price: "80.50" },
    variants: [
      variant(80.5, { compare_at_price_number: 100, price_with_payment_discount_short: "$76,48" }),
      variant(80.5, { stock: null }), variant(90, { is_visible: false }), variant(90, { available: false }),
    ],
  });
  const expected = Object.fromEntries(Object.keys(lampProducts).map((key) => [key, 100]));
  expected.kumo = 80.5;
  assert.deepEqual(parsePrices(html), expected);
});

test("oculta solo el modelo sin stock, a consultar o con varios precios", () => {
  for (const options of [
    { offer: { availability: "https://schema.org/OutOfStock" } },
    { variants: [variant(100, { stock: 0 })] },
    { variants: [variant(100, { contact: true })] },
    { variants: [variant(), variant(101)] },
  ]) {
    const prices = parsePrices(catalog(options));
    assert.equal(prices.kumo, null);
    assert.equal(prices.nido, 100);
  }
});

test("rechaza el catálogo incompleto, duplicado o con otra URL o moneda", () => {
  assert.throws(() => parsePrices(others), /Falta el producto/);
  assert.throws(() => parsePrices(catalog() + card(lampProducts.kumo)), /duplicado/);
  assert.throws(() => parsePrices(catalog({ offer: { url: lampProducts.kumo + "?otro" } })), /Falta el producto/);
  assert.throws(() => parsePrices(catalog({ offer: { priceCurrency: "USD" } })), /Oferta inválida/);
});

test("rechaza importes y variantes inválidos sin imprimir la respuesta", () => {
  for (const price of ["$100", "100,00", "100.123", -100, 0, null, "1e2", 101]) {
    assert.throws(() => parsePrices(catalog({ offer: { price } })));
  }
  for (const variants of [[], [null], [variant(100, { available: "false" })], [variant(100, { price_number_raw: 100 })]]) {
    assert.throws(() => parsePrices(catalog({ variants })));
  }
  const broken = catalog().replace('{"@type"', "dato-privado");
  assert.throws(() => parsePrices(broken), { message: "Tiendanube devolvió datos de producto ilegibles" });
});
