import { SITE } from "../data/site.mjs";

export const ARROW_UP_RIGHT = `<svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderSinglePage({
  title,
  description,
  bodyContent,
  siteUrl = SITE.baseUrl,
  canonicalPath = "/",
  basePrefix = ".",
  activeNav = "top",
  extraScripts = [],
  cssVersion = "1",
  jsVersion = "1",
  headExtra = ""
}) {
  const normalizedBase = siteUrl.replace(/\/+$/, "");
  const cleanCanonical = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
  const isHome = cleanCanonical === "/";
  const isNgo = cleanCanonical === "/ngo-impact/";
  const homePrefix = isHome ? "" : `${basePrefix}/index.html`;
  const ngoHref = isNgo ? "#top" : `${basePrefix}/ngo-impact/index.html`;
  const navClass = (key) => `nav-anchor-link${activeNav === key ? " is-current" : ""}`;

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
  <meta property="og:url" content="${normalizedBase}${cleanCanonical}">
  <meta property="og:site_name" content="${SITE.brand}">
  <link rel="canonical" href="${normalizedBase}${cleanCanonical}">
  <link rel="icon" href="${basePrefix}/assets/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${basePrefix}/assets/css/main.css?v=${cssVersion}">
  ${headExtra}
</head>
<body id="top">
  <a class="skip-link" href="#main-content">Skip to main content</a>

  <header class="site-header" id="site-header">
    <div class="container nav-bar">
      <a class="brand" href="${isHome ? "#top" : `${basePrefix}/index.html`}" aria-label="${SITE.brand} — Home">
        <span class="brand-mark" aria-hidden="true">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
            <path d="M6 7.5C6 5.57 7.57 4 9.5 4H14.5C16.43 4 18 5.57 18 7.5C18 9.43 16.43 11 14.5 11H9.5C7.57 11 6 12.57 6 14.5V16.5C6 18.43 7.57 20 9.5 20H14.5C16.43 20 18 18.43 18 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <circle cx="18" cy="7.5" r="2" fill="#5a46a8"/>
            <circle cx="6" cy="16.5" r="2" fill="#216e54"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">Sushil Consulting</span>
          <span class="brand-sub">Data · Analytics · Applied AI</span>
        </span>
      </a>

      <nav class="nav-anchors" aria-label="Primary navigation">
        <a class="${navClass("top")}" href="${isHome ? "#top" : `${basePrefix}/index.html`}"${isHome ? ' data-nav-section="top"' : ""}>Home</a>
        <a class="${navClass("explore-data")}" href="${homePrefix}#explore-data"${isHome ? ' data-nav-section="explore-data"' : ""}>Explore the Data</a>
        <a class="${navClass("services")}" href="${homePrefix}#services"${isHome ? ' data-nav-section="services"' : ""}>Services</a>
        <a class="${navClass("our-approach")}" href="${homePrefix}#our-approach"${isHome ? ' data-nav-section="our-approach"' : ""}>Our Approach</a>
        <a class="${navClass("about-us")}" href="${homePrefix}#about-us"${isHome ? ' data-nav-section="about-us"' : ""}>About Us</a>
        <a class="${navClass("ngo-impact")}" href="${ngoHref}">Our Impact</a>
        <a class="${navClass("contact")}" href="${homePrefix}#contact"${isHome ? ' data-nav-section="contact"' : ""}>Contact</a>
      </nav>

      <div class="nav-actions">
        <span class="nav-step-badge" data-active-label aria-live="polite">${isHome ? "Overview" : "NGO Impact"}</span>
        <a class="btn btn-primary nav-cta-pill" href="${isNgo ? "#ngo-apply" : `${homePrefix}#contact`}">${isNgo ? "Apply Now" : "Discuss a project"} ${ARROW_UP_RIGHT}</a>
        <button
          type="button"
          class="menu-toggle"
          id="menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-nav-sheet"
          aria-label="Toggle navigation menu"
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

  <div class="mobile-nav-sheet" id="mobile-nav-sheet" aria-label="Mobile navigation" hidden>
    <div class="mobile-anchor-list">
      <a href="${isHome ? "#top" : `${basePrefix}/index.html`}"${isHome ? ' data-nav-section="top"' : ""}>Home</a>
      <a href="${homePrefix}#explore-data"${isHome ? ' data-nav-section="explore-data"' : ""}>Explore the Data</a>
      <a href="${homePrefix}#services"${isHome ? ' data-nav-section="services"' : ""}>Capabilities</a>
      <a href="${homePrefix}#our-approach"${isHome ? ' data-nav-section="our-approach"' : ""}>How We Work</a>
      <a href="${homePrefix}#about-us"${isHome ? ' data-nav-section="about-us"' : ""}>About Us</a>
      <a href="${ngoHref}">Our Impact (NGOs)</a>
      <a href="${homePrefix}#faq">FAQ</a>
      <a href="${isNgo ? "#ngo-apply" : `${homePrefix}#contact`}" class="mobile-cta-link">${isNgo ? "Apply for NGO Programme" : "Discuss a project"}</a>
    </div>
  </div>

  <main id="main-content">
    ${bodyContent}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a class="brand footer-brand" href="${isHome ? "#top" : `${basePrefix}/index.html`}">
            <span class="brand-mark" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
                <path d="M6 7.5C6 5.57 7.57 4 9.5 4H14.5C16.43 4 18 5.57 18 7.5C18 9.43 16.43 11 14.5 11H9.5C7.57 11 6 12.57 6 14.5V16.5C6 18.43 7.57 20 9.5 20H14.5C16.43 20 18 18.43 18 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <circle cx="18" cy="7.5" r="2" fill="#dcd3fa"/>
                <circle cx="6" cy="16.5" r="2" fill="#d8efe5"/>
              </svg>
            </span>
            <span class="brand-text">
              <span class="brand-name">Sushil Consulting</span>
              <span class="brand-sub">Data · Analytics · Applied AI</span>
            </span>
          </a>
          <p class="footer-desc">Helping businesses unify fragmented operational data, strengthen pipelines and turn information into dependable analytics and practical intelligence.</p>
        </div>

        <div class="footer-col">
          <h3>Navigation</h3>
          <ul>
            <li><a href="${isHome ? "#top" : `${basePrefix}/index.html`}">Home</a></li>
            <li><a href="${homePrefix}#explore-data">Explore the Data</a></li>
            <li><a href="${homePrefix}#our-approach">Our Approach</a></li>
            <li><a href="${homePrefix}#about-us">About Us</a></li>
            <li><a href="${basePrefix}/ngo-impact/index.html">Our Impact (NGO Programme)</a></li>
            <li><a href="${homePrefix}#faq">FAQ</a></li>
            <li><a href="${homePrefix}#contact">Discuss a Project</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Capabilities</h3>
          <ul>
            <li><a href="${homePrefix}#services" data-footer-cap="0">Data Engineering</a></li>
            <li><a href="${homePrefix}#services" data-footer-cap="1">Business Intelligence &amp; Analytics</a></li>
            <li><a href="${homePrefix}#services" data-footer-cap="2">AI &amp; Machine Learning</a></li>
            <li><a href="${homePrefix}#services" data-footer-cap="3">Data Strategy &amp; Consulting</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>Contact</h3>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><span>Founder: ${SITE.founder}</span></li>
            <li><span>Remote delivery · ${SITE.markets}</span></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; <span id="current-year">2026</span> ${SITE.brand}.</span>
        <span>Data Engineering, Analytics &amp; Applied AI Consultancy</span>
      </div>
    </div>
  </footer>

  <script src="${basePrefix}/assets/js/main.js?v=${jsVersion}" defer></script>
  ${extraScripts.map((src) => `<script src="${src}" defer></script>`).join("\n  ")}
</body>
</html>
`;
}
