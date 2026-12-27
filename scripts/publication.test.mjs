import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { listSiteFiles } from "./site-files.mjs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import test from "node:test";

test("La web pública mantiene fuera de Git credenciales, copias y archivos del portal", () => {
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0");
  const privatePath = /(^|\/)(?:\.env(?!\.example$)(?:\..*)?|\.dev\.vars.*|\.local\/.*|\.claude\/settings\.local\.json|.*\.(?:pem|key|p12|db|sqlite3?|xlsx)|d1-.*\.sql.*|PLAN_PORTAL_PRIVADO.*|administrador-filamento\/.*|dist\/.*)$/i;
  assert.equal(files.filter(file => privatePath.test(file)).length, 0, "Revisá los archivos privados en el índice de Git.");
});

test("El validador excluye documentos privados y archivos generados fuera del sitio", async t => {
  const root = await mkdtemp(join(tmpdir(), "eze-web-files-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of [".local/instagram", ".git", ".claude", "dist", "node_modules", "contacto"]) {
    await mkdir(join(root, dir), { recursive: true });
    await writeFile(join(root, dir, "index.html"), "<main>Prueba</main>");
  }
  await writeFile(join(root, ".env.local"), "FICTICIO");
  await writeFile(join(root, "index.html"), "<main>Inicio</main>");
  assert.deepEqual(await listSiteFiles(root), ["contacto/index.html", "index.html"]);
});
