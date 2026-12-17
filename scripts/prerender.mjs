import { build } from "vite";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { pathToFileURL } from "node:url";

const temp = resolve("node_modules/.prerender");
try {
  await build({ configFile: "vite.config.ts", ssr: { noExternal: true }, build: { ssr: "scripts/entry-server.jsx", outDir: temp, emptyOutDir: true } });
  const { render, getSeo } = await import(pathToFileURL(resolve(temp, "entry-server.js")).href);
  const template = await readFile("dist/index.html", "utf8");
  const sitemap = await readFile("public/sitemap.xml", "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  if (!urls.length) throw new Error("O sitemap não contém rotas para pré-renderizar.");
  const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  for (const url of urls) {
    const path = url.pathname;
    const seo = getSeo(path);
    if (!seo || url.origin !== "https://adqpal.org" || seo.url !== url.href) throw new Error(`Rota inválida no sitemap: ${url.href}`);
    const { html, styles } = render(path);
    if ((html.match(/<h1\b/g) || []).length !== 1) throw new Error(`A rota ${path} deve conter exatamente um H1.`);
    const output = template
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
      .replace(/<meta name="description"[^>]*\/>/, `<meta name="description" content="${escapeHtml(seo.description)}" />`)
      .replace(/<link rel="canonical"[^>]*\/>/, `<link rel="canonical" href="${escapeHtml(seo.url)}" />`)
      .replace("</head>", `${styles}\n<script id="seo-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c")}</script>\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const file = resolve("dist", `.${path}`, "index.html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, output);
    console.log(`Pré-renderizado: ${path}`);
  }
} finally {
  await rm(temp, { recursive: true, force: true });
}
