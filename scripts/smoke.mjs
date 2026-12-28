import assert from "node:assert/strict";
import { once } from "node:events";
import { chromium } from "playwright";
import { createPreviewServer } from "./serve.mjs";

const server = createPreviewServer();
const browser = await chromium.launch();
try {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const viewport of [{ width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    await verify(origin, viewport);
    console.log(`Recorridos verificados en Chromium (${viewport.width}×${viewport.height})`);
  }
} finally {
  server.close();
  await browser.close();
}

async function verify(origin, viewport) {
  const mobile = viewport.width < 981;
  const context = await browser.newContext({
    viewport, isMobile: mobile, hasTouch: mobile, serviceWorkers: "block",
  });
  context.setDefaultTimeout(8000);
  const errors = [];
  const external = [];
  context.on("weberror", event => errors.push(event.error().message));
  context.on("response", response => {
    if (!response.ok()) errors.push(`${response.status()} ${new URL(response.url()).pathname}`);
  });
  // Interceptar también la primera petición de cada pestaña emergente.
  await context.route("**/*", route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin) return route.continue();
    external.push(url.host);
    return route.fulfill({ status: 204 });
  });

  const page = await context.newPage();
  async function destination(selector) {
    const [request] = await Promise.all([
      context.waitForEvent("request", request => request.isNavigationRequest()),
      page.locator(selector).click(),
    ]);
    return new URL(request.url());
  }

  await page.goto(origin);
  assert.equal((await destination(".nav-action")).href, "https://ezeen3d.mitiendanube.com/");
  if (mobile) await page.locator(".menu-button").click();
  const nav = mobile ? "#mobile-menu" : ".nav-links";
  await page.locator(`${nav} a[href="/#preguntas"]`).click();
  await page.waitForURL(`${origin}/#preguntas`);
  assert.equal(await page.locator("#mobile-menu").isVisible(), false);
  const faq = page.locator("#preguntas details").first();
  for (const open of [true, false]) {
    await faq.locator("summary").click();
    assert.equal(await faq.locator(".faq-answer").isVisible(), open);
  }

  await page.locator('a[href="/contacto/#presupuesto"]').click();
  await page.locator('#presupuesto select[name="project"]').selectOption("spare");
  await page.locator('#presupuesto textarea[name="message"]').fill("Prueba local á & +");
  const handoff = await destination('#presupuesto button[value="whatsapp"]');
  assert.equal(handoff.origin + handoff.pathname, "https://wa.me/5491176445565");
  assert.ok(handoff.searchParams.get("text")?.includes("Prueba local á & +"));

  await page.locator('footer a[href="/calculadora/"]').click();
  await page.locator(".calculator-intro:first-child + .calculator-shell input").first().waitFor();
  assert.equal(await page.locator(".calculator-intro > h1:first-child + .currency-switch:last-child").count(), 1);
  const commercial = page.locator(
    'a[href*="wa.me"], a[href*="whatsapp.com"], main form, main a[href*="contacto"], ' +
    'main a[href*="tienda"], main a[href^="mailto:"], main input[type="email"], main input[type="tel"]',
  );
  assert.equal(await commercial.count(), 0, "Se detectó una acción comercial en la calculadora");
  await page.locator('[data-field="filamentKg"]').fill("20000");
  await page.locator('[data-field="grams"]').fill("250");
  await page.locator(".calculate-button").click();
  assert.match(await page.locator("#calculator-results .result-line strong").first().innerText(), /^ARS \$ 5\.?000,00$/);
  await page.locator('[data-currency="USD"]').click();
  assert.match(await page.locator(".total-card strong").innerText(), /^USD US\$ [\d,.]+$/);
  await context.close();
  assert.deepEqual(errors, []);
  assert.deepEqual(external, ["ezeen3d.mitiendanube.com", "wa.me"], "Tráfico externo inesperado en local");
}
