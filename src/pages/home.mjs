import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

export function buildHomePage(siteUrl = SITE.baseUrl, versions = {}) {
  const firstProblem = SITE.problems[0];
  const firstCap = SITE.capabilities[0];
  const firstStep = SITE.processSteps[0];
  const normalizedBase = siteUrl.replace(/\/+$/, "");
  const dashScript = `./assets/js/ecommerce-dashboard.js?v=${versions.dashJsVersion || "1"}`;

  const bodyContent = `
  <!-- 01. HERO — WHO WE ARE & PROBLEMS WE SOLVE -->
  <section class="hero-opening" data-section-id="top" data-section-label="Overview">
    <div class="container hero-layout">
      <div class="hero-copy">
        <span class="eyebrow">Sushil Consulting · Data, Analytics &amp; Applied AI</span>
        <h1 class="display-xl">Turn fragmented data into <span class="serif-accent">dependable decisions.</span></h1>
        <p class="lead">We help growing businesses and data teams unify disconnected systems, fix unreliable pipelines and turn raw data into clear BI and practical AI.</p>

        <ul class="hero-capabilities" aria-label="Core areas of support">
          <li>Data Engineering &amp; Cloud Warehouses</li>
          <li>Power BI &amp; Tableau Decision Reporting</li>
          <li>Applied Machine Learning &amp; Automation</li>
        </ul>

        <div class="btn-group">
          <a class="btn btn-primary" href="#contact" data-magnetic>Discuss a project ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="#explore-data">Explore the data</a>
        </div>
      </div>

      <div class="hero-eco-shell" data-hero-shell>
        <div class="eco-stage-bar">
          <div class="eco-status">
            <span class="eco-dot" aria-hidden="true"></span>
            <span>Connected Data Architecture</span>
          </div>
          <span class="mono-index" style="color:var(--muted-grey);">HOVER OR TAP ANY NODE</span>
        </div>

        <div class="eco-graph-wrap">
          <svg class="eco-graph-svg" viewBox="0 0 560 212" fill="none" role="img" aria-label="Interactive architecture diagram showing operational sources flowing through validated pipelines into warehouse storage, BI and applied AI">
            <path class="eco-wire" data-wire="operations-pipeline" d="M126 38 C178 38, 178 106, 218 106"/>
            <path class="eco-wire-flow" data-wire="operations-pipeline" d="M126 38 C178 38, 178 106, 218 106"/>

            <path class="eco-wire" data-wire="crm-pipeline" d="M126 106 L218 106"/>
            <path class="eco-wire-flow" data-wire="crm-pipeline" d="M126 106 L218 106"/>

            <path class="eco-wire" data-wire="apps-pipeline" d="M126 174 C178 174, 178 106, 218 106"/>
            <path class="eco-wire-flow" data-wire="apps-pipeline" d="M126 174 C178 174, 178 106, 218 106"/>

            <path class="eco-wire" data-wire="pipeline-warehouse" d="M352 106 C386 106, 386 64, 418 64"/>
            <path class="eco-wire-flow" data-wire="pipeline-warehouse" d="M352 106 C386 106, 386 64, 418 64"/>

            <path class="eco-wire" data-wire="pipeline-analytics" d="M352 106 C386 106, 386 148, 418 148"/>
            <path class="eco-wire-flow" data-wire="pipeline-analytics" d="M352 106 C386 106, 386 148, 418 148"/>

            <path class="eco-wire" data-wire="warehouse-analytics" d="M484 94 L484 118"/>
            <path class="eco-wire-flow" data-wire="warehouse-analytics" d="M484 94 L484 118"/>

            <g class="eco-svg-node is-active" tabindex="0" role="button" aria-label="Inspect Operations and ERP node" data-eco-node="operations">
              <rect class="node-bg" x="8" y="16" width="118" height="44" rx="10" fill="#ffffff" stroke="rgba(41,41,54,0.18)"/>
              <text x="20" y="34" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">SOURCE 01</text>
              <text x="20" y="49" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Operations &amp; ERP</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect CRM and Finance node" data-eco-node="crm">
              <rect class="node-bg" x="8" y="84" width="118" height="44" rx="10" fill="#ffffff" stroke="rgba(41,41,54,0.18)"/>
              <text x="20" y="102" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">SOURCE 02</text>
              <text x="20" y="117" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">CRM &amp; Finance</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Cloud and Apps node" data-eco-node="apps">
              <rect class="node-bg" x="8" y="152" width="118" height="44" rx="10" fill="#ffffff" stroke="rgba(41,41,54,0.18)"/>
              <text x="20" y="170" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">SOURCE 03</text>
              <text x="20" y="185" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Cloud &amp; Apps</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Pipeline and Quality Core node" data-eco-node="pipeline">
              <rect class="node-bg" x="218" y="54" width="134" height="104" rx="14" fill="#eae4fc" stroke="rgba(90,70,168,0.45)"/>
              <text x="233" y="78" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">TRANSFORM + QA</text>
              <text x="233" y="101" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Pipeline Core</text>
              <rect x="233" y="116" width="104" height="22" rx="7" fill="#d8efe5"/>
              <text x="242" y="130" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">SCHEMA: VERIFIED</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Warehouse and Lakehouse node" data-eco-node="warehouse">
              <rect class="node-bg" x="418" y="34" width="134" height="60" rx="12" fill="#d9eaf7" stroke="rgba(47,101,153,0.35)"/>
              <text x="432" y="56" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">FOUNDATION</text>
              <text x="432" y="75" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Warehouse Core</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect BI and Applied AI node" data-eco-node="analytics">
              <rect class="node-bg" x="418" y="118" width="134" height="60" rx="12" fill="#d8efe5" stroke="rgba(33,110,84,0.35)"/>
              <text x="432" y="140" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">DECISION LAYER</text>
              <text x="432" y="159" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">BI &amp; Applied AI</text>
            </g>
          </svg>

          <div class="eco-quick-pills" aria-label="Quick architecture node selection">
            <button type="button" class="eco-pill-btn" data-eco-pill="operations" aria-pressed="true">Operations</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="crm" aria-pressed="false">CRM &amp; Finance</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="apps" aria-pressed="false">Cloud &amp; Apps</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="pipeline" aria-pressed="false">Pipeline Core</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="warehouse" aria-pressed="false">Warehouse Core</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="analytics" aria-pressed="false">BI &amp; Applied AI</button>
          </div>
        </div>

        <div class="eco-inspector" aria-live="polite">
          <div>
            <small data-hero-label>SOURCE 01 · OPERATIONS &amp; ERP</small>
            <strong data-hero-title>Connect operational records cleanly</strong>
            <p data-hero-desc>Automated extraction from ERP and scheduling systems with tracked lineage.</p>
          </div>
          <div class="eco-bars" aria-hidden="true">
            <div class="eco-bar-row"><span>SYNC</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-1 style="width:90%;background:#5a46a8;"></div></div></div>
            <div class="eco-bar-row"><span>QUALITY</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-2 style="width:94%;background:#2f6599;"></div></div></div>
            <div class="eco-bar-row"><span>CLARITY</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-3 style="width:88%;background:#216e54;"></div></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 02. BUSINESS CHALLENGES -->
  <section class="section problem-section" id="problems" data-section-id="problems" data-section-label="Challenges" data-problem-story>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Business Challenges</span>
          <h2 class="display-lg">Spot the bottleneck slowing down decisions.</h2>
          <p class="lead">Select a challenge to compare the fragmented baseline with a connected data foundation.</p>
        </div>
      </div>

      <div class="problem-split">
        <div class="challenge-steps reveal" role="tablist" aria-label="Common client data challenges">
          ${SITE.problems
            .map(
              (prob, i) => `
          <button type="button" class="challenge-btn" role="tab" data-challenge="${prob.key}" aria-pressed="${i === 0}" aria-selected="${i === 0}">
            <span class="challenge-num">${prob.num}</span>
            <div>
              <strong>${prob.title}</strong>
              <span>${prob.short}</span>
            </div>
          </button>`
            )
            .join("")}
        </div>

        <div class="problem-dossier reveal" aria-live="polite">
          <div class="problem-canvas-head">
            <span class="mono-index" style="color:var(--accent-violet);" data-prob-header>${firstProblem.num} · ${firstProblem.title.toUpperCase()}</span>
            <div class="state-toggle" role="group" aria-label="Compare before and after states">
              <button type="button" data-eco-view="fragmented" aria-pressed="true">Before</button>
              <button type="button" data-eco-view="connected" aria-pressed="false">After</button>
            </div>
          </div>

          <div class="problem-svg-box">
            <svg data-svg-fragmented viewBox="0 0 460 144" fill="none" role="img" aria-label="Before state showing fragmented silos and manual spreadsheet stitching">
              <rect x="12" y="14" width="96" height="32" rx="7" fill="#ffffff" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="34" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM A</text>
              <rect x="12" y="56" width="96" height="32" rx="7" fill="#ffffff" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="76" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM B</text>
              <rect x="12" y="98" width="96" height="32" rx="7" fill="#ffffff" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="118" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SHEETS</text>
              <path d="M108 30 L184 50 M108 72 L184 62 M108 114 L184 100" stroke="#8c3f61" stroke-width="1.6" stroke-dasharray="4 4"/>
              <rect x="184" y="24" width="118" height="44" rx="8" fill="#fcf1f6" stroke="#8c3f61" stroke-opacity="0.45"/>
              <text x="198" y="43" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">MANUAL WORK</text>
              <text x="198" y="58" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">CSV Stitching</text>
              <rect x="184" y="76" width="118" height="44" rx="8" fill="#fcf1f6" stroke="#8c3f61" stroke-opacity="0.45"/>
              <text x="198" y="95" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">NO CHECKS</text>
              <text x="198" y="110" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Fragile Logic</text>
              <path d="M302 46 L348 46 M302 98 L348 98" stroke="#8c3f61" stroke-width="1.5" stroke-dasharray="3 3"/>
              <rect x="348" y="20" width="100" height="104" rx="9" fill="#ffffff" stroke="rgba(41,41,54,0.2)"/>
              <text x="362" y="45" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">CONFLICT</text>
              <text x="362" y="67" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Report V1</text>
              <text x="362" y="88" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Report V2?</text>
              <text x="362" y="110" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">DELAYED</text>
            </svg>

            <svg data-svg-connected style="display:none" viewBox="0 0 460 144" fill="none" role="img" aria-label="After state showing connected sources, validated pipelines and consistent reporting">
              <rect x="12" y="14" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.45"/>
              <text x="26" y="34" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM A</text>
              <rect x="12" y="56" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.45"/>
              <text x="26" y="76" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM B</text>
              <rect x="12" y="98" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.45"/>
              <text x="26" y="118" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SHEETS</text>
              <path d="M106 30 C144 30, 144 72, 180 72 M106 72 L180 72 M106 114 C144 114, 144 72, 180 72" stroke="#5a46a8" stroke-width="1.8" class="eco-wire-flow is-lit"/>
              <rect x="180" y="24" width="128" height="96" rx="11" fill="#eae4fc" stroke="#5a46a8" stroke-width="1.4"/>
              <text x="195" y="47" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">UNIFIED CORE</text>
              <text x="195" y="70" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Validated Data</text>
              <text x="195" y="93" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9">QA GATES: PASS</text>
              <text x="195" y="109" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="9">LINEAGE: CLEAR</text>
              <path d="M308 72 H348" stroke="#216e54" stroke-width="1.8" class="eco-wire-flow is-lit"/>
              <rect x="348" y="24" width="100" height="96" rx="11" fill="#d8efe5" stroke="#216e54" stroke-opacity="0.45"/>
              <text x="362" y="47" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">DECISION READY</text>
              <text x="362" y="70" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">BI &amp; AI</text>
              <text x="362" y="93" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="11">Automated</text>
              <text x="362" y="109" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9">ON SCHEDULE</text>
            </svg>
          </div>

          <div class="problem-dimensions-3">
            <div class="problem-dim-card">
              <small>Day-to-Day Symptom</small>
              <p data-prob-looks>${firstProblem.looksLike}</p>
            </div>
            <div class="problem-dim-card">
              <small>Business Impact</small>
              <p data-prob-matters>${firstProblem.whyMatters}</p>
            </div>
            <div class="problem-dim-card problem-dim-card--help">
              <small>How We Solve It</small>
              <p data-prob-help>${firstProblem.howWeHelp}</p>
            </div>
          </div>

          <div class="context-cta-strip">
            <span>See how clean modelling resolves these issues live below.</span>
            <a class="btn-inline" href="#explore-data">Explore real data ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 03. EMBEDDED INTERACTIVE DATA EXPERIENCE (REAL PUBLIC DATASET) -->
  <section class="section embedded-exp-section" id="explore-data" data-section-id="explore-data" data-section-label="Explore Data" data-ecom-dashboard data-json-url="./assets/data/ecommerce-intelligence.json">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="eyebrow">The Data Experience</span>
            <span class="tag tag--lavender">Interactive demonstration · Public historical dataset</span>
          </div>
          <h2 class="display-lg" style="margin-top:12px;">Don't just look at the data. <span class="serif-accent">Explore it.</span></h2>
          <p class="lead">Explore a real-world dataset and see how business intelligence transforms raw information into actionable insights.</p>
        </div>

        <div class="exp-meta-badges">
          <span class="tag tag--mint">CC BY 4.0 · Verified Source</span>
          <span class="tag" data-meta-processed>Processing metadata…</span>
        </div>
      </div>

      <!-- Unified Filter Panel -->
      <div class="dash-filter-bar reveal" role="region" aria-label="Interactive dashboard filters">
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
            <label for="f-category">Product Category</label>
            <select id="f-category" data-f-category disabled>
              <option value="all">All Categories (50)</option>
            </select>
          </div>
          <div class="dash-filter-field">
            <label for="f-market">Global Market</label>
            <select id="f-market" data-f-market disabled>
              <option value="all">All Markets (5)</option>
            </select>
          </div>
          <div class="dash-filter-field">
            <label for="f-mode">Shipping Mode</label>
            <select id="f-mode" data-f-mode disabled>
              <option value="all">All Modes (4)</option>
            </select>
          </div>
          <button type="button" class="btn btn-secondary dash-reset-btn" data-f-reset disabled>Reset filters</button>
        </div>
        <div class="dash-active-bar">
          <span class="dash-active-summary" data-f-summary aria-live="polite">Preparing interactive dataset (scrolls into view cleanly)…</span>
          <span class="dash-unit-note" data-grain-note>Order-grain deduplicated · USD</span>
        </div>
      </div>

      <!-- LoadingState -->
      <div class="dash-state-box" data-state-loading>
        <div class="dash-spinner" aria-hidden="true"></div>
        <strong>Loading E-commerce &amp; Supply Chain Intelligence…</strong>
        <p>Fetching pre-aggregated order and category cubes (` + "`324 KB`" + ` · CC BY 4.0 historical records).</p>
      </div>

      <!-- ErrorState -->
      <div class="dash-state-box dash-state-box--error" data-state-error hidden role="alert">
        <strong>Interactive dataset unavailable right now</strong>
        <p data-error-msg>We could not load the aggregated data file. The rest of the website remains fully available.</p>
        <button type="button" class="btn btn-primary" data-retry-btn>Retry loading dataset</button>
      </div>

      <!-- EmptyState -->
      <div class="dash-state-box" data-state-empty hidden>
        <strong>No orders match this filter combination</strong>
        <p>Adjust your month window or reset a market, category or shipping filter to view records.</p>
        <button type="button" class="btn btn-primary" data-empty-reset>Reset all filters</button>
      </div>

      <!-- Ready Workspace (Immediately visible upon scroll/load without needing tab clicks) -->
      <div data-dash-ready hidden>
        <!-- A. Executive KPI Strip (Horizontally scrollable with snap on mobile) -->
        <div class="dash-kpi-rail-wrap">
          <div class="dash-kpi-strip" data-kpi-cards role="region" aria-label="Executive metrics for selected slice"></div>
          <span class="dash-scroll-hint mono-index" aria-hidden="true">SWIPE METRICS →</span>
        </div>

        <!-- Internal Segmented Navigation (Zero page navigation) -->
        <div class="dash-view-nav" role="tablist" aria-label="Explore dashboard dimensions">
          <button type="button" class="dash-view-tab" role="tab" aria-selected="true" data-dash-tab="overview">Overview &amp; Insights</button>
          <button type="button" class="dash-view-tab" role="tab" aria-selected="false" data-dash-tab="sales">Sales &amp; Categories</button>
          <button type="button" class="dash-view-tab" role="tab" aria-selected="false" data-dash-tab="customers">Geographic &amp; Markets</button>
          <button type="button" class="dash-view-tab" role="tab" aria-selected="false" data-dash-tab="operations">Delivery &amp; Operations</button>
        </div>

        <!-- VIEW: OVERVIEW (Primary Trend + Top Categories + Live Filtered Insights — visible immediately!) -->
        <div class="dash-tab-panel" data-tab-panel="overview">
          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3 data-ts-title>Monthly Realised Sales (USD)</h3>
                  <p data-ts-sub>Excludes CANCELED &amp; SUSPECTED_FRAUD · Hover or focus points</p>
                </div>
                <div class="dash-metric-switch" role="group" aria-label="Switch trend metric">
                  <button type="button" class="studio-tab-btn" aria-selected="true" data-ts-metric="net">Sales</button>
                  <button type="button" class="studio-tab-btn" aria-selected="false" data-ts-metric="orders">Orders</button>
                  <button type="button" class="studio-tab-btn" aria-selected="false" data-ts-metric="aov">AOV</button>
                </div>
              </div>
              <div style="display:flex;justify-content:flex-end;margin-bottom:8px;">
                <div class="studio-tooltip" data-ts-tooltip aria-live="polite">—</div>
              </div>
              <div class="dash-svg-host" data-chart-trend></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Top Categories by Realised Sales</h3>
                  <p>Click any bar to cross-filter every KPI and insight</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-categories></div>
            </article>
          </div>

          <!-- Dynamic Filtered Insights Panel ("What the data tells us") -->
          <div class="dash-insights-wrap">
            <div class="dash-block-head" style="margin-bottom:14px;">
              <div>
                <span class="mono-index" style="color:var(--accent-violet);">WHAT THE DATA TELLS US</span>
                <h3 class="display-md" style="margin-top:4px;">Observations calculated from your active filter slice</h3>
              </div>
              <span class="tag tag--mint" data-insight-scope>Full Dataset · Live Recalculation</span>
            </div>
            <div class="dash-insights-grid" data-insight-cards></div>
          </div>
        </div>

        <!-- VIEW: SALES & CATEGORY EXPLORER -->
        <div class="dash-tab-panel" data-tab-panel="sales" hidden>
          <div class="dash-card">
            <div class="dash-block-head" style="margin-bottom:14px;">
              <div>
                <h3>All 50 Product Categories (Filtered Slice)</h3>
                <p style="margin:3px 0 0;font-size:13px;color:var(--muted-grey);">Search by category name or click Focus to isolate that line everywhere</p>
              </div>
              <div class="dash-search-wrap">
                <label class="sr-only" for="cat-search-input">Search product categories</label>
                <input id="cat-search-input" type="search" class="dash-search-input" placeholder="Search 50 categories…" data-cat-search>
              </div>
            </div>
            <div class="dash-table-wrap">
              <table class="dash-table">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Orders</th>
                    <th scope="col">Items</th>
                    <th scope="col">Realised Sales ($)</th>
                    <th scope="col">Profit ($)</th>
                    <th scope="col">Late Rate</th>
                    <th scope="col">Filter</th>
                  </tr>
                </thead>
                <tbody data-cat-table-body></tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- VIEW: CUSTOMERS & GEOGRAPHIC MARKETS -->
        <div class="dash-tab-panel" data-tab-panel="customers" hidden>
          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Global Markets Breakdown</h3>
                  <p>Click a market bar to filter all metrics and charts to that region</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-markets></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Top Destination Countries</h3>
                  <p>Order Country volume &amp; late-delivery rate (store coords excluded for honest buyer geography)</p>
                </div>
              </div>
              <div class="dash-country-list" data-country-bars></div>
            </article>
          </div>
        </div>

        <!-- VIEW: DELIVERY & OPERATIONS -->
        <div class="dash-tab-panel" data-tab-panel="operations" hidden>
          <div class="dash-chart-grid-2">
            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Actual vs Scheduled Days by Shipping Mode</h3>
                  <p>Click a shipping mode to cross-filter · Shows SLA promise vs observed transit</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-modes></div>
            </article>

            <article class="dash-card">
              <div class="dash-card-head">
                <div>
                  <h3>Delivery Timing Distribution (Actual − Scheduled)</h3>
                  <p>Correlation reflects operational mix and does not establish causation</p>
                </div>
              </div>
              <div class="dash-svg-host" data-chart-delays></div>
            </article>
          </div>
        </div>

        <!-- Concise Collapsible Governance & Formula Transparency -->
        <details class="dash-gov-details">
          <summary>Metric Definitions, CC BY 4.0 Attribution &amp; Data Limitations</summary>
          <div class="dash-gov-grid" style="margin-top:16px;">
            <div>
              <h4 style="font-size:15px;">Exact KPI Formulas</h4>
              <dl class="dash-def-list" data-kpi-defs></dl>
            </div>
            <div>
              <h4 style="font-size:15px;">Source Attribution &amp; Audit Note</h4>
              <p style="margin:8px 0 0;font-size:13px;color:var(--ink-secondary);line-height:1.55;" data-attr-text></p>
              <p style="margin:8px 0 0;font-size:12px;color:var(--muted-grey);">Licence note: Kaggle's Olist dataset carries a NonCommercial (` + "`CC BY-NC-SA 4.0`" + `) term and was excluded from commercial showcase use in favour of verified ` + "`CC BY 4.0`" + ` DataCo Smart Supply Chain (` + "`DOI: 10.17632/8gx2fvg2k6.5`" + `).</p>
              <ul class="dash-limit-list" data-limitations-list></ul>
            </div>
          </div>
        </details>

        <!-- Contextual Conversion Bar -->
        <div class="dash-contextual-cta">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">NEED SIMILAR VISIBILITY INTO YOUR BUSINESS?</span>
            <h3>Want to automate your reporting or unify operational pipelines?</h3>
            <p>Let's build a tailored analytics solution grounded in your systems, metrics and team workflows.</p>
          </div>
          <a class="btn btn-primary" href="#contact" data-magnetic>Discuss a project ${ARROW_UP_RIGHT}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 04. FROM RAW DATA TO BUSINESS INTELLIGENCE (ENGINEERING STORY BEHIND THE DEMO) -->
  <section class="section surface-lilac hairline-top" id="raw-to-bi" data-section-id="explore-data" data-section-label="Raw Data to BI" data-raw-to-bi>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Behind The Demonstration</span>
          <h2 class="display-lg">From raw data to business intelligence.</h2>
          <p class="lead">Select each engineering step to see how 95 MB of raw transaction rows became the responsive analytics above — and why these stages matter in production.</p>
        </div>
      </div>

      <div class="exp-arch-strip reveal" role="tablist" aria-label="Raw data to business intelligence stages">
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="true" data-exp-stage="0">
          <span class="mono-index">01</span>
          <strong>Raw data</strong>
        </button>
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="false" data-exp-stage="1">
          <span class="mono-index">02</span>
          <strong>Data engineering</strong>
        </button>
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="false" data-exp-stage="2">
          <span class="mono-index">03</span>
          <strong>Data modelling</strong>
        </button>
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="false" data-exp-stage="3">
          <span class="mono-index">04</span>
          <strong>Analytics</strong>
        </button>
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="false" data-exp-stage="4">
          <span class="mono-index">05</span>
          <strong>Business decisions</strong>
        </button>
      </div>

      <div class="exp-arch-detail reveal" aria-live="polite">
        <div class="raw-bi-detail-grid">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);" data-arch-num>01 · RAW DATA &amp; GOVERNANCE</span>
            <h3 class="display-md" style="margin-top:6px;" data-arch-title>Controlled ingestion, licence verification and privacy stripping</h3>
            <p style="margin:10px 0 0;color:var(--ink-secondary);" data-arch-detail>Before processing starts, we audit dataset rights (` + "`CC BY 4.0`" + `), strip sensitive fields (customer names, emails, masked keys, street addresses), and isolate raw files outside production assets.</p>
          </div>
          <div class="raw-bi-connect-card">
            <small>WHY BUSINESSES NEED THIS</small>
            <p data-arch-why>Prevents compliance surprises, keeps personal data out of analytical layers, and guarantees raw files never clog reporting performance.</p>
            <a class="btn-inline" href="#contact" style="margin-top:10px;">Build clean ingestion for your stack ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 05. OUR CAPABILITIES & TECHNICAL STACK -->
  <section class="section services-section" id="services" data-section-id="services" data-section-label="Services" data-service-studio>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Our Capabilities</span>
          <h2 class="display-lg">Four focused areas of <span class="serif-accent">delivery.</span></h2>
          <p class="lead">Select a capability to inspect what we build and the deliverables included.</p>
        </div>
      </div>

      <div class="service-studio reveal">
        <div class="service-selector-rail" role="tablist" aria-label="Sushil Consulting capabilities">
          ${SITE.capabilities
            .map(
              (cap, i) => `
          <button type="button" class="service-select-btn" id="${cap.id}" role="tab" aria-selected="${i === 0}" data-svc-idx="${i}">
            <span class="mono-index">${cap.num}</span>
            <h3>${cap.title}</h3>
            <p>${cap.tagline}</p>
          </button>`
            )
            .join("")}
        </div>

        <div class="service-stage-board" aria-live="polite">
          <div class="service-blueprint-visual" data-svc-visual data-tone="${firstCap.tone}">
            <svg viewBox="0 0 500 124" fill="none" role="img" aria-label="Three-stage capability delivery flow">
              <rect x="8" y="30" width="132" height="64" rx="11" fill="#ffffff" stroke="rgba(41,41,54,0.18)"/>
              <text x="22" y="54" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">STAGE 01</text>
              <text x="22" y="74" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s1>${firstCap.visual.stage1}</text>
              <text x="22" y="88" fill="#777786" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s1-sub>${firstCap.visual.stage1Sub}</text>

              <path class="eco-wire-flow is-lit" d="M140 62 H184"/>

              <rect x="184" y="24" width="138" height="76" rx="13" fill="#eae4fc" stroke="#5a46a8" stroke-width="1.4"/>
              <text x="198" y="48" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">STAGE 02</text>
              <text x="198" y="70" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s2>${firstCap.visual.stage2}</text>
              <text x="198" y="86" fill="#4e4e5e" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s2-sub>${firstCap.visual.stage2Sub}</text>

              <path class="eco-wire-flow is-lit" d="M322 62 H364"/>

              <rect x="364" y="30" width="128" height="64" rx="11" fill="#d8efe5" stroke="rgba(33,110,84,0.4)"/>
              <text x="378" y="54" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">STAGE 03</text>
              <text x="378" y="74" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s3>${firstCap.visual.stage3}</text>
              <text x="378" y="88" fill="#216e54" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s3-sub>${firstCap.visual.stage3Sub}</text>
            </svg>
          </div>

          <div class="service-ps-grid">
            <div>
              <h4>Bottleneck Solved</h4>
              <p data-svc-problem>${firstCap.problem}</p>
            </div>
            <div>
              <h4>Technical Approach</h4>
              <p data-svc-solution>${firstCap.solution}</p>
            </div>
          </div>

          <div class="service-ad-grid">
            <div class="service-ad-col">
              <h4>Scope &amp; Work</h4>
              <ul data-svc-activities>
                ${firstCap.activities.map((a) => `<li>${a}</li>`).join("")}
              </ul>
            </div>
            <div class="service-ad-col">
              <h4>Key Deliverables</h4>
              <ul data-svc-deliverables>
                ${firstCap.deliverables.map((d) => `<li>${d}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="service-stage-foot">
            <div class="tech-context-pills" data-svc-tech>
              ${firstCap.technologies.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
            </div>
            <a class="btn btn-primary" href="#contact" data-magnetic data-svc-cta data-prefill-service="${firstCap.formValue}">Discuss ${firstCap.title} ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- TECHNICAL ECOSYSTEM MATRIX -->
  <section class="section tech-human-section" id="technologies" data-section-id="services" data-section-label="Technical Stack" data-tech-matrix>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Technical Capabilities</span>
          <h2 class="display-lg">Tools organised by what they solve.</h2>
        </div>
        <div class="tech-filter-pills" role="group" aria-label="Filter technologies by capability">
          <button type="button" class="tech-filter-btn" data-tech-filter="all" aria-pressed="true">All</button>
          ${SITE.techEcosystem
            .map(
              (grp) => `<button type="button" class="tech-filter-btn" data-tech-filter="${grp.key}" aria-pressed="false">${grp.category}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="capability-matrix reveal">
        ${SITE.techEcosystem
          .map(
            (grp, idx) => `
        <div class="capability-matrix-row" data-tech-row="${grp.key}">
          <div class="cap-matrix-label">
            <span class="mono-index" style="color:var(--accent-violet);">0${idx + 1}</span>
            <h3>${grp.category}</h3>
          </div>
          <div class="cap-matrix-tools">
            ${grp.tools.map((t) => `<span class="tech-tool-badge">${t}</span>`).join("")}
          </div>
          <p class="cap-matrix-purpose">${grp.purpose}</p>
        </div>`
          )
          .join("")}
      </div>

      <div class="tech-disclosure reveal">
        <span>Reflects hands-on capability across client stacks — not official vendor partnerships or certifications.</span>
        <a class="btn-inline" href="#contact">Ask about your stack ${ARROW_UP_RIGHT}</a>
      </div>
    </div>
  </section>

  <!-- 06. HOW WE WORK & PRINCIPLES -->
  <section class="section journey-section" id="our-approach" data-section-id="our-approach" data-section-label="Our Approach" data-journey>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">How We Work</span>
          <h2 class="display-lg">Five clear stages from discovery to handover.</h2>
        </div>
      </div>

      <div class="process-thread-wrap reveal">
        <div class="process-thread-line" aria-hidden="true">
          <div class="process-thread-fill" data-thread-fill style="width:8%;"></div>
        </div>
        <div class="process-5-nodes" role="tablist" aria-label="Five-stage consulting process">
          ${SITE.processSteps
            .map(
              (st, i) => `
          <button type="button" class="thread-node-btn" role="tab" aria-selected="${i === 0}" data-journey-step="${st.num}">
            <span class="thread-badge">${st.num}</span>
            <strong>${st.title}</strong>
            <small>${st.subtitle}</small>
          </button>`
            )
            .join("")}
        </div>
      </div>

      <div class="process-stage-compact reveal" aria-live="polite">
        <div>
          <span class="mono-index" style="color:var(--accent-violet);" data-j-kicker>STAGE ${firstStep.num} · ${firstStep.title.toUpperCase()}</span>
          <h3 class="display-md" style="margin-top:8px;" data-j-title>${firstStep.summary}</h3>
          <div class="process-stage-visual" style="margin-top:16px;">
            <span class="mono-index" style="color:var(--accent-mint);font-size:10px;">STAGE OUTCOME</span>
            <p style="margin:4px 0 0;font-weight:600;color:var(--deep-charcoal);" data-j-output>${firstStep.output}</p>
          </div>
        </div>
        <div>
          <span class="mono-index" style="color:var(--muted-grey);">KEY ACTIVITIES</span>
          <ul class="stage-activity-list" data-j-activities>
            ${firstStep.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="models-compact-grid reveal" id="engagement-models">
        ${SITE.engagementModels
          .map(
            (m) => `
        <div class="model-compact-card">
          <span class="mono-index" style="color:var(--accent-violet);">${m.num} · ENGAGEMENT OPTION</span>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- OPERATING PRINCIPLES -->
  <section class="section surface-charcoal principles-section" id="principles" data-section-id="our-approach" data-section-label="Principles">
    <div class="container">
      <div class="principles-header-bar reveal">
        <div>
          <span class="eyebrow">Operating Principles</span>
          <h2 class="display-lg" style="margin-top:10px;">Practical engineering over unnecessary complexity.</h2>
        </div>
        <a class="btn btn-secondary" href="#contact">Discuss a project ${ARROW_UP_RIGHT}</a>
      </div>

      <div class="principles-grid-5 reveal">
        ${SITE.principles
          .map(
            (p) => `
        <div class="principle-tile">
          <span class="mono-index principle-num">${p.num}</span>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 07. WHY SUSHIL CONSULTING & WHO WE HELP -->
  <section class="section credibility-section" id="about-us" data-section-id="about-us" data-section-label="About Us">
    <div class="container">
      <div class="section-header reveal" id="who-we-work-with">
        <div class="section-header-main">
          <span class="eyebrow">Who We Help</span>
          <h2 class="display-lg">Built for teams modernising data at practical scale.</h2>
        </div>
        <span class="tag tag--lavender">Target Fit · Honest Positioning</span>
      </div>

      <div class="audience-chips-grid reveal">
        ${SITE.audiences
          .map(
            (aud) => `
        <div class="audience-tile audience-tile--${aud.tone}">
          <span class="mono-index" style="color:var(--accent-violet);">${aud.num}</span>
          <h3>${aud.group}</h3>
          <p>${aud.focus}</p>
        </div>`
          )
          .join("")}
      </div>

      <div class="founder-editorial-grid" style="margin-top:48px;">
        <aside class="founder-portrait-frame reveal">
          <div class="founder-monogram" aria-hidden="true">TT</div>
          <h3>${SITE.founder}</h3>
          <span class="mono-index">Founder · Data &amp; Analytics Practitioner</span>
          <ul class="founder-facts">
            <li><span>Experience</span><strong>3+ Years</strong></li>
            <li><span>Prior Roles</span><strong>ProcDNA · Deloitte · Sanofi</strong></li>
            <li><span>Markets</span><strong>US · UK · Europe</strong></li>
          </ul>
          <p style="margin:14px 0 0;font-size:12px;color:var(--ink-secondary);line-height:1.5;">Prior employment reflects individual background only; no endorsement by former employers is implied.</p>
        </aside>

        <div class="reveal">
          <span class="eyebrow">Why Sushil Consulting</span>
          <blockquote class="founder-philosophy" style="margin-top:10px;">
            "Direct practitioner ownership from upstream pipelines through executive BI — built cleanly so your team can run it."
          </blockquote>

          <div class="why-grid-4">
            ${SITE.whyUs
              .map(
                (w, idx) => `
            <div class="why-compact-item">
              <span class="mono-index" style="color:var(--accent-violet);">0${idx + 1}</span>
              <strong>${w.title}</strong>
              <p>${w.detail}</p>
            </div>`
              )
              .join("")}
          </div>

          <div class="experience-tag-bar">
            <span class="mono-index" style="color:var(--muted-grey);">DOMAIN BACKGROUND:</span>
            <span class="tech-tool-badge">ETL &amp; Cloud Pipelines</span>
            <span class="tech-tool-badge">Healthcare &amp; Life Sciences</span>
            <span class="tech-tool-badge">Workday Integrations</span>
            <span class="tech-tool-badge">Visier Security Governance</span>
            <span class="tech-tool-badge">Network Analytics</span>
          </div>
        </div>
      </div>

      <div class="home-impact-banner reveal">
        <div>
          <span class="eyebrow">Our Impact · Nonprofit Pro-Bono Initiative</span>
          <h3>NGO Data Impact Programme</h3>
          <p>Each month, Sushil Consulting selects one nonprofit organisation for up to five hours of complimentary, scoped data and analytics consulting.</p>
        </div>
        <a class="btn btn-primary" href="./ngo-impact/index.html" data-magnetic>Explore Our Impact Programme ${ARROW_UP_RIGHT}</a>
      </div>
    </div>
  </section>

  <!-- 08. FREQUENTLY ASKED QUESTIONS -->
  <section class="section faq-section" id="faq" data-section-id="about-us" data-section-label="FAQ">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">FAQ</span>
          <h2 class="display-lg">Common questions before reaching out.</h2>
        </div>
      </div>

      <div class="faq-list reveal">
        ${SITE.faqs
          .map(
            (item, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-btn" aria-expanded="false" aria-controls="faq-ans-${idx}" data-accordion-trigger>
            <span>${item.q}</span>
            <span class="mono-index" style="color:var(--accent-violet);" data-accordion-sign>+</span>
          </button>
          <div class="faq-answer" id="faq-ans-${idx}" hidden>
            ${item.a}
          </div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 09. CONTACT & PROJECT ENQUIRY -->
  <section class="section invitation-section" id="contact" data-section-id="contact" data-section-label="Contact">
    <div class="container invitation-grid">
      <div class="reveal">
        <span class="eyebrow">Start a Conversation</span>
        <h2 class="display-lg" style="margin-top:12px;">Let's build clarity into <span class="serif-accent">your data.</span></h2>
        <p class="lead" style="margin-top:14px;">Share a brief outline of your reporting, pipeline or analytics goal. No lengthy brief needed.</p>

        <div class="invitation-note">
          <small>Direct Email · ${SITE.markets}</small>
          <p><a class="btn-inline" href="mailto:${SITE.email}">${SITE.email} ${ARROW_UP_RIGHT}</a></p>
        </div>
      </div>

      <div class="enquiry-panel reveal">
        <div class="enquiry-panel-head">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">PROJECT BRIEF</span>
            <h3 class="display-md" style="margin-top:4px;">Discuss a project</h3>
          </div>
          <span class="required-legend"><span aria-hidden="true">*</span> Required</span>
        </div>

        <div class="prompt-chips-wrap" aria-label="Quick topic starters">
          <span class="prompt-chips-label">Optional quick starters:</span>
          <div class="prompt-chips">
            <button type="button" class="prompt-chip" data-project-prompt="We need to stabilise unreliable ETL/ELT pipelines and add automated quality checks." data-prompt-service="Data Engineering">Pipeline rescue</button>
            <button type="button" class="prompt-chip" data-project-prompt="We want to replace manual spreadsheets with clean Power BI or Tableau executive KPIs." data-prompt-service="Business Intelligence & Analytics">BI &amp; KPIs</button>
            <button type="button" class="prompt-chip" data-project-prompt="We want to assess feasibility for predictive modelling or practical AI workflow automation." data-prompt-service="AI & Machine Learning">Applied AI / ML</button>
            <button type="button" class="prompt-chip" data-project-prompt="We need an architecture review or extra engineering capacity for an upcoming data initiative." data-prompt-service="Data Strategy & Consulting">Architecture / Co-delivery</button>
          </div>
        </div>

        <form id="project-enquiry-form" novalidate>
          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-name">Full name <span class="req-star" aria-hidden="true">*</span></label>
              <input id="enquiry-name" name="fullName" type="text" autocomplete="name" required aria-required="true" aria-describedby="enquiry-name-error" placeholder="Your name">
              <span class="field-error" id="enquiry-name-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="enquiry-email">Work email <span class="req-star" aria-hidden="true">*</span></label>
              <input id="enquiry-email" name="workEmail" type="email" autocomplete="email" required aria-required="true" aria-describedby="enquiry-email-error" placeholder="name@company.com">
              <span class="field-error" id="enquiry-email-error" role="alert"></span>
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-company">Company <span class="opt-label">(optional)</span></label>
              <input id="enquiry-company" name="company" type="text" autocomplete="organization" placeholder="Organisation">
            </div>

            <div class="form-field">
              <label for="enquiry-service">Area of need <span class="req-star" aria-hidden="true">*</span></label>
              <select id="enquiry-service" name="service" required aria-required="true" aria-describedby="enquiry-service-error">
                <option value="">Select capability or option</option>
                <option value="Data Engineering">Data Engineering</option>
                <option value="Business Intelligence & Analytics">Business Intelligence &amp; Analytics</option>
                <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                <option value="Data Strategy & Consulting">Data Strategy &amp; Consulting</option>
                <option value="Assessment or Delivery Partnership">Assessment or Delivery Partnership</option>
              </select>
              <span class="field-error" id="enquiry-service-error" role="alert"></span>
            </div>
          </div>

          <div class="form-field">
            <label for="enquiry-description">Project overview <span class="req-star" aria-hidden="true">*</span></label>
            <textarea id="enquiry-description" name="projectDescription" rows="3" required aria-required="true" aria-describedby="enquiry-description-hint enquiry-description-error" placeholder="Briefly describe your systems, bottleneck and goal."></textarea>
            <span class="field-hint" id="enquiry-description-hint">Validates in-browser and opens a pre-filled email draft to ${SITE.email}.</span>
            <span class="field-error" id="enquiry-description-error" role="alert"></span>
          </div>

          <div class="checkbox-field">
            <input id="enquiry-consent" name="consent" type="checkbox" required aria-required="true" aria-describedby="enquiry-consent-error">
            <label for="enquiry-consent">Use these details solely to respond to my enquiry via email. <span class="req-star" aria-hidden="true">*</span></label>
          </div>
          <span class="field-error" id="enquiry-consent-error" role="alert" style="display:block;margin:-10px 0 14px;"></span>

          <div class="form-submit-row">
            <button type="submit" class="btn btn-primary" id="enquiry-submit-btn" data-magnetic>Prepare Email Brief ${ARROW_UP_RIGHT}</button>
            <span class="form-status-note" id="enquiry-form-status" role="status" aria-live="polite"></span>
          </div>
        </form>

        <div class="enquiry-handoff-box" id="enquiry-prepared" hidden aria-live="polite">
          <span class="mono-index" style="color:var(--accent-mint);">EMAIL DRAFT READY</span>
          <p style="margin:6px 0 0;font-size:13px;color:var(--ink-secondary);">Send the draft opened in your email client, or copy the text below to paste into webmail.</p>
          <pre id="enquiry-prepared-text"></pre>
          <div class="btn-group">
            <a class="btn btn-primary" id="enquiry-mailto-link" href="mailto:${SITE.email}">Open Email Client Again ${ARROW_UP_RIGHT}</a>
            <button type="button" class="btn btn-secondary" id="enquiry-copy-btn">Copy Text</button>
          </div>
          <p id="enquiry-copy-status" style="margin:10px 0 0;font-size:13px;color:var(--accent-violet);" role="status"></p>
        </div>
      </div>
    </div>
  </section>
  `;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.brand,
    description:
      "Sushil Consulting helps growing businesses and data teams unify fragmented data, strengthen pipelines, deliver executive BI and build practical AI.",
    url: `${normalizedBase}/`,
    founder: {
      "@type": "Person",
      name: SITE.founder
    },
    email: SITE.email
  };
  const headExtra = `<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>`;

  return renderSinglePage({
    title: "Sushil Consulting | Interactive Data, Analytics & Applied AI Consultancy",
    description:
      "Explore interactive data demonstrations and see how Sushil Consulting helps businesses engineer reliable pipelines, Power BI & Tableau dashboards, and practical AI.",
    bodyContent,
    siteUrl,
    extraScripts: [dashScript],
    cssVersion: versions.cssVersion || "1",
    jsVersion: versions.jsVersion || "1",
    headExtra
  });
}

export function build404Page() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f6">
  <title>Page Not Found | Sushil Consulting</title>
  <meta name="description" content="Return to Sushil Consulting.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      background:
        radial-gradient(ellipse 55% 65% at 85% 18%, rgba(220, 211, 250, 0.65), transparent 62%),
        radial-gradient(ellipse 45% 55% at 15% 85%, rgba(216, 239, 229, 0.55), transparent 62%),
        #faf9f6;
      color: #292936;
      font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .card {
      max-width: 620px;
      width: 100%;
      padding: clamp(28px, 5vw, 48px);
      border-radius: 22px;
      background: rgba(255, 255, 255, 0.92);
      border: 1px solid rgba(41, 41, 54, 0.14);
      box-shadow: 0 18px 46px rgba(41, 41, 54, 0.08);
    }
    .eyebrow { font-family: "JetBrains Mono", monospace; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #5a46a8; font-weight: 600; }
    h1 { margin: 14px 0 0; font-size: clamp(2rem, 4.5vw, 3rem); line-height: 1.06; letter-spacing: -0.035em; }
    h1 em { font-family: "Instrument Serif", Georgia, serif; font-style: italic; font-weight: 400; color: #5a46a8; }
    p { margin: 16px 0 0; font-size: 16px; line-height: 1.65; color: #4e4e5e; }
    .btn { display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; padding: 13px 23px; border-radius: 999px; background: #292936; color: #faf9f6; font-size: 14px; font-weight: 600; text-decoration: none; }
    .btn:hover { background: #5a46a8; }
  </style>
</head>
<body>
  <main class="card">
    <span class="eyebrow">404 · Page Not Found</span>
    <h1>The Data Experience now lives on our <em>main homepage.</em></h1>
    <p>Everything — including the interactive E-commerce Intelligence demonstration, our capabilities, process, FAQs and contact — is integrated on one seamless page.</p>
    <a class="btn" id="home-link" href="./index.html#explore-data">Explore Sushil Consulting ${ARROW_UP_RIGHT}</a>
  </main>
  <script>
    (function () {
      var link = document.getElementById("home-link");
      if (!link) return;
      var parts = window.location.pathname.split("/").filter(Boolean);
      link.setAttribute("href", parts[0] === "sushilconsulting" ? "/sushilconsulting/#explore-data" : "/#explore-data");
    })();
  </script>
</body>
</html>
`;
}
