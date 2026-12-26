import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { gunzipSync } from "node:zlib";

// The static site ships the ready-to-draw geometry. Check the same binary
// contract as the WebGL viewer before publishing new assets.
for (const [index, name] of ["engranaje", "florero", "llavero"].entries()) {
  test(`Portada 3D · ${name} tiene vértices y triángulos válidos`, async () => {
    const path = new URL(`../public/modelos/${name}.mesh`, import.meta.url);
    const data = gunzipSync(await readFile(path));
    const count = data.readUInt32LE(4);
    const length = data.readUInt32LE(8);
    assert.equal(data.readUInt32LE(0), index + 1);
    assert.ok(count > 0 && count <= 65536);
    assert.ok(length > 0 && length % 3 === 0);
    assert.equal(data.length, 12 + count * 16 + length * 2);
    for (let i = 0; i < count; i++) {
      const normal = [6, 7, 8].map(offset => data.readInt8(12 + offset * count + i));
      assert.ok(Math.abs(Math.hypot(...normal) - 127) < 1);
    }
    let vertex = 0;
    for (let offset = 12 + count * 16; offset < data.length; offset += 2) {
      vertex = (vertex + data.readUInt16LE(offset)) & 0xffff;
      assert.ok(vertex < count);
    }
  });
}
