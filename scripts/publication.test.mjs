import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import test from "node:test";

test("La web pública mantiene fuera de Git credenciales, copias y archivos del portal", () => {
  const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0");
  const privatePath = /(^|\/)(?:\.env(?!\.example$)(?:\..*)?|\.dev\.vars.*|\.local\/.*|\.claude\/settings\.local\.json|.*\.(?:pem|key|p12|db|sqlite3?|xlsx)|d1-.*\.sql.*|PLAN_PORTAL_PRIVADO.*|administrador-filamento\/.*|dist\/.*)$/i;
  assert.equal(files.filter(file => privatePath.test(file)).length, 0, "Revisá los archivos privados en el índice de Git.");
});
