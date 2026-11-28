import { createHash } from "node:crypto";
import { access, cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "../src/data/site.mjs";
import { buildDataExperiencePage } from "../src/pages/data-experience.mjs";
import { buildEcommercePage } from "../src/pages/ecommerce-intelligence.mjs";
import { build404Page, buildHomePage } from "../src/pages/home.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const RESOLVED_SITE_URL = (process.env.SITE_URL || process.env.CF_PAGES_URL || SITE.baseUrl).replace(/\/+$/, "");

function shortHash(text) {
  return createHash("sha256").update(text).digest("hex").slice(0, 8);
}

async function buildAssets() {
  const stylesDir = path.join(ROOT, "src", "styles");
  const cssFiles = (await readdir(stylesDir)).filter((f) => f.endsWith(".css")).sort();
  const cssParts = await Promise.all(
    cssFiles.map((f) => readFile(path.join(stylesDir, f), "utf8"))
  );

  const cssBundle = cssParts.join("\n");
  const jsSource = await readFile(path.join(ROOT, "src", "scripts", "main.js"), "utf8");
  const dashJsSource = await readFile(path.join(ROOT, "src", "scripts", "ecommerce-dashboard.js"), "utf8");

  await mkdir(path.join(ROOT, "assets", "css"), { recursive: true });
  await mkdir(path.join(ROOT, "assets", "js"), { recursive: true });

  await writeFile(path.join(ROOT, "assets", "css", "main.css"), cssBundle, "utf8");
  await writeFile(path.join(ROOT, "assets", "js", "main.js"), jsSource, "utf8");
  await writeFile(path.join(ROOT, "assets", "js", "ecommerce-dashboard.js"), dashJsSource, "utf8");

  return {
    cssVersion: shortHash(cssBundle),
    jsVersion: shortHash(jsSource),
    dashJsVersion: shortHash(dashJsSource)
  };
}

async function buildSite(versions) {
  const routes = [
    { out: "index.html", html: buildHomePage(RESOLVED_SITE_URL, versions) },
    { out: "data-experience/index.html", html: buildDataExperiencePage(RESOLVED_SITE_URL, versions) },
    { out: "data-experience/ecommerce-intelligence/index.html", html: buildEcommercePage(RESOLVED_SITE_URL, versions) },
    { out: "404.html", html: build404Page() }
  ];

  for (const route of routes) {
    const outPath = path.join(ROOT, route.out);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, route.html, "utf8");

    const titleMatch = route.html.match(/<title>([^<]+)<\/title>/);
    const descMatch = route.html.match(/<meta name="description" content="([^"]+)">/);
    const h1Matches = route.html.match(/<h1\b/g) || [];
    if (!titleMatch || !descMatch || h1Matches.length !== 1) {
      throw new Error(`Metadata/heading validation failed in ${route.out}`);
    }
  }

  // Verify all same-page anchor links across every route match real element IDs
  for (const route of routes) {
    const anchorRefs = [...route.html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    for (const id of new Set(anchorRefs)) {
      if (!route.html.includes(`id="${id}"`)) {
        throw new Error(`Broken same-page anchor #${id} in ${route.out}`);
      }
    }
  }

  // Verify no prohibited backend or secret tokens exist in built JS
  const jsOutput = await readFile(path.join(ROOT, "assets", "js", "main.js"), "utf8");
  for (const token of ["supabase", "firebase", "localStorage", "sessionStorage", "fetch(", "KAGGLE_KEY", "SERVICE_ROLE"]) {
    if (jsOutput.toLowerCase().includes(token.toLowerCase())) {
      throw new Error(`Prohibited token "${token}" found in built main.js`);
    }
  }

  const dashOutput = await readFile(path.join(ROOT, "assets", "js", "ecommerce-dashboard.js"), "utf8");
  for (const token of ["KAGGLE", "SERVICE_ROLE", "localStorage", "sessionStorage"]) {
    if (dashOutput.toLowerCase().includes(token.toLowerCase())) {
      throw new Error(`Prohibited token "${token}" found in built ecommerce-dashboard.js`);
    }
  }

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <url><loc>${RESOLVED_SITE_URL}/</loc></url>`,
    `  <url><loc>${RESOLVED_SITE_URL}/data-experience/</loc></url>`,
    `  <url><loc>${RESOLVED_SITE_URL}/data-experience/ecommerce-intelligence/</loc></url>`,
    "</urlset>",
    ""
  ].join("\n");

  await writeFile(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
  await writeFile(
    path.join(ROOT, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${RESOLVED_SITE_URL}/sitemap.xml\n`,
    "utf8"
  );

  // Assemble clean production-only dist/ directory for Cloudflare Pages
  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });
  await cp(path.join(ROOT, "index.html"), path.join(DIST, "index.html"));
  await cp(path.join(ROOT, "data-experience"), path.join(DIST, "data-experience"), { recursive: true });
  await cp(path.join(ROOT, "404.html"), path.join(DIST, "404.html"));
  await cp(path.join(ROOT, "robots.txt"), path.join(DIST, "robots.txt"));
  await cp(path.join(ROOT, "sitemap.xml"), path.join(DIST, "sitemap.xml"));
  await cp(path.join(ROOT, "_headers"), path.join(DIST, "_headers"));
  await cp(path.join(ROOT, "assets"), path.join(DIST, "assets"), { recursive: true });

  // Verify every local relative asset/page reference resolves inside dist/
  for (const route of routes) {
    const routeDir = path.dirname(path.join(DIST, route.out));
    const localRefs = [...route.html.matchAll(/\b(?:href|src)="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((ref) => !/^(?:https?:|mailto:|#|data:)/i.test(ref));
    for (const ref of localRefs) {
      const cleanRef = ref.split("#")[0].split("?")[0];
      if (!cleanRef) continue;
      const target = path.resolve(routeDir, cleanRef);
      try {
        await access(target);
      } catch {
        throw new Error(`Broken local reference "${ref}" in ${route.out} -> ${target}`);
      }
    }
  }

  console.log(
    `Built and verified production assets (css v=${versions.cssVersion}, js v=${versions.jsVersion}, dash v=${versions.dashJsVersion}).`
  );
}

const versions = await buildAssets();
await buildSite(versions);
