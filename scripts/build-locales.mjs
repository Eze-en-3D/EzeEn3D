import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { lampPrices, formatPrice } from "./lamp-prices.mjs";
import {
  BASE_URL,
  commonTexts,
  faq,
  lampProducts,
  locales,
  pages,
  pageTexts,
  urlFor,
} from "./i18n-data.mjs";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, "..");
const checkOnly = process.argv.includes("--check");
const assetVersions = Object.fromEntries(
  [
    "styles.css", "site.js", "logo.png", "logo-256.png",
    "public/modelos/visor.js", "public/modelos/engranaje.mesh", "public/modelos/florero.mesh", "public/modelos/llavero.mesh",
    "public/favicon/favicon-96x96.png", "public/favicon/favicon.ico", "public/favicon/apple-touch-icon.png", "public/favicon/site.webmanifest",
  ].map((asset) => [
    asset,
    createHash("sha256").update(fs.readFileSync(path.join(root, asset))).digest("hex").slice(0, 12),
  ]),
);
const languageOrder = ["es", "en", "pt", "ru"];
const googleMapsUrl = "https://maps.app.goo.gl/GzjV3HAk98miATyv8";
const contentUpdated = "2026-12-25";
const homepageHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const canonicalWhatsappIcon = findLinkedIcon(homepageHtml, "wa.me/");
// Product links use an arrow. Keep the shopping bag in the header independent.
const storeProductsPath = "mitiendanube.com/productos/";
const canonicalStoreIcon = findLinkedIcon(homepageHtml, storeProductsPath);
const oldWhatsappUrl =
  "https://wa.me/5491176445565?text=Hola%20Eze%2C%20quiero%20pedir%20presupuesto%20para%20una%20impresi%C3%B3n%203D%20a%20pedido.";

const pageLabels = {
  home: "Inicio",
  onDemand: "Impresión 3D a pedido",
  spares: "Repuestos",
  custom: "Personalizados",
  shop: "Tienda",
  contact: "Contacto",
  calculator: "Calculadora",
  policies: "Políticas de impresión 3D",
  notFound: "404",
};

const servicePages = new Set(["onDemand", "spares", "custom"]);

for (const [pageKey, page] of Object.entries(pages)) {
  const sourcePath = path.join(root, page.source);
  const sourceHtml = fs.readFileSync(sourcePath, "utf8");

  for (const locale of languageOrder) {
    const html = localizePage(sourceHtml, pageKey, locale);
    const outputPath =
      locale === "es"
        ? sourcePath
        : path.join(root, routeToFile(page.routes[locale]));
    emit(outputPath, html);
  }
}

const sitemap = buildSitemap();
emit(path.join(root, "sitemap.xml"), sitemap);
emit(path.join(root, "public", "sitemap.xml"), sitemap);

if (!process.exitCode) console.log(checkOnly ? "Idiomas y mapas del sitio al día." : "Páginas y mapas del sitio generados.");

function emit(outputPath, content) {
  if (checkOnly) {
    if (!fs.existsSync(outputPath) || fs.readFileSync(outputPath, "utf8") !== content) {
      console.error(`${path.relative(root, outputPath)} desactualizado. Ejecutá npm run build:locales.`);
      process.exitCode = 1;
    }
    return;
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, content);
}

function localizePage(sourceHtml, pageKey, locale) {
  const page = pages[pageKey];
  const localeConfig = locales[locale];
  const [title, description] = page.meta[locale];
  const canonical = urlFor(pageKey, locale);
  const textMap =
    locale === "es"
      ? {}
      : { ...commonTexts[locale], ...pageTexts[pageKey][locale] };

  let html = sourceHtml;
  html = removeGeneratedLanguageSwitcher(html);
  html = setHtmlLanguage(html, localeConfig.lang);
  html = setBodyContext(html, locale, pageKey);
  html = improveSharedMarkup(html);
  html = setTitle(html, title);
  html = setCanonical(html, canonical);
  html = setMeta(html, "name", "description", description);
  html = setMeta(html, "name", "robots", page.noindex ? "noindex, follow" : pageKey === "shop" ? "index, follow, max-image-preview:large" : "index, follow");
  html = setMeta(html, "property", "og:locale", localeConfig.ogLocale);
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);
  if (html.includes('property="og:image:alt"')) {
    html = setMeta(html, "property", "og:image:alt", title.replace(/ \| Eze en 3D$/, ""));
  }
  html = injectLanguageAlternates(html, pageKey, locale);
  html = replaceStructuredData(html, pageKey, locale);
  html = rewriteInternalLinks(html, locale);
  html = html.split(oldWhatsappUrl).join(whatsappUrl(locale));
  html = localizeWhatsappMessages(html, textMap);
  html = normalizeLinkedIcons(html);
  html = translateVisibleHtml(html, textMap);
  html = renderPrices(html, localeConfig.lang);
  html = injectLanguageSwitcher(html, pageKey, locale);
  return html.endsWith("\n") ? html : `${html}\n`;
}

function renderPrices(html, language) {
  const checked = new Date(lampPrices.date);
  const date = checked.toLocaleDateString(language, { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit" });
  return html
    .replace(/<span class="price" data-price="([a-z]+)"(?: hidden)?>[^<]*<\/span>/g, (_, key) => {
      const price = lampPrices.ars[key];
      return `<span class="price" data-price="${key}"${price === null ? " hidden" : ""}>${formatPrice(price)}</span>`;
    })
    .replace(/<time data-price-date datetime="[^"]+">[^<]*<\/time>/g,
      `<time data-price-date datetime="${lampPrices.date}">${date}</time>`);
}

function findLinkedIcon(html, hrefFragment) {
  for (const match of html.matchAll(/<a\b[^>]*>[\s\S]*?<\/a\s*>/gi)) {
    const anchor = match[0];
    const openingTag = anchor.match(/^<a\b[^>]*>/i)?.[0] ?? "";
    if (!openingTag.includes(hrefFragment)) continue;
    if (openingTag.includes("whatsapp-float")) continue;
    const icon = anchor.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
    if (icon) return icon;
  }
  throw new Error(`No canonical icon found for ${hrefFragment}`);
}

function normalizeLinkedIcons(html) {
  return html.replace(/<a\b[^>]*>[\s\S]*?<\/a\s*>/gi, (anchor) => {
    const openingTag = anchor.match(/^<a\b[^>]*>/i)?.[0] ?? "";
    if (openingTag.includes("whatsapp-float")) return anchor;

    const currentIcon = anchor.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
    if (!currentIcon) return anchor;

    let canonicalIcon;
    if (openingTag.includes("wa.me/")) canonicalIcon = canonicalWhatsappIcon;
    if (openingTag.includes(storeProductsPath)) canonicalIcon = canonicalStoreIcon;
    if (!canonicalIcon) return anchor;

    const width = currentIcon.match(/\bwidth="([^"]+)"/i)?.[1];
    const height = currentIcon.match(/\bheight="([^"]+)"/i)?.[1];
    const resizedIcon = canonicalIcon
      .replace(/\bwidth="[^"]+"/i, width ? `width="${width}"` : "")
      .replace(/\bheight="[^"]+"/i, height ? `height="${height}"` : "");
    return anchor.replace(currentIcon, resizedIcon);
  });
}

function setHtmlLanguage(html, lang) {
  return html.replace(/<html\b[^>]*>/i, (tag) => {
    if (/\blang="[^"]*"/i.test(tag)) {
      return tag.replace(/\blang="[^"]*"/i, `lang="${lang}"`);
    }
    return tag.replace(/>$/, ` lang="${lang}">`);
  });
}

function setBodyContext(html, locale, pageKey) {
  return html.replace(/<body\b[^>]*>/i, (tag) => {
    let result = tag
      .replace(/\sdata-locale="[^"]*"/i, "")
      .replace(/\sdata-page="[^"]*"/i, "");
    return result.replace(/>$/, ` data-locale="${locale}" data-page="${pageKey}">`);
  });
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(title)}</title>`);
}

function setCanonical(html, canonical) {
  return html.replace(/<link\s+[^>]*rel="canonical"[^>]*>/i, (tag) =>
    replaceAttribute(tag, "href", canonical),
  );
}

function setMeta(html, selectorAttribute, selectorValue, content) {
  const escapedValue = escapeRegExp(selectorValue);
  const expression = new RegExp(
    `<meta\\s+[^>]*${selectorAttribute}="${escapedValue}"[^>]*>`,
    "i",
  );
  return html.replace(expression, (tag) => replaceAttribute(tag, "content", content));
}

function replaceAttribute(tag, attribute, value) {
  const escaped = escapeAttribute(value);
  const expression = new RegExp(`\\b${attribute}="[^"]*"`, "i");
  if (expression.test(tag)) return tag.replace(expression, `${attribute}="${escaped}"`);
  return tag.replace(/\s*\/?>(\s*)$/, ` ${attribute}="${escaped}" />$1`);
}

function injectLanguageAlternates(html, pageKey, locale) {
  html = html.replace(/\s*<link\s+[^>]*rel="alternate"[^>]*hreflang="[^"]+"[^>]*>\s*/gi, "\n");
  html = html.replace(/\s*<meta\s+[^>]*property="og:locale:alternate"[^>]*>\s*/gi, "\n");
  const links = languageOrder
    .map(
      (code) =>
        `  <link rel="alternate" hreflang="${locales[code].lang}" href="${urlFor(pageKey, code)}" />`,
    )
    .concat(`  <link rel="alternate" hreflang="x-default" href="${urlFor(pageKey, "es")}" />`)
    .join("\n");
  const ogAlternates = languageOrder
    .filter((code) => code !== locale)
    .map((code) => `  <meta property="og:locale:alternate" content="${locales[code].ogLocale}" />`)
    .join("\n");
  return html.replace(
    /(<link\s+[^>]*rel="canonical"[^>]*>)/i,
    `$1\n${links}\n${ogAlternates}`,
  );
}

function rewriteInternalLinks(html, locale) {
  for (const page of Object.values(pages)) {
    const linkPrefix = new RegExp(`href="${escapeRegExp(page.routes.es)}(?=["#?])`, "g");
    html = html.replace(linkPrefix, `href="${page.routes[locale]}`);
  }
  return html;
}

function improveSharedMarkup(html) {
  html = html.replace(/<nav\b[^>]*class="nav-links"[^>]*>[\s\S]*?<\/nav>/gi, (nav) =>
    nav.replace(/<a\b[^>]*>/gi, (tag) => {
      const classes = tag.match(/\bclass="([^"]*)"/)?.[1].split(/\s+/) || [];
      const clean = tag.replace(/\saria-current="[^"]*"/gi, "");
      return classes.includes("active") ? clean.replace(/>$/, ' aria-current="page">') : clean;
    }),
  );
  // Keep preview traffic and automated QA out of the production reports.
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (script) => {
    if (!script.includes("clarity.ms/tag/")) return script;
    return `<script>
    (function (w, d) {
      if (!["ezeen3d.com.ar", "www.ezeen3d.com.ar"].includes(w.location.hostname)) return;
      w.clarity = w.clarity || function () { (w.clarity.q = w.clarity.q || []).push(arguments); };
      var script = d.createElement("script");
      script.async = true;
      script.src = "https://www.clarity.ms/tag/y8emsxkuvf";
      d.head.appendChild(script);
    })(window, document);
  </script>`;
  });
  // The SVG embeds a 2.3 MB bitmap; the existing 96px PNG is the lighter favicon.
  html = html.replace(/\s*<link\b[^>]*type="image\/svg\+xml"[^>]*>/gi, "");
  html = html.replace(/\s*<a\b[^>]*class="skip-link"[^>]*>[\s\S]*?<\/a>/gi, "");
  html = html.replace(/(<body\b[^>]*>)/i, '$1\n  <a class="skip-link" href="#contenido">Saltar al contenido</a>');
  html = html.replace(/<main\b[^>]*>/i, (tag) =>
    /\btabindex=/.test(tag) ? tag : tag.replace(/>$/, ' tabindex="-1">'),
  );
  // Keep versioned scripts, models and brand assets in sync across languages.
  html = html.replace(/\b(href|src|content|data-turn)="((?:https:\/\/ezeen3d\.com\.ar)?\/(?!\/)[^"\s]*)"/g, (attribute, name, value) => {
    const url = new URL(value.replaceAll("&amp;", "&"), BASE_URL);
    const version = assetVersions[url.pathname.slice(1)];
    if (!version) return attribute;
    url.searchParams.set("v", version);
    const versioned = value.startsWith("https:") ? url.href : `${url.pathname}${url.search}${url.hash}`;
    return `${name}="${escapeAttribute(versioned)}"`;
  });
  return html;
}

function localizeWhatsappMessages(html, textMap) {
  return html.replace(/href="(https:\/\/wa\.me\/[^"\s]+)"/g, (attribute, href) => {
    const url = new URL(href.replaceAll("&amp;", "&"));
    const message = url.searchParams.get("text");
    if (textMap[message] === undefined) return attribute;
    url.searchParams.set("text", textMap[message]);
    return `href="${escapeAttribute(url.href)}"`;
  });
}

function translateVisibleHtml(html, textMap) {
  if (Object.keys(textMap).length === 0) return html;
  return html.replace(
    /<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/gi,
    (token) => {
      if (token.startsWith("<")) {
        if (/^<(?:script|style|!--)/i.test(token)) return token;
        return translateTagAttributes(token, textMap);
      }
      const leading = token.match(/^\s*/)?.[0] ?? "";
      const trailing = token.match(/\s*$/)?.[0] ?? "";
      const normalized = decodeEntities(token.trim().replace(/\s+/g, " "));
      const translated = textMap[normalized];
      if (translated === undefined) return token;
      return `${leading}${escapeText(translated)}${trailing}`;
    },
  );
}

function translateTagAttributes(tag, textMap) {
  return tag.replace(/\b(aria-label|alt|placeholder|title)="([^"]*)"/gi, (match, name, value) => {
    const decoded = decodeEntities(value);
    const translated = textMap[decoded];
    return translated === undefined ? match : `${name}="${escapeAttribute(translated)}"`;
  });
}

function removeGeneratedLanguageSwitcher(html) {
  return html.replace(/\s*<nav class="language-switcher"[\s\S]*?<\/nav>\s*/gi, "\n");
}

function injectLanguageSwitcher(html, pageKey, currentLocale) {
  const config = locales[currentLocale];
  const links = languageOrder
    .map((locale) => {
      const active = locale === currentLocale ? ' class="active" aria-current="page"' : "";
      return `        <a${active} href="${pages[pageKey].routes[locale]}" lang="${locales[locale].lang}" hreflang="${locales[locale].lang}">${locales[locale].label}</a>`;
    })
    .join("\n");
  const markup = `\n    <nav class="language-switcher" aria-label="${escapeAttribute(config.switchAria)}">\n      <span>${escapeText(config.switchLabel)}</span>\n      <div class="language-switcher-links">\n${links}\n      </div>\n    </nav>\n  `;
  return html.replace(/<\/footer>/i, `${markup}</footer>`);
}

function replaceStructuredData(html, pageKey, locale) {
  const expression = /\s*<script\s+[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi;
  if (pages[pageKey].noindex) return html.replace(expression, "\n");
  const json = JSON.stringify(buildSchema(pageKey, locale));
  return html.replace(expression, `\n<script type="application/ld+json">${json}</script>\n`);
}

function buildSchema(pageKey, locale) {
  const [title, description] = pages[pageKey].meta[locale];
  const canonical = urlFor(pageKey, locale);
  const homeUrl = urlFor("home", locale);
  const labelMap = locale === "es" ? {} : { ...commonTexts[locale], ...pageTexts[pageKey][locale] };
  const translate = (text) => labelMap[text] ?? text;
  const graph = [
    {
      "@type": "WebSite",
      "@id": `${homeUrl}#website`,
      name: "Eze en 3D",
      url: homeUrl,
      inLanguage: locales[locale].lang,
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Eze en 3D",
      url: `${BASE_URL}/`,
      logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.png` },
      sameAs: ["https://www.instagram.com/eze.en.3d/", googleMapsUrl],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#business`,
      name: "Eze en 3D",
      url: `${BASE_URL}/`,
      image: `${BASE_URL}/logo.png`,
      telephone: "+54 9 11 7644-5565",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Palermo",
        addressRegion: "Buenos Aires",
        addressCountry: "AR",
      },
      areaServed: ["Palermo", "CABA", "Buenos Aires", "Argentina"],
      hasMap: googleMapsUrl,
      sameAs: ["https://www.instagram.com/eze.en.3d/", googleMapsUrl],
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: locales[locale].lang,
      isPartOf: { "@id": `${homeUrl}#website` },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      about: { "@id": `${BASE_URL}/#business` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: translate("Inicio"),
          item: homeUrl,
        },
        ...(pageKey === "home"
          ? []
          : [
              {
                "@type": "ListItem",
                position: 2,
                name: translate(pageLabels[pageKey]),
                item: canonical,
              },
            ]),
      ],
    },
  ];

  if (servicePages.has(pageKey)) {
    graph.push({
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: translate(pageLabels[pageKey]),
      description,
      provider: { "@id": `${BASE_URL}/#business` },
      areaServed: ["Palermo", "CABA", "Buenos Aires", "Argentina"],
    });
  }

  if (faq[pageKey]?.[locale]) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faq[pageKey][locale].map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }

  if (pageKey === "shop") {
    const productNames = ["Kumo", "Nido", "Aria", "Vórtice", "Burbuja", "Halo", "Amanita", "Órbita"];
    const productUrls = Object.values(lampProducts);
    graph.push({
      "@type": "ItemList",
      "@id": `${canonical}#lamps`,
      name: translate("Lámparas de mesa impresas en 3D"),
      numberOfItems: productNames.length,
      itemListElement: productNames.map((name, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        url: productUrls[index],
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

function whatsappUrl(locale) {
  return `https://wa.me/5491176445565?text=${encodeURIComponent(locales[locale].whatsappMessage)}`;
}

function routeToFile(route) {
  if (route.endsWith(".html")) return route.replace(/^\//, "");
  return path.join(route.replace(/^\//, ""), "index.html");
}

function buildSitemap() {
  const priorities = {
    home: "1.0",
    onDemand: "0.9",
    spares: "0.85",
    custom: "0.85",
    shop: "0.8",
    contact: "0.8",
    calculator: "0.75",
    policies: "0.4",
  };
  const imagePaths = ["kumo", "nido", "aria", "vortice", "burbuja", "halo", "amanita", "orbita"];
  const entries = [];
  for (const pageKey of Object.keys(priorities)) {
    for (const locale of languageOrder) {
      const alternates = languageOrder
        .map(
          (code) =>
            `    <xhtml:link rel="alternate" hreflang="${locales[code].lang}" href="${urlFor(pageKey, code)}" />`,
        )
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(pageKey, "es")}" />`)
        .join("\n");
      const images =
        pageKey === "shop"
          ? `\n${imagePaths
              .map(
                (name) =>
                  `    <image:image><image:loc>${BASE_URL}/public/fotos/velador-lampara-de-mesa-3d-${name}.webp</image:loc></image:image>`,
              )
              .join("\n")}`
          : "";
      entries.push(`  <url>\n    <loc>${urlFor(pageKey, locale)}</loc>\n${alternates}\n    <lastmod>${contentUpdated}</lastmod>\n    <changefreq>${pageKey === "policies" ? "yearly" : "monthly"}</changefreq>\n    <priority>${priorities[pageKey]}</priority>${images}\n  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:xhtml="http://www.w3.org/1999/xhtml"\n  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.join("\n")}\n</urlset>\n`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttribute(value) {
  return escapeText(value).replace(/"/g, "&quot;");
}

function decodeEntities(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/gi, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)));
}
