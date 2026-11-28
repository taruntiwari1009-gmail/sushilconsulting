import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "../src/data/site.mjs";
import { loadDataBriefFeed } from "../src/lib/substack.mjs";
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

  await mkdir(path.join(ROOT, "assets", "css"), { recursive: true });
  await mkdir(path.join(ROOT, "assets", "js"), { recursive: true });
  await mkdir(path.join(ROOT, "assets", "data"), { recursive: true });

  await writeFile(path.join(ROOT, "assets", "css", "main.css"), cssBundle, "utf8");
  await writeFile(path.join(ROOT, "assets", "js", "main.js"), jsSource, "utf8");

  return {
    cssVersion: shortHash(cssBundle),
    jsVersion: shortHash(jsSource)
  };
}

async function buildSite(versions, feedData) {
  await writeFile(
    path.join(ROOT, "assets", "data", "data-brief.json"),
    JSON.stringify(
      {
        status: feedData.status,
        statusMessage: feedData.statusMessage,
        publicationUrl: feedData.publicationUrl,
        rssUrl: feedData.rssUrl,
        subscribeUrl: feedData.subscribeUrl,
        articleCount: feedData.articles.length,
        articles: feedData.articles
      },
      null,
      2
    ),
    "utf8"
  );

  const routes = [
    { out: "index.html", html: buildHomePage(RESOLVED_SITE_URL, versions, feedData) },
    { out: "404.html", html: build404Page() }
  ];

  for (const route of routes) {
    const outPath = path.join(ROOT, route.out);
    await writeFile(outPath, route.html, "utf8");

    const titleMatch = route.html.match(/<title>([^<]+)<\/title>/);
    const descMatch = route.html.match(/<meta name="description" content="([^"]+)">/);
    const h1Matches = route.html.match(/<h1\b/g) || [];
    if (!titleMatch || !descMatch || h1Matches.length !== 1) {
      throw new Error(`Metadata/heading validation failed in ${route.out}`);
    }
  }

  // Verify all anchor links in index.html match real element IDs
  const homeHtml = routes[0].html;
  const anchorRefs = [...homeHtml.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(anchorRefs)) {
    if (!homeHtml.includes(`id="${id}"`)) {
      throw new Error(`Broken same-page anchor #${id} in index.html`);
    }
  }

  // Verify no prohibited backend or storage calls exist in built JS
  const jsOutput = await readFile(path.join(ROOT, "assets", "js", "main.js"), "utf8");
  const prohibited = ["supabase", "firebase", "localStorage", "sessionStorage", "fetch("];
  for (const token of prohibited) {
    if (jsOutput.toLowerCase().includes(token.toLowerCase())) {
      throw new Error(`Prohibited token "${token}" found in built JS`);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${RESOLVED_SITE_URL}/</loc>\n  </url>\n  <url>\n    <loc>${RESOLVED_SITE_URL}/insights/green-pipeline-trusted-data/</loc>\n  </url>\n</urlset>\n`;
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
  await cp(path.join(ROOT, "404.html"), path.join(DIST, "404.html"));
  await cp(path.join(ROOT, "robots.txt"), path.join(DIST, "robots.txt"));
  await cp(path.join(ROOT, "sitemap.xml"), path.join(DIST, "sitemap.xml"));
  await cp(path.join(ROOT, "_headers"), path.join(DIST, "_headers"));
  await cp(path.join(ROOT, "assets"), path.join(DIST, "assets"), { recursive: true });\n  await cp(path.join(ROOT, "insights"), path.join(DIST, "insights"), { recursive: true });

  console.log(
    `Built and verified production assets (css v=${versions.cssVersion}, js v=${versions.jsVersion}, Data Brief status=${feedData.status}, articles=${feedData.articles.length}).`
  );
}

const versions = await buildAssets();
const feedData = await loadDataBriefFeed();
await buildSite(versions, feedData);
