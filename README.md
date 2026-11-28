# Sushil Consulting

Continuous, single-page static website for **Sushil Consulting** — a boutique data engineering and analytics consultancy founded by Tarun Tiwari.

## Architecture

The entire primary client journey lives on a single continuous scrolling page (`index.html`), deployed directly as static HTML, CSS and JavaScript from the repository root with zero external runtime dependencies or backend services.

- **Source modules** (`src/`):
  - `src/data/site.mjs` — Technology ecosystem and brand metadata
  - `src/styles/` — Pastel design tokens, base editorial typography, sticky orientation header and 8-section layouts
  - `src/scripts/main.js` — Scroll progress indicator, active section tracking, interactive ecosystem, problem storytelling, service explorer, illustrative product demo, 4-stage journey and frontend-only email composer
  - `src/templates/layout.mjs` — Shared sticky single-page orientation chrome and minimal footer
  - `src/pages/home.mjs` — 8-section continuous narrative page (`index.html`) and `404.html`
- **Build & Serve scripts** (`scripts/`):
  - `npm run build` — Compiles modular CSS/JS into `assets/`, renders `index.html` and `404.html`, generates `sitemap.xml` and `robots.txt`, and verifies anchor links, metadata and frontend-only constraints.
  - `npm run serve` — Starts a local static HTTP server at `http://127.0.0.1:4173`.
  - `npm run dev` — Builds and starts the local preview server.

## Contact Form Behaviour

The conversation section uses client-side validation only and formats an email draft (`mailto:sushil.mediation@gmail.com` plus clipboard copy). No backend, database, external API or browser storage is used.
