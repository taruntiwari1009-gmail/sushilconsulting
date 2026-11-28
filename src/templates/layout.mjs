import { SITE } from "../data/site.mjs";

export const ARROW_UP_RIGHT = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderSinglePage({
  title,
  description,
  bodyContent,
  siteUrl = SITE.baseUrl,
  cssVersion = "1",
  jsVersion = "1",
  headExtra = ""
}) {
  const normalizedBase = siteUrl.replace(/\/+$/, "");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f6">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${normalizedBase}/">
  <meta property="og:site_name" content="${SITE.brand}">
  <link rel="canonical" href="${normalizedBase}/">
  <link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./assets/css/main.css?v=${cssVersion}">
  ${headExtra}
</head>
<body id="top">
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" id="site-header">
    <div class="container nav-bar">
      <a class="brand" href="#top" aria-label="${SITE.brand} — Return to top">
        <span class="brand-mark" aria-hidden="true">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
            <path d="M6 7.5C6 5.57 7.57 4 9.5 4H14.5C16.43 4 18 5.57 18 7.5C18 9.43 16.43 11 14.5 11H9.5C7.57 11 6 12.57 6 14.5V16.5C6 18.43 7.57 20 9.5 20H14.5C16.43 20 18 18.43 18 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <circle cx="18" cy="7.5" r="2" fill="#5a46a8"/>
            <circle cx="6" cy="16.5" r="2" fill="#216e54"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">Sushil Consulting</span>
          <span class="brand-sub">Data · Analytics · Governance</span>
        </span>
      </a>

      <nav class="nav-anchors" aria-label="Page sections">
        <a class="nav-anchor-link is-current" href="#top" data-nav-section="top">Home</a>
        <a class="nav-anchor-link" href="#what-we-do" data-nav-section="what-we-do">Services</a>
        <a class="nav-anchor-link" href="#how-we-work" data-nav-section="how-we-work">Process</a>
        <a class="nav-anchor-link" href="#experience" data-nav-section="experience">Experience</a>
        <a class="nav-anchor-link" href="#insights" data-nav-section="insights">The Data Brief</a>
        <a class="nav-anchor-link" href="#faq" data-nav-section="faq">FAQ</a>
        <a class="nav-anchor-link" href="#contact" data-nav-section="contact">Contact</a>
      </nav>

      <div style="display:flex;align-items:center;gap:10px;">
        <span class="nav-step-badge" data-active-label>Overview</span>
        <button
          type="button"
          class="menu-toggle"
          id="menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-nav-sheet"
          aria-label="Open section navigation"
        >
          <svg data-icon-open width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
          <svg data-icon-close style="display:none" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="scroll-progress-track" aria-hidden="true">
      <div class="scroll-progress-bar" data-scroll-progress></div>
    </div>
  </header>

  <div class="mobile-nav-sheet" id="mobile-nav-sheet" aria-label="Section links">
    <div class="mobile-anchor-list">
      <a href="#top" data-nav-section="top">Home</a>
      <a href="#problems" data-nav-section="what-we-do">Problems</a>
      <a href="#what-we-do" data-nav-section="what-we-do">Services</a>
      <a href="#use-cases" data-nav-section="what-we-do">Use Cases</a>
      <a href="#how-we-work" data-nav-section="how-we-work">Process</a>
      <a href="#experience" data-nav-section="experience">Experience</a>
      <a href="#insights" data-nav-section="insights">The Data Brief</a>
      <a href="#faq" data-nav-section="faq">FAQ</a>
      <a href="#contact" data-nav-section="contact">Contact</a>
    </div>
  </div>

  <main id="main-content">
    ${bodyContent}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-row">
        <a class="brand footer-brand" href="#top">
          <span class="brand-mark" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path d="M6 7.5C6 5.57 7.57 4 9.5 4H14.5C16.43 4 18 5.57 18 7.5C18 9.43 16.43 11 14.5 11H9.5C7.57 11 6 12.57 6 14.5V16.5C6 18.43 7.57 20 9.5 20H14.5C16.43 20 18 18.43 18 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <circle cx="18" cy="7.5" r="2" fill="#dcd3fa"/>
              <circle cx="6" cy="16.5" r="2" fill="#d8efe5"/>
            </svg>
          </span>
          <span class="brand-text">
            <span class="brand-name">Sushil Consulting</span>
            <span class="brand-sub">We make complex data work.</span>
          </span>
        </a>

        <nav class="footer-nav" aria-label="Footer navigation">
          <a href="#top">Home</a>
          <a href="#what-we-do">Services</a>
          <a href="#use-cases">Use Cases</a>
          <a href="#how-we-work">Process</a>
          <a href="#experience">Experience</a>
          <a href="#insights">The Data Brief</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
          <a href="mailto:${SITE.email}">${SITE.email}</a>
        </nav>
      </div>

      <div class="footer-bottom">
        <span>&copy; <span id="current-year">2026</span> ${SITE.brand}.</span>
        <span>Data Engineering &amp; Analytics Consultancy · Serving ${SITE.markets}</span>
      </div>
    </div>
  </footer>

  <script src="./assets/js/main.js?v=${jsVersion}" defer></script>
</body>
</html>
`;
}
