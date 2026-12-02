import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { brandSvg, palettes } from "./brand-geometry.mjs";

// Authoring only: GitHub Pages serves the generated files directly.
// Requires ImageMagick 7 (magick), zip and Inter (400/700); no runtime dependency.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "eze-brand-"));
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const paths = (svg) => svg.match(/<path\b[^>]*\/>/g).join("\n");
const main = brandSvg(palettes.light);
const dark = brandSvg(palettes.dark);
const monochrome = brandSvg(palettes.mono);
const small = brandSvg(palettes.light, { compact: true });
const background = "#F7FAFF";
const square = (size, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 128 128" fill="none">${body}</svg>\n`;
const icon = square(128, `<rect width="128" height="128" fill="${background}"/><g transform="translate(5.12 5.12) scale(.92)">${paths(small)}</g>`);
// Artwork fits in the maskable safe circle (r=51.2, centered at 64,64).
const maskable = square(128, `<rect width="128" height="128" fill="${background}"/><g transform="translate(22.4 22.4) scale(.65)">${paths(main)}</g>`);
const apple = square(128, `<rect width="128" height="128" fill="${background}"/><g transform="translate(12.8 12.8) scale(.8)">${paths(main)}</g>`);
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#0A0710"/>
  <g transform="translate(137 135) scale(2.8)">${paths(dark)}</g>
  <text x="546" y="305" font-family="Inter" font-size="78" font-weight="700" font-style="normal" fill="#FFFAF0">Eze en 3D</text>
  <text x="550" y="365" font-family="Inter" font-size="28" font-weight="400" font-style="normal" fill="#D1C7DA">Impresión 3D a pedido</text>
</svg>\n`;
// Resolve currentColor for the raster renderer; the standalone SVG stays reusable.
const mono = paths(monochrome).replaceAll("currentColor", "#123580");
const preview = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="760" viewBox="0 0 1200 760" fill="none">
  <rect width="600" height="512" fill="${background}"/>
  <rect x="600" width="600" height="512" fill="#0A0710"/>
  <g font-family="Inter" font-size="20" font-weight="400" font-style="normal">
    <text x="48" y="58" fill="#56637A">Color · fondo claro</text>
    <text x="648" y="58" fill="#D1C7DA">Color · fondo oscuro</text>
  </g>
  <g transform="translate(153 114) scale(2.3)">${paths(main)}</g>
  <g transform="translate(753 114) scale(2.3)">${paths(dark)}</g>
  <rect y="512" width="1200" height="248" fill="#E9EEF6"/>
  <g font-family="Inter" font-size="18" font-weight="400" font-style="normal" fill="#56637A">
    <text x="48" y="558">Una tinta</text>
    <text x="315" y="558">Favicon · 16 / 32 / 48 px</text>
    <text x="680" y="558">En el sitio · 42 px</text>
  </g>
  <g transform="translate(50 592) scale(.82)" fill="#123580">${mono}</g>
  ${[16, 32, 48].map((size, i) => `<g transform="translate(${320 + i * 88} ${644 - size / 2}) scale(${size / 128})">${icon.match(/<rect[\s\S]*<\/g>/)[0]}</g>`).join("\n")}
  <rect x="680" y="588" width="472" height="112" rx="16" fill="#0A0710"/>
  <g transform="translate(704 623) scale(.328125)">${paths(dark)}</g>
  <text x="761" y="653" font-family="Inter" font-size="23" font-weight="700" font-style="normal" fill="#FFFAF0">EZE EN 3D</text>
</svg>\n`;

function run(command, args, input, options = {}) {
  const result = spawnSync(command, args, { input, encoding: "utf8", cwd: root, ...options });
  if (result.error || result.status !== 0) throw new Error(`${command}: ${result.error?.message || result.stderr || result.status}`);
}

function render(svg, file, width, height = width) {
  // Supersample vectors, then reduce once for smooth edges even at 16px.
  const enlarged = svg.replace(/width="[\d.]+" height="[\d.]+"/, `width="${width * 3}" height="${height * 3}"`);
  run("magick", ["-background", "none", "svg:-", "-filter", "Lanczos", "-resize", `${width}x${height}!`, "-depth", "8", "-strip", `PNG32:${path.resolve(root, file)}`], enlarged);
}

try {
  fs.mkdirSync(path.join(root, "public/brand"), { recursive: true });
  write("logo.svg", main);
  write("public/brand/logo-on-dark.svg", dark);
  write("public/brand/logo-mono.svg", monochrome);
  write("public/brand/logo-small.svg", small);
  write("public/favicon/favicon.svg", icon);
  write("public/brand/social-card.svg", social);
  write("public/brand/logo-preview.svg", preview);
  for (const [file, svg, size] of [
    ["logo.png", main, 1024],
    ["logo-256.png", main, 256],
    ["public/brand/logo-2048.png", main, 2048],
    ["public/favicon/favicon-96x96.png", icon, 96],
    ["public/favicon/apple-touch-icon.png", apple, 180],
    ["public/favicon/web-app-manifest-192x192.png", apple, 192],
    ["public/favicon/web-app-manifest-512x512.png", apple, 512],
    ["public/favicon/maskable-192x192.png", maskable, 192],
    ["public/favicon/maskable-512x512.png", maskable, 512],
  ]) render(svg, file, size);
  render(social, "public/brand/social-card.png", 1200, 630);
  render(preview, "public/brand/logo-preview.png", 1200, 760);
  for (const file of ["logo.png", "logo-256.png"]) fs.copyFileSync(path.join(root, file), path.join(root, "public", file));

  const icoInputs = [16, 32, 48].map((size) => {
    const file = path.join(temporary, `${size}.png`);
    render(icon, file, size);
    return file;
  });
  run("magick", [...icoInputs, "public/favicon/favicon.ico"]);
  fs.copyFileSync(path.join(root, "public/favicon/favicon.ico"), path.join(root, "favicon.ico"));

  const iconFiles = [
    ["web-app-manifest-192x192.png", 192, "any"],
    ["web-app-manifest-512x512.png", 512, "any"],
    ["maskable-192x192.png", 192, "maskable"],
    ["maskable-512x512.png", 512, "maskable"],
  ];
  const manifest = {
    name: "Eze en 3D", short_name: "Eze en 3D",
    icons: iconFiles.map(([file, size, purpose]) => ({
      src: `/public/favicon/${file}?v=${createHash("sha256").update(fs.readFileSync(path.join(root, "public/favicon", file))).digest("hex").slice(0, 12)}`,
      sizes: `${size}x${size}`, type: "image/png", purpose,
    })),
    theme_color: "#0a0710", background_color: "#0a0710", display: "standalone",
  };
  write("public/favicon/site.webmanifest", `${JSON.stringify(manifest, null, 2)}\n`);

  const kitFiles = ["favicon.svg", "favicon-96x96.png", "favicon.ico", "apple-touch-icon.png", "site.webmanifest", ...iconFiles.map(([file]) => file)];
  // Normalize archive metadata so identical artwork produces an identical ZIP.
  const kitDirectory = path.join(temporary, "kit");
  fs.mkdirSync(kitDirectory);
  const archiveDate = new Date("2000-01-01T00:00:00Z");
  const stagedFiles = kitFiles.map((file) => {
    const staged = path.join(kitDirectory, file);
    fs.copyFileSync(path.join(root, "public/favicon", file), staged);
    fs.chmodSync(staged, 0o644);
    fs.utimesSync(staged, archiveDate, archiveDate);
    return staged;
  });
  const archive = path.join(temporary, "favicon.zip");
  run("zip", ["-q", "-X", "-j", archive, ...stagedFiles], undefined, {
    env: { ...process.env, TZ: "UTC" },
  });
  fs.copyFileSync(archive, path.join(root, "public/favicon/favicon.zip"));
  console.log("Brand generated: SVG/PNG, ICO 16/32/48, Apple, app/maskable icons and 1200×630 social card.");
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
