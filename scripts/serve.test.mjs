import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { createPreviewServer } from "./serve.mjs";

async function preview(t) {
  const tmp = await mkdtemp(join(tmpdir(), "eze-preview-"));
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const root = join(tmp, "web");
  await mkdir(root);
  const server = createPreviewServer(root).listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  const request = (path, init) => fetch(`http://127.0.0.1:${server.address().port}${path}`, init);
  return { root, request };
}

test("Vista previa · rutas, parámetros y modelos", async t => {
  const { root, request } = await preview(t);
  await mkdir(join(root, "en/shop"), { recursive: true });
  await mkdir(join(root, "public/modelos"), { recursive: true });
  await writeFile(join(root, "en/shop/index.html"), "shop");
  await writeFile(join(root, "public/modelos/florero.mesh"), "mesh");
  const redirect = await request("/en/shop?q=test", { redirect: "manual" });
  assert.equal(redirect.headers.get("location"), "/en/shop/?q=test");
  assert.equal(await (await request("/en/shop/")).text(), "shop");
  const model = await request("/public/modelos/florero.mesh?v=123", { method: "HEAD" });
  assert.equal(model.headers.get("content-type"), "application/octet-stream");
  assert.equal(model.headers.get("content-length"), "4");
  assert.equal(await model.text(), "");
});

test("Vista previa · no expone secretos, copias, herramientas ni enlaces simbólicos", async t => {
  const { root, request } = await preview(t);
  await mkdir(join(root, ".git"));
  await mkdir(join(root, "public"));
  for (const path of [".env.local", ".git/config", "index.html.bak", "package.json", "../privado"]) {
    await writeFile(join(root, path), "privado");
  }
  await symlink(join(root, "../privado"), join(root, "styles.css"));
  await symlink(root, join(root, "public/modelos"), "dir");
  await writeFile(join(root, "visor.js"), "privado");
  for (const path of ["/.env.local", "/%2Egit/config", "/index.html.bak", "/package.json", "/public/",
    "/..%2Fprivado", "/public/modelos/..%2F..%2F.env.local", "/styles.css", "/public/modelos/visor.js"]) {
    assert.equal((await request(path)).status, 404, path);
  }
  assert.equal((await request("/%FF")).status, 400);
  assert.equal((await request("/", { method: "POST" })).status, 405);
});
