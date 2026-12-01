// Pre-renders the page in every language into static HTML after `vite build`:
//   build/index.html      Russian (the default, what search engines index first)
//   build/en/index.html   English
//   build/kk/index.html   Kazakh
// plus build/sitemap.xml. Each page carries its own title, description, Open
// Graph tags, canonical and hreflang links and schema.org data, and the full
// rendered markup, so crawlers get real content without running JavaScript.
// The client bundle then hydrates the markup (src/index.tsx).
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const SITE = "https://autoex.kz";
const BUILD = new URL("../build/", import.meta.url);
const SSR_OUT = new URL("../build-ssr/", import.meta.url);

const LANGUAGES = [
  { lng: "ru", path: "/", locale: "ru_RU", city: "Алматы" },
  { lng: "en", path: "/en/", locale: "en_US", city: "Almaty" },
  { lng: "kk", path: "/kk/", locale: "kk_KZ", city: "Алматы" },
];
const SERVICE_IDS = ["graphics", "localization", "socials", "corporate", "pharma", "audio"];

const escapeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const readLocale = async (lng) =>
  JSON.parse(await readFile(new URL(`../src/locales/${lng}/translation.json`, import.meta.url), "utf8"));

const structuredData = (page, locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE}/#organization`,
  name: "Autoex",
  alternateName: "АВТОЭКС",
  url: SITE + page.path,
  inLanguage: page.lng,
  description: locale.meta.description,
  foundingDate: "2010",
  telephone: locale.contact.phoneNumber.replace(/\s+/g, ""),
  email: locale.contact.email,
  logo: `${SITE}/images/logo/autoex-512.png`,
  image: `${SITE}/images/logo/autoex-512.png`,
  address: { "@type": "PostalAddress", addressLocality: page.city, addressCountry: "KZ" },
  areaServed: ["KZ", "KG", "UZ", "GE", "AM", "MN", "AZ"],
  knowsLanguage: ["ru", "kk", "en"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: locale.stats.label,
    itemListElement: SERVICE_IDS.map((id) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: locale.services[id].title,
        description: locale.services[id].description,
      },
    })),
  },
});

const headFor = (page, rendered, locale) => {
  const url = SITE + page.path;
  const lines = [
    `<meta name="description" content="${escapeAttr(rendered.description)}" />`,
    `<meta property="og:title" content="${escapeAttr(rendered.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(rendered.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Autoex" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/images/logo/autoex-512.png" />`,
    `<meta property="og:locale" content="${page.locale}" />`,
    ...LANGUAGES.filter((l) => l !== page).map(
      (l) => `<meta property="og:locale:alternate" content="${l.locale}" />`
    ),
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l.lng}" href="${SITE + l.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(page, locale)).replace(/</g, "\u003c")}</script>`,
  ];
  return lines.join("\n    ");
};

const sitemap = (today) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGUAGES.map(
  (page) => `  <url>
    <loc>${SITE + page.path}</loc>
    <lastmod>${today}</lastmod>
${LANGUAGES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.lng}" href="${SITE + l.path}" />`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/" />
  </url>`
).join("\n")}
</urlset>
`;

const template = await readFile(new URL("index.html", BUILD), "utf8");
if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("build/index.html has no <!--app-head--> / <!--app-html--> markers; run vite build first");
}

await build({
  configFile: fileURLToPath(new URL("../vite.config.ts", import.meta.url)),
  logLevel: "warn",
  build: { ssr: "src/entry-server.tsx", outDir: "build-ssr", emptyOutDir: true },
});
const { render } = await import(new URL("entry-server.js", SSR_OUT).href);

for (const page of LANGUAGES) {
  const locale = await readLocale(page.lng);
  const rendered = await render(page.lng);
  const html = template
    .replace('<html lang="ru">', `<html lang="${page.lng}">`)
    .replace("<title>Autoex</title>", `<title>${escapeText(rendered.title)}</title>`)
    .replace("<!--app-head-->", headFor(page, rendered, locale))
    .replace("<!--app-html-->", rendered.html);
  const dir = new URL(`.${page.path}`, BUILD);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), html);
  console.log(`prerendered ${page.path} (${rendered.html.length} bytes of markup)`);
}

await writeFile(new URL("sitemap.xml", BUILD), sitemap(new Date().toISOString().slice(0, 10)));
await rm(SSR_OUT, { recursive: true, force: true });
