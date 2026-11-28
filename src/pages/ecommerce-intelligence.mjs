import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

export function buildEcommercePage(siteUrl = SITE.baseUrl, versions = {}) {
  const dashScript = `../../assets/js/ecommerce-dashboard.js?v=${versions.dashJsVersion || "1"}`;

  const bodyContent = `
  <section class="dash-page-header" id="dashboard-top">
    <div class="container">
      <div class="dash-crumb-row">
        <a class="btn-inline" href="../index.html">← Back to Data Experience</a>
        <div class="dash-freshness-pills">
          <span class="tag tag--mint" data-meta-licence>CC BY 4.0 Verified Source</span>
          <span class="tag tag--lavender" data-meta-coverage>Jan 2015 – Jan 2018 (Historical)</span>
          <span class="tag" data-meta-processed>Processed: Loading…</span>
        </div>
      </div>

      <div class="dash-title-split">
        <div>
          <span class="eyebrow">Demonstration 01 · Real Dataset Exploration</span>
          <h1 class="display-lg" style="margin-top:10px;">E-commerce &amp; Supply Chain <span class="serif-accent">Intelligence.</span></h1>
          <p class="lead" style="margin-top:10px;max-width:740px;">Interactive exploration of 180,519 historical retail supply-chain order items across 65,752 unique orders. All filters recalculate KPIs and visualisations synchronously from pre-aggregated order and category cubes.</p>
        </div>
        <div class="dash-header-cta">
          <a class="btn btn-primary" href="../../index.html#contact" data-magnetic>Need BI like this? Discuss a project ${ARROW_UP_RIGHT}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- FILTER PANEL + LIVE STATUS -->
  <section class="dash-workspace-wrap" data-ecom-dashboard data-json-url="../../assets/data/ecommerce-intelligence.json">
    <div class="container">
      <!-- FilterPanel -->
      <div class="dash-filter-bar" role="region" aria-label="Dashboard filters">
        <div class="dash-filter-controls">
          <div class="dash-filter-field">
            <label for="f-start-month">From month</label>
            <select id="f-start-month" data-f-start disabled></select>
          </div>
          <div class="dash-filter-field">
            <label for="f-end-month">To month</label>
            <select id="f-end-month" data-f-end disabled></select>
          </div>
          <div class="dash-filter-field">
            <label for="f-market">Global Market</label>
            <select id="f-market" data-f-market disabled>
              <option value="all">All Markets (5)</option>
            </select>
          </div>
          <div class="dash-filter-field">
            <label for="f-category">Product Category</label>
            <select id="f-category" data-f-category disabled>
              <option value="all">All Categories (50)</option>
            </select>
          </div>
          <div class="dash-filter-field">
            <label for="f-mode">Shipping Mode</label>
            <select id="f-mode" data-f-mode disabled>
              <option value="all">All Shipping Modes (4)</option>
            </select>
          </div>
          <button type="button" class="btn btn-secondary dash-reset-btn" data-f-reset disabled>Reset filters</button>
        </div>
        <div class="dash-active-summary" data-f-summary aria-live="polite">
          Loading validated analytical cubes…
        </div>
      </div>

      <!-- LoadingState -->
      <div class="dash-state-box" data-state-loading>
        <div class="dash-spinner" aria-hidden="true"></div>
        <strong>Loading E-commerce Intelligence Dataset…</strong>
        <p>Fetching precomputed order and category cubes (324 KB).</p>
      </div>

      <!-- ErrorState -->
      <div class="dash-state-box dash-state-box--error" data-state-error hidden role="alert">
        <strong>Unable to load analytical dataset</strong>
        <p data-error-msg>The dashboard data file could not be retrieved.</p>
        <button type="button" class="btn btn-primary" data-retry-btn>Retry loading</button>
      </div>

      <!-- EmptyState -->
      <div class="dash-state-box" data-state-empty hidden>
        <strong>No orders match the selected filter combination</strong>
        <p>Try widening the month range or resetting one of the market, category or shipping filters.</p>
        <button type="button" class="btn btn-primary" data-empty-reset>Reset all filters</button>
      </div>

      <!-- Main Dashboard Content (Visible when loaded & non-empty) -->
      <div data-dash-ready hidden>
        <!-- A. EXECUTIVE OVERVIEW (5 MetricCards) -->
        <section class="dash-section-block" aria-labelledby="sec-exec-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">A · EXECUTIVE OVERVIEW</span>
              <h2 id="sec-exec-title" class="display-md">Filtered Population Summary</h2>
            </div>
            <span class="dash-unit-note" data-grain-note>Order-grain deduplicated (multi-category orders counted once) · Currency: USD</span>
          </div>

          <div class="dash-kpi-strip" data-kpi-cards></div>
        </section>

        <!-- B. SALES PERFORMANCE -->
        <section class="dash-section-block" aria-labelledby="sec-sales-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">B · SALES PERFORMANCE</span>
              <h2 id="sec-sales-title" class="display-md">Monthly Trajectory &amp; Category Contribution</h2>
            </div>
            <div class="dash-metric-switch" role="group" aria-label="Select time series metric">
              <button type="button" class="studio-tab-btn" aria-selected="true" data-ts-metric="net">Realised Sales ($)</button>
              <button type="button" class="studio-tab-btn" aria-selected="false" data-ts-metric="orders">Order Volume</button>
              <button type="button" class="studio-tab-btn" aria-selected="false" data-ts-metric="aov">Avg Order Value ($)</button>
            </div>
          </div>

          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3 data-ts-title>Monthly Realised Sales (USD)</h3>
                  <p data-ts-sub>Excludes CANCELED &amp; SUSPECTED_FRAUD orders · Hover or focus points</p>
                </div>
                <div class="studio-tooltip" data-ts-tooltip aria-live="polite">—</div>
              </div>
              <div class="dash-svg-host" data-chart-trend></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Top Categories by Realised Sales</h3>
                  <p>Click any bar to cross-filter the entire dashboard</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-categories></div>
            </article>
          </div>
        </section>

        <!-- C. GEOGRAPHIC & MARKET ANALYSIS -->
        <section class="dash-section-block" aria-labelledby="sec-geo-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">C · GEOGRAPHIC &amp; MARKET ANALYSIS</span>
              <h2 id="sec-geo-title" class="display-md">Global Markets &amp; Destination Countries</h2>
            </div>
            <span class="dash-unit-note">Store coordinates excluded from buyer mapping (Market &amp; Order Country used directly)</span>
          </div>

          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Sales &amp; Order Volume by Market</h3>
                  <p>Click a market bar to focus all charts on that region</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-markets></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Top Destination Countries (Overall / Filtered Market)</h3>
                  <p>Source dataset baseline by Order Country with late-delivery rate</p>
                </div>
              </div>
              <div class="dash-country-list" data-country-bars></div>
            </article>
          </div>
        </section>

        <!-- D. DELIVERY & OPERATIONAL ANALYTICS -->
        <section class="dash-section-block" aria-labelledby="sec-ops-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">D · DELIVERY &amp; OPERATIONAL ANALYTICS</span>
              <h2 id="sec-ops-title" class="display-md">Scheduled vs Actual Transit &amp; Delivery Delay</h2>
            </div>
            <span class="dash-unit-note">Correlation reflects operational mix and does not prove causation</span>
          </div>

          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Actual vs Scheduled Days by Shipping Mode</h3>
                  <p>Comparing promised SLA against observed transit (non-cancelled orders)</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-modes></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Delivery Timing Distribution (Actual − Scheduled)</h3>
                  <p>Spread across early, on-schedule and late dispatches plus cancelled orders</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-delays></div>
            </article>
          </div>
        </section>

        <!-- E. PRODUCT & CATEGORY EXPLORER -->
        <section class="dash-section-block" aria-labelledby="sec-prod-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">E · PRODUCT CATEGORY EXPLORER</span>
              <h2 id="sec-prod-title" class="display-md">Search &amp; Compare Category Economics</h2>
            </div>
            <div class="dash-search-wrap">
              <label class="sr-only" for="cat-search-input">Search product categories</label>
              <input id="cat-search-input" type="search" class="dash-search-input" placeholder="Search 50 categories…" data-cat-search>
            </div>
          </div>

          <div class="dash-card">
            <div class="dash-table-wrap">
              <table class="dash-table">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Orders Containing Category</th>
                    <th scope="col">Line Items</th>
                    <th scope="col">Realised Sales ($)</th>
                    <th scope="col">Recorded Profit ($)</th>
                    <th scope="col">Late Rate</th>
                    <th scope="col">Filter</th>
                  </tr>
                </thead>
                <tbody data-cat-table-body></tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- Contextual Consulting CTA -->
        <div class="dash-contextual-cta">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">FROM DEMONSTRATION TO YOUR BUSINESS</span>
            <h3>Need a reporting or pipeline workflow built on your operational systems?</h3>
            <p>We help teams build automated ingestion, reconcile warehouse grain and design executive dashboards without spreadsheet stitching.</p>
          </div>
          <a class="btn btn-primary" href="../../index.html#contact" data-magnetic>Discuss a project ${ARROW_UP_RIGHT}</a>
        </div>

        <!-- F. WHAT THE DATA TELLS US (EVIDENCE-BASED INSIGHTS) -->
        <section class="dash-section-block" aria-labelledby="sec-insights-title">
          <div class="dash-block-head">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">F · WHAT THE DATA TELLS US</span>
              <h2 id="sec-insights-title" class="display-md">Evidence-Based Findings (Full Validated Dataset)</h2>
            </div>
            <span class="tag tag--mint">Computed Directly in Python · Verified Counts</span>
          </div>

          <div class="dash-insights-grid" data-insight-cards></div>
        </section>

        <!-- GOVERNANCE, METHODOLOGY & ATTRIBUTION -->
        <section class="dash-section-block dash-gov-grid" aria-labelledby="sec-gov-title">
          <article class="dash-card">
            <span class="mono-index" style="color:var(--accent-violet);">METHODOLOGY &amp; METRIC DEFINITIONS</span>
            <h2 id="sec-gov-title" class="display-md" style="margin-top:6px;">How Every KPI Is Calculated</h2>
            <dl class="dash-def-list" data-kpi-defs></dl>
          </article>

          <article class="dash-card">
            <span class="mono-index" style="color:var(--accent-violet);">DATASET GOVERNANCE &amp; LICENCE</span>
            <h3 class="display-md" style="margin-top:6px;">Attribution, Provenance &amp; Limitations</h3>
            <p style="margin:12px 0 0;font-size:14px;color:var(--deep-charcoal);line-height:1.6;" data-attr-text></p>
            <p style="margin:10px 0 0;font-size:13px;color:var(--ink-secondary);">
              <strong>Licence substitution note:</strong> Kaggle's Olist dataset carries a NonCommercial (` + "`CC BY-NC-SA 4.0`" + `) restriction and was intentionally excluded from public commercial display. DataCo Smart Supply Chain (` + "`DOI: 10.17632/8gx2fvg2k6.5`" + `) is verified under <a class="btn-inline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
            </p>
            <ul class="dash-limit-list" data-limitations-list></ul>
          </article>
        </section>
      </div>
    </div>
  </section>
  `;

  return renderSinglePage({
    title: "E-commerce & Supply Chain Intelligence | The Data Experience — Sushil Consulting",
    description:
      "Interactive exploration of the CC BY 4.0 DataCo e-commerce supply chain dataset: sales trends, category contribution, market mix and delivery SLA analytics.",
    bodyContent,
    siteUrl,
    canonicalPath: "/data-experience/ecommerce-intelligence/",
    basePrefix: "../..",
    activeNav: "data-experience",
    extraScripts: [dashScript],
    cssVersion: versions.cssVersion || "1",
    jsVersion: versions.jsVersion || "1"
  });
}
