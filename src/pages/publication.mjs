import { PUBLICATION } from "../config/publication.mjs";
import { SITE } from "../data/site.mjs";
import { escapeHtml } from "../lib/substack.mjs";
import { ARROW_UP_RIGHT } from "../templates/layout.mjs";

export function buildPublicationPage(siteUrl = SITE.baseUrl, versions = {}, feedData = null) {
  const articles = Array.isArray(feedData?.articles) ? feedData.articles : [];
  const hasPublished = articles.length > 0;
  const pubUrl = feedData?.publicationUrl || PUBLICATION.publicationUrl;
  const subscribeUrl = feedData?.subscribeUrl || PUBLICATION.subscribeUrl;
  const normalizedBase = siteUrl.replace(/\/+$/, "");
  const pageCanonical = `${normalizedBase}/the-data-brief/`;

  const pubSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: PUBLICATION.name,
    description: PUBLICATION.purpose,
    url: pubUrl || pageCanonical,
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      url: `${normalizedBase}/`
    }
  };

  const leadArticle = hasPublished ? articles[0] : null;
  const remainingArticles = hasPublished ? articles.slice(1) : [];

  const featuredBlock = leadArticle
    ? `
    <div class="pub-feature-spread">
      <div class="pub-feature-cover">
        ${
          leadArticle.coverImage
            ? `<img src="${escapeHtml(leadArticle.coverImage)}" alt="Cover image for ${escapeHtml(leadArticle.title)}" loading="lazy">`
            : `<div class="pub-feature-typographic">
                 <span class="mono-index" style="color:var(--accent-violet);">${escapeHtml(leadArticle.categoryLabel || "THE DATA BRIEF")}</span>
                 <strong>${escapeHtml(leadArticle.title)}</strong>
                 <span class="mono-index" style="color:var(--muted-grey);">PUBLISHED ON SUBSTACK</span>
               </div>`
        }
      </div>
      <div>
        <div class="brief-meta-line">
          ${leadArticle.categoryLabel ? `<span class="tag tag--lavender">${escapeHtml(leadArticle.categoryLabel)}</span>` : ""}
          ${leadArticle.formattedDate ? `<span>${escapeHtml(leadArticle.formattedDate)}</span>` : ""}
          ${leadArticle.readingMinutes ? `<span>${leadArticle.readingMinutes} min read</span>` : ""}
        </div>
        <h2 class="display-lg" style="margin-top:14px;">${escapeHtml(leadArticle.title)}</h2>
        <p class="lead" style="margin-top:14px;">${escapeHtml(leadArticle.excerpt)}</p>
        <div class="btn-group" style="margin-top:24px;">
          <a class="btn btn-primary" href="${escapeHtml(leadArticle.url)}" target="_blank" rel="noopener noreferrer">Read article on Substack ${ARROW_UP_RIGHT}</a>
        </div>
      </div>
    </div>`
    : `
    <div class="pub-feature-spread">
      <div class="pub-feature-cover">
        <div class="pub-feature-typographic">
          <span class="mono-index" style="color:var(--accent-violet);">EDITORIAL LAUNCH · ISSUE 01 IN PREPARATION</span>
          <strong>First essays are being prepared on Substack.</strong>
          <span class="mono-index" style="color:var(--muted-grey);">HOSTED ON TARUNWHY.SUBSTACK.COM</span>
        </div>
      </div>
      <div>
        <span class="tag tag--lavender">Editorial Status</span>
        <h2 class="display-lg" style="margin-top:14px;">No published issues yet — subscribe to receive the first brief.</h2>
        <p class="lead" style="margin-top:14px;">We do not display fabricated articles or placeholder dates. As soon as our first essay goes live on Substack, it will appear here automatically via the official RSS feed.</p>
        <div class="btn-group" style="margin-top:24px;">
          ${subscribeUrl ? `<a class="btn btn-primary" href="${escapeHtml(subscribeUrl)}" target="_blank" rel="noopener noreferrer">Subscribe on Substack ${ARROW_UP_RIGHT}</a>` : ""}
          ${pubUrl ? `<a class="btn btn-secondary" href="${escapeHtml(pubUrl)}" target="_blank" rel="noopener noreferrer">Visit Substack Publication ${ARROW_UP_RIGHT}</a>` : ""}
        </div>
      </div>
    </div>`;

  const latestRows = hasPublished
    ? remainingArticles
        .map((art) => {
          const metaParts = [art.formattedDate, art.readingMinutes ? `${art.readingMinutes} min read` : ""].filter(Boolean);
          return `
        <article class="journal-row" data-brief-item data-brief-category="${escapeHtml(art.category || "all")}">
          <div class="journal-row-meta">
            ${art.categoryLabel ? `<span style="color:var(--accent-violet);font-weight:600;">${escapeHtml(art.categoryLabel)}</span>` : `<span>The Data Brief</span>`}
            ${metaParts.map((m) => `<span>${escapeHtml(m)}</span>`).join("")}
          </div>
          <div class="journal-row-main">
            <h3>${escapeHtml(art.title)}</h3>
            <p>${escapeHtml(art.excerpt)}</p>
          </div>
          <div class="journal-row-media">
            ${art.coverImage ? `<div class="journal-row-thumb"><img src="${escapeHtml(art.coverImage)}" alt="Cover for ${escapeHtml(art.title)}" loading="lazy"></div>` : ""}
            <a class="btn-inline" href="${escapeHtml(art.url)}" target="_blank" rel="noopener noreferrer">Read article ${ARROW_UP_RIGHT}</a>
          </div>
        </article>`;
        })
        .join("")
    : PUBLICATION.plannedTopics
        .map((topic, idx) => {
          const panelId = `hub-topic-outline-${idx}`;
          return `
        <article class="journal-row" data-brief-item data-brief-category="${topic.category}">
          <div class="journal-row-meta">
            <span style="color:var(--accent-violet);font-weight:600;">${escapeHtml(topic.categoryLabel)}</span>
            <span>Editorial Suggestion · ${topic.num}</span>
            <span>Not yet published</span>
          </div>
          <div class="journal-row-main">
            <h3>${escapeHtml(topic.title)}</h3>
            <p>${escapeHtml(topic.summary)}</p>
            <div class="brief-outline-panel" id="${panelId}" hidden>${escapeHtml(topic.outline)}</div>
          </div>
          <div class="journal-row-media">
            <button type="button" class="brief-outline-toggle" aria-expanded="false" aria-controls="${panelId}" data-accordion-trigger>
              Topic notes <span data-accordion-sign>+</span>
            </button>
          </div>
        </article>`;
        })
        .join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f6">
  <title>${escapeHtml(PUBLICATION.name)} | Better Perspectives. Better Decisions.</title>
  <meta name="description" content="${escapeHtml(PUBLICATION.supportingText)}">
  <meta property="og:title" content="${escapeHtml(PUBLICATION.name)}">
  <meta property="og:description" content="${escapeHtml(PUBLICATION.supportingText)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${escapeHtml(pageCanonical)}">
  <meta property="og:site_name" content="${SITE.brand}">
  <link rel="canonical" href="${escapeHtml(pageCanonical)}">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/css/main.css?v=${versions.cssVersion || "1"}">
  <script type="application/ld+json">${JSON.stringify(pubSchema)}</script>
</head>
<body id="top">
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" id="site-header">
    <div class="container nav-bar">
      <a class="brand" href="../index.html" aria-label="${SITE.brand} — Return to consultancy home">
        <span class="brand-mark" aria-hidden="true">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
            <path d="M6 7.5C6 5.57 7.57 4 9.5 4H14.5C16.43 4 18 5.57 18 7.5C18 9.43 16.43 11 14.5 11H9.5C7.57 11 6 12.57 6 14.5V16.5C6 18.43 7.57 20 9.5 20H14.5C16.43 20 18 18.43 18 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <circle cx="18" cy="7.5" r="2" fill="#5a46a8"/>
            <circle cx="6" cy="16.5" r="2" fill="#216e54"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">The Data Brief</span>
          <span class="brand-sub">By Sushil Consulting</span>
        </span>
      </a>

      <nav class="nav-anchors" aria-label="Publication navigation">
        <a class="nav-anchor-link" href="../index.html">Consultancy Home</a>
        <a class="nav-anchor-link" href="#featured">Featured</a>
        <a class="nav-anchor-link" href="#categories">Categories</a>
        <a class="nav-anchor-link" href="#latest">Articles</a>
        <a class="nav-anchor-link" href="#subscribe">Subscribe</a>
      </nav>

      <div style="display:flex;align-items:center;gap:10px;">
        ${subscribeUrl ? `<a class="btn btn-primary" style="padding:9px 16px;font-size:13px;" href="${escapeHtml(subscribeUrl)}" target="_blank" rel="noopener noreferrer">Subscribe ${ARROW_UP_RIGHT}</a>` : ""}
      </div>
    </div>
    <div class="scroll-progress-track" aria-hidden="true"><div class="scroll-progress-bar" data-scroll-progress></div></div>
  </header>

  <main id="main-content" data-brief-section>
    <!-- A. PUBLICATION HERO -->
    <section class="pub-hero">
      <div class="container pub-hero-grid">
        <div class="pub-hero-copy">
          <span class="pub-kicker">THE DATA BRIEF · BY SUSHIL CONSULTING</span>
          <h1 class="display-xl">Better perspectives. <span class="serif-accent">Better decisions.</span></h1>
          <p class="lead">${escapeHtml(PUBLICATION.supportingText)}</p>
          <div class="btn-group" style="margin-top:26px;">
            <a class="btn btn-primary" href="#latest">Read latest perspectives</a>
            ${pubUrl ? `<a class="btn btn-secondary" href="${escapeHtml(pubUrl)}" target="_blank" rel="noopener noreferrer">Open on Substack ${ARROW_UP_RIGHT}</a>` : ""}
          </div>
        </div>

        <aside class="pub-folio-panel" aria-label="Publication overview">
          <div class="pub-folio-header">
            <span>JOURNAL FOLIO</span>
            <span>${hasPublished ? `${articles.length} PUBLISHED` : "LAUNCH EDITION"}</span>
          </div>
          <h2>${leadArticle ? escapeHtml(leadArticle.title) : "Exploring the practical foundations behind modern data, analytics and security."}</h2>
          <div class="pub-folio-grid">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);font-size:10px;">PUBLISHING PLATFORM</span>
              <p style="margin:6px 0 0;font-size:13px;color:var(--ink-secondary);">Hosted on Substack with automatic RSS sync to Sushil Consulting.</p>
            </div>
            <div class="pub-folio-divider" aria-hidden="true"></div>
            <div>
              <span class="mono-index" style="color:var(--accent-violet);font-size:10px;">CORE SUBJECTS</span>
              <p style="margin:6px 0 0;font-size:13px;color:var(--ink-secondary);">Data engineering, BI &amp; KPIs, cybersecurity and digital systems.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <!-- B. FEATURED ARTICLE -->
    <section class="pub-feature-section" id="featured">
      <div class="container">
        <div style="margin-bottom:22px;">
          <span class="eyebrow">${hasPublished ? "Featured Article" : "Launch Notice"}</span>
        </div>
        ${featuredBlock}
      </div>
    </section>

    <!-- D. EDITORIAL CATEGORIES -->
    <section class="pub-categories-section" id="categories">
      <div class="container">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:16px;margin-bottom:24px;">
          <div>
            <span class="eyebrow">Editorial Categories</span>
            <h2 class="display-md" style="margin-top:10px;">Four lenses on modern technology.</h2>
          </div>
          <span style="font-size:13px;color:var(--muted-grey);">Not every editorial subject represents a currently offered consulting service.</span>
        </div>

        <div class="pub-cat-columns" role="group" aria-label="Filter by editorial category">
          ${PUBLICATION.categories
            .map(
              (cat) => `
          <button type="button" class="pub-cat-col" id="cat-${cat.key}" data-brief-cat-card="${cat.key}" aria-pressed="false">
            <span class="mono-index" style="color:var(--accent-violet);">SUBJECT</span>
            <h3>${escapeHtml(cat.label)}</h3>
            <ul>
              ${cat.topics.slice(0, 5).map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </button>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- C. LATEST ARTICLES -->
    <section class="pub-latest-section" id="latest">
      <div class="container">
        <div class="brief-filter-row" style="margin-top:0;margin-bottom:24px;">
          <div>
            <span class="eyebrow">${hasPublished ? "Latest Articles" : "Editorial Suggestions"}</span>
            <h2 class="display-md" style="margin-top:8px;">${hasPublished ? "Recent issues from Substack" : "Topics we intend to explore"}</h2>
          </div>

          <div class="brief-filter-pills" role="group" aria-label="Article category filters">
            <button type="button" class="brief-filter-btn" data-brief-filter="all" aria-pressed="true">All (${hasPublished ? articles.length : PUBLICATION.plannedTopics.length})</button>
            ${PUBLICATION.categories
              .map(
                (cat) => `
            <button type="button" class="brief-filter-btn" data-brief-filter="${cat.key}" aria-pressed="false">${escapeHtml(cat.label)}</button>`
              )
              .join("")}
          </div>
        </div>

        <p class="mono-index" style="color:var(--muted-grey);margin-bottom:18px;" data-brief-count>
          ${hasPublished ? `Showing ${articles.length} published ${articles.length === 1 ? "article" : "articles"}` : `0 published articles yet · Showing ${PUBLICATION.plannedTopics.length} editorial suggestions`}
        </p>

        <div class="journal-ruled-list">
          ${latestRows}
        </div>

        <div class="brief-empty-state" data-brief-empty hidden>
          <p style="margin:0;font-weight:600;color:var(--deep-charcoal);">No articles match this category yet.</p>
          <p style="margin:6px 0 16px;font-size:14px;color:var(--ink-secondary);">View all published issues on Substack or reset the category filter below.</p>
          <button type="button" class="btn btn-secondary" data-brief-reset>Show all</button>
        </div>
      </div>
    </section>

    <!-- E. NEWSLETTER SUBSCRIPTION -->
    <section class="pub-subscribe-section" id="subscribe">
      <div class="container pub-subscribe-layout">
        <div>
          <span class="eyebrow">Newsletter · Substack</span>
          <h2 class="display-lg" style="margin-top:10px;">${escapeHtml(PUBLICATION.subscriptionTitle)}</h2>
          <p class="lead" style="margin-top:12px;max-width:540px;">${escapeHtml(PUBLICATION.subscriptionCopy)}</p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px;">
          ${
            subscribeUrl
              ? `<a class="btn btn-primary" href="${escapeHtml(subscribeUrl)}" target="_blank" rel="noopener noreferrer" data-magnetic>Subscribe on Substack ${ARROW_UP_RIGHT}</a>
                 <span style="font-size:13px;color:var(--ink-secondary);">Managed directly via Substack · No separate subscriber database.</span>`
              : `<span class="tag tag--lavender">Substack subscription link not configured</span>`
          }
        </div>
      </div>
    </section>
  </main>

  <!-- F. EDITORIAL FOOTER -->
  <footer class="pub-footer">
    <div class="container">
      <div class="pub-footer-grid">
        <div>
          <strong style="font-size:16px;color:var(--warm-ivory);">The Data Brief by Sushil Consulting</strong>
          <p style="margin:12px 0 0;font-size:14px;line-height:1.65;max-width:340px;">${escapeHtml(PUBLICATION.supportingText)}</p>
        </div>

        <div>
          <h3>Categories</h3>
          <ul>
            ${PUBLICATION.categories.map((c) => `<li><a href="#cat-${c.key}">${escapeHtml(c.label)}</a></li>`).join("")}
          </ul>
        </div>

        <div>
          <h3>Publication &amp; Consultancy</h3>
          <ul>
            ${subscribeUrl ? `<li><a href="${escapeHtml(subscribeUrl)}" target="_blank" rel="noopener noreferrer">Subscribe on Substack ↗</a></li>` : ""}
            ${pubUrl ? `<li><a href="${escapeHtml(pubUrl)}" target="_blank" rel="noopener noreferrer">Original Substack Publication ↗</a></li>` : ""}
            <li><a href="../index.html">Main Sushil Consulting Website</a></li>
            <li><a href="../index.html#contact">Discuss a Data Project</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; <span id="current-year">2026</span> ${SITE.brand}.</span>
        <span>The Data Brief · Published on Substack</span>
      </div>
    </div>
  </footer>

  <script src="../assets/js/main.js?v=${versions.jsVersion || "1"}" defer></script>
</body>
</html>
`;
}
