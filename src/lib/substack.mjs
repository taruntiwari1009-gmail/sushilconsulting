import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLICATION } from "../config/publication.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FALLBACK_PATH = path.resolve(__dirname, "../data/data-brief-fallback.json");

const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "'",
  rsquo: "'",
  ldquo: '"',
  rdquo: '"',
  hellip: "..."
};

export function decodeHtmlEntities(str) {
  return String(str || "").replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (_, entity) => {
    if (entity.startsWith("#x") || entity.startsWith("#X")) {
      const code = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    }
    if (entity.startsWith("#")) {
      const code = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : "";
    }
    return NAMED_ENTITIES[entity] ?? _;
  });
}

export function stripCdata(value) {
  return String(value || "").replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i, "$1");
}

export function sanitizePlainText(raw, maxLen = 0) {
  const withoutScripts = stripCdata(raw)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  const decoded = decodeHtmlEntities(withoutScripts).replace(/\s+/g, " ").trim();
  if (maxLen > 0 && decoded.length > maxLen) {
    return `${decoded.slice(0, maxLen).replace(/\s+\S*$/, "")}...`;
  }
  return decoded;
}

export function sanitizeHttpsUrl(raw) {
  const cleaned = decodeHtmlEntities(stripCdata(raw)).trim();
  if (!cleaned) return "";
  try {
    const u = new URL(cleaned);
    return u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

export function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const match = block.match(re);
  return match ? match[1].trim() : "";
}

function extractCoverImage(block, rawHtmlContent) {
  const enclosure = block.match(/<enclosure[^>]+url=["']([^"']+)["'][^>]*>/i);
  if (enclosure) {
    const url = sanitizeHttpsUrl(enclosure[1]);
    if (url) return url;
  }
  const media = block.match(/<media:content[^>]+url=["']([^"']+)["'][^>]*>/i);
  if (media) {
    const url = sanitizeHttpsUrl(media[1]);
    if (url) return url;
  }
  const imgMatch = String(rawHtmlContent || "").match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
  if (imgMatch) {
    return sanitizeHttpsUrl(imgMatch[1]);
  }
  return "";
}

function mapCategoryFromRssTags(rawCategories) {
  const tags = rawCategories.map((t) => t.trim()).filter(Boolean);
  if (!tags.length) {
    return { key: "", label: "" };
  }
  const combined = tags.join(" ").toLowerCase();
  if (/(owasp|security|penetration|cyber|governance|compliance|network security|trust)/.test(combined)) {
    return { key: "security-trust", label: "Security & Trust" };
  }
  if (/(power bi|tableau|kpi|dashboard|dax|power query|business intelligence|decision intelligence|analytics|modelling)/.test(combined)) {
    return { key: "analytics-intelligence", label: "Analytics & Intelligence" };
  }
  if (/(strategy|transformation|system architecture|automation|alignment|better systems)/.test(combined)) {
    return { key: "building-better-systems", label: "Building Better Systems" };
  }
  if (/(data engineering|sql|python|pyspark|etl|elt|snowflake|databricks|cloud|integration|architecture)/.test(combined)) {
    return { key: "data-engineering-platforms", label: "Data Engineering & Platforms" };
  }
  return { key: "other", label: tags[0] };
}

function estimateReadingMinutes(plainFullText) {
  const words = String(plainFullText || "").trim().split(/\s+/).filter(Boolean).length;
  if (words < 80) return null;
  return Math.max(1, Math.round(words / 200));
}

export function parseSubstackRssXml(xml) {
  const items = [];
  const seenKeys = new Set();
  const itemMatches = String(xml || "").matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi);

  for (const [, block] of itemMatches) {
    const title = sanitizePlainText(extractTag(block, "title"));
    const url = sanitizeHttpsUrl(extractTag(block, "link"));
    const guid = sanitizePlainText(extractTag(block, "guid"));
    const dedupeKey = url || guid || title;

    if (!title || !url || seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    const rawEncoded = extractTag(block, "content:encoded");
    const rawDesc = extractTag(block, "description");
    const rawBody = rawEncoded || rawDesc;

    const fullPlain = sanitizePlainText(rawBody);
    const excerpt = sanitizePlainText(rawDesc || rawBody, 220) || "Read the full perspective on Substack.";
    const pubDateRaw = sanitizePlainText(extractTag(block, "pubDate"));
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : null;
    const timestamp = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate.getTime() : 0;
    const formattedDate =
      timestamp > 0
        ? new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(parsedDate)
        : "";

    const rawCats = [...block.matchAll(/<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi)].map((m) =>
      sanitizePlainText(m[1])
    );
    const mappedCategory = mapCategoryFromRssTags(rawCats);
    const coverImage = extractCoverImage(block, stripCdata(rawBody));
    const readingMinutes = estimateReadingMinutes(fullPlain);

    items.push({
      title,
      url,
      excerpt,
      formattedDate,
      timestamp,
      coverImage,
      category: mappedCategory.key,
      categoryLabel: mappedCategory.label,
      readingMinutes
    });
  }

  return items.sort((a, b) => b.timestamp - a.timestamp);
}

async function readFallbackArticles() {
  try {
    const raw = await readFile(FALLBACK_PATH, "utf8");
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed?.articles) ? parsed.articles : [];
    return list
      .filter((item) => item && typeof item.title === "string" && sanitizeHttpsUrl(item.url))
      .map((item) => ({
        title: sanitizePlainText(item.title),
        url: sanitizeHttpsUrl(item.url),
        excerpt: sanitizePlainText(item.excerpt || "", 220),
        formattedDate: sanitizePlainText(item.formattedDate || ""),
        timestamp: item.isoDate ? Date.parse(item.isoDate) || 0 : 0,
        coverImage: sanitizeHttpsUrl(item.coverImage || ""),
        category: sanitizePlainText(item.category || "data-engineering-platforms"),
        categoryLabel: sanitizePlainText(item.categoryLabel || "Data Engineering & Platforms"),
        readingMinutes: typeof item.readingMinutes === "number" ? item.readingMinutes : null
      }))
      .sort((a, b) => b.timestamp - a.timestamp);
  } catch {
    return [];
  }
}

export async function loadDataBriefFeed() {
  const configured = Boolean(PUBLICATION.publicationUrl && PUBLICATION.rssUrl);
  if (!configured) {
    const fallbackArticles = await readFallbackArticles();
    return {
      status: "not-configured",
      statusMessage: "Publication URL pending configuration in src/config/publication.mjs.",
      publicationUrl: "",
      rssUrl: "",
      subscribeUrl: "",
      articles: fallbackArticles
    };
  }

  try {
    const response = await fetch(PUBLICATION.rssUrl, {
      headers: { Accept: "application/rss+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const xml = await response.text();
    const articles = parseSubstackRssXml(xml);
    return {
      status: "live",
      statusMessage: `Synced from ${PUBLICATION.rssUrl}`,
      publicationUrl: PUBLICATION.publicationUrl,
      rssUrl: PUBLICATION.rssUrl,
      subscribeUrl: PUBLICATION.subscribeUrl,
      articles
    };
  } catch (err) {
    const fallbackArticles = await readFallbackArticles();
    return {
      status: "fallback",
      statusMessage: `RSS fetch unavailable during build (${err?.message || "network error"}); using local fallback JSON.`,
      publicationUrl: PUBLICATION.publicationUrl,
      rssUrl: PUBLICATION.rssUrl,
      subscribeUrl: PUBLICATION.subscribeUrl,
      articles: fallbackArticles
    };
  }
}
