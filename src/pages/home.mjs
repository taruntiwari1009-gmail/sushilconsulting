import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

export function buildHomePage(siteUrl = SITE.baseUrl, versions = {}) {
  const firstProblem = SITE.problems[0];
  const firstCap = SITE.capabilities[0];
  const firstStep = SITE.processSteps[0];
  const normalizedBase = siteUrl.replace(/\/+$/, "");

  const bodyContent = `
  <!-- 01. HERO — CLEAR POSITIONING & LIVING DATA ARCHITECTURE -->
  <section class="hero-opening" data-section-id="top" data-section-label="Overview">
    <div class="container hero-layout">
      <div class="hero-copy">
        <span class="eyebrow">Sushil Consulting · Data, Analytics &amp; Applied AI</span>
        <h1 class="display-xl">Turn fragmented data into <span class="serif-accent">dependable decisions.</span></h1>
        <p class="lead">Businesses run on data spread across CRMs, billing tools, ERPs and spreadsheets. When pipelines fail or definitions conflict, teams spend more time reconciling exports than acting on clear evidence.</p>
        <p class="hero-copy-sub">Sushil Consulting helps growing businesses, SMEs and enterprise data teams engineer reliable pipelines, modernise cloud reporting and build practical AI and analytics solutions.</p>

        <ul class="hero-capabilities" aria-label="Core areas of support">
          <li>Reliable data engineering and cloud pipelines</li>
          <li>Reconciled executive BI dashboards and KPI frameworks</li>
          <li>Practical machine learning and workflow automation</li>
        </ul>

        <div class="btn-group">
          <a class="btn btn-primary" href="#contact" data-magnetic>Discuss a project ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="#services">Explore our capabilities</a>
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
          <svg class="eco-graph-svg" viewBox="0 0 560 212" fill="none" role="img" aria-label="Interactive architecture diagram showing operational sources flowing through validated pipelines into cloud storage, executive BI and applied AI">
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
            <strong data-hero-title>Connect operational records without manual exports</strong>
            <p data-hero-desc>Inventory, scheduling and ERP tables flow into automated extraction pipelines with tracked lineage.</p>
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

  <!-- 02. THE PROBLEMS WE SOLVE -->
  <section class="section problem-section" id="problems" data-section-id="services" data-section-label="Problems We Solve" data-problem-story>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">The Problems We Solve</span>
          <h2 class="display-lg">Recognise what slows your data down before adding another tool.</h2>
          <p class="lead">Select a challenge to see how it shows up day to day, why it limits business performance and how a structured engineering approach resolves it.</p>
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
            <div class="state-toggle" role="group" aria-label="Compare fragmented and connected states">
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

          <div class="problem-dimensions">
            <div class="problem-dim-card">
              <small>What is happening</small>
              <p data-prob-looks>${firstProblem.looksLike}</p>
            </div>
            <div class="problem-dim-card">
              <small>Why it matters</small>
              <p data-prob-matters>${firstProblem.whyMatters}</p>
            </div>
            <div class="problem-dim-card">
              <small>If left unresolved</small>
              <p data-prob-unresolved>${firstProblem.ifUnresolved}</p>
            </div>
            <div class="problem-dim-card problem-dim-card--help">
              <small>How we address it</small>
              <p data-prob-help>${firstProblem.howWeHelp}</p>
            </div>
          </div>

          <div class="context-cta-strip">
            <span>Recognise this bottleneck in your workflows?</span>
            <a class="btn-inline" href="#contact">Discuss a project ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 03. OUR CAPABILITIES (4 SERVICE PILLARS) -->
  <section class="section services-section" id="services" data-section-id="services" data-section-label="Services" data-service-studio>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Our Capabilities</span>
          <h2 class="display-lg">Four practice areas built around <span class="serif-accent">practical delivery.</span></h2>
          <p class="lead">Explore each capability to understand the operational problems it resolves, what you can engage us to build and the deliverables you receive.</p>
        </div>
      </div>

      <div class="service-studio reveal">
        <div>
          <div class="service-selector-rail" role="tablist" aria-label="Sushil Consulting capabilities">
            ${SITE.capabilities
              .map(
                (cap, i) => `
            <button type="button" class="service-select-btn" id="${cap.id}" role="tab" aria-selected="${i === 0}" data-svc-idx="${i}">
              <span class="mono-index">${cap.num} · CAPABILITY AREA</span>
              <h3>${cap.title}</h3>
              <p>${cap.description}</p>
            </button>`
              )
              .join("")}
          </div>

          <div class="service-org-callout" aria-live="polite">
            <small>Who This Supports</small>
            <p data-svc-org>${firstCap.targetOrg}</p>
          </div>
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
              <h4>Typical Bottleneck</h4>
              <p data-svc-problem>${firstCap.problem}</p>
            </div>
            <div>
              <h4>Our Approach</h4>
              <p data-svc-solution>${firstCap.solution}</p>
            </div>
          </div>

          <div class="service-ad-grid">
            <div class="service-ad-col">
              <h4>What You Can Engage Us To Do</h4>
              <ul data-svc-activities>
                ${firstCap.activities.map((a) => `<li>${a}</li>`).join("")}
              </ul>
            </div>
            <div class="service-ad-col">
              <h4>Deliverables &amp; Outcomes</h4>
              <ul data-svc-deliverables>
                ${firstCap.deliverables.map((d) => `<li>${d}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="service-stage-foot">
            <div>
              <span class="mono-index" style="color:var(--muted-grey);display:block;margin-bottom:6px;">SUPPORTING CAPABILITIES &amp; TOOLS</span>
              <div class="tech-context-pills" data-svc-tech>
                ${firstCap.technologies.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
              </div>
            </div>
            <a class="btn btn-primary" href="#contact" data-magnetic data-svc-cta data-prefill-service="${firstCap.formValue}">Discuss ${firstCap.title} ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 04. ILLUSTRATIVE ANALYTICS DEMONSTRATION -->
  <section class="section dashboard-section" id="analytics-demo" data-section-id="services" data-section-label="BI Demonstration" data-studio-dash>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Decision Support In Action</span>
          <h2 class="display-lg">See how structured data powers executive clarity.</h2>
          <p class="lead">Switch between operational lenses, time horizons and source domains to see how governed pipeline metrics and BI models connect. Figures run locally in your browser using sample demonstration data.</p>
        </div>
        <span class="tag tag--blue">Illustrative Sample Data · Not Client Metrics</span>
      </div>

      <div class="studio-shell reveal">
        <div class="studio-controls-bar">
          <div class="studio-tabs" role="tablist" aria-label="Sample analytics views">
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="true" data-dash-view="health">Pipeline Health</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="quality">Data Quality</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="operational">Operations</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="reporting">KPI Reporting</button>
          </div>

          <div class="studio-filters">
            <label class="sr-only" for="dash-period-select">Time period</label>
            <select id="dash-period-select" class="studio-select" data-dash-period>
              <option value="30d">Last 30 Days</option>
              <option value="90d" selected>Last Quarter</option>
              <option value="12m">12 Months</option>
            </select>

            <button type="button" class="studio-filter-btn" aria-pressed="true" data-dash-domain="all">All Sources</button>
            <button type="button" class="studio-filter-btn" aria-pressed="false" data-dash-domain="ops">Operations</button>
            <button type="button" class="studio-filter-btn" aria-pressed="false" data-dash-domain="com">Commercial</button>
          </div>
        </div>

        <div class="studio-kpi-grid" role="group" aria-label="Select KPI to focus chart">
          <button type="button" class="studio-kpi-btn" aria-pressed="true" data-dash-kpi="0">
            <small data-kpi-l0>Pipeline Run Stability</small>
            <strong data-kpi-v0>98.4%</strong>
            <span data-kpi-s0>Scheduled jobs completed</span>
          </button>
          <button type="button" class="studio-kpi-btn" aria-pressed="false" data-dash-kpi="1">
            <small data-kpi-l1>Schema Compliance</small>
            <strong data-kpi-v1>99.2%</strong>
            <span data-kpi-s1>Contracts passing validation</span>
          </button>
          <button type="button" class="studio-kpi-btn" aria-pressed="false" data-dash-kpi="2">
            <small data-kpi-l2>Sync Latency</small>
            <strong data-kpi-v2>14 min</strong>
            <span data-kpi-s2>Median extract-to-warehouse</span>
          </button>
          <button type="button" class="studio-kpi-btn" aria-pressed="false" data-dash-kpi="3">
            <small data-kpi-l3>Retry Recovery</small>
            <strong data-kpi-v3>96%</strong>
            <span data-kpi-s3>Transient errors auto-resolved</span>
          </button>
        </div>

        <div class="studio-workspace">
          <div class="studio-chart-panel">
            <div class="studio-chart-head">
              <div>
                <strong data-dash-chart-title style="font-size:16px;">Pipeline Run Stability — Last Quarter (Sample)</strong>
                <div style="font-size:12px;color:var(--muted-grey);" data-dash-chart-sub>Click any KPI card above or hover data points below</div>
              </div>
              <div class="studio-tooltip" data-dash-tooltip aria-live="polite">Sample Pt 6 · 98.4%</div>
            </div>

            <svg class="studio-svg-chart" viewBox="0 0 520 190" fill="none" role="img" aria-label="Interactive SVG trend chart using local sample data">
              <defs>
                <linearGradient id="studioAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#5a46a8" stop-opacity="0.26"/>
                  <stop offset="100%" stop-color="#5a46a8" stop-opacity="0.02"/>
                </linearGradient>
              </defs>
              <g stroke="rgba(41,41,54,0.09)" stroke-dasharray="4 4">
                <line x1="28" y1="22" x2="504" y2="22"/>
                <line x1="28" y1="62" x2="504" y2="62"/>
                <line x1="28" y1="102" x2="504" y2="102"/>
                <line x1="28" y1="142" x2="504" y2="142"/>
              </g>
              <path data-dash-area d="M40 120 L132 104 L224 90 L316 74 L408 56 L500 38 L500 156 L40 156 Z" fill="url(#studioAreaFill)"/>
              <path data-dash-line d="M40 120 L132 104 L224 90 L316 74 L408 56 L500 38" stroke="#5a46a8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              <g data-dash-points></g>
              <g data-dash-xlabels fill="#777786" font-family="JetBrains Mono, monospace" font-size="10"></g>
            </svg>
          </div>

          <aside class="studio-breakdown-panel">
            <span class="mono-index" style="color:var(--accent-violet);">SOURCE CONTRIBUTION (SAMPLE)</span>
            <div class="breakdown-list" data-dash-breakdown></div>
            <div class="studio-relation-note" data-dash-relation>
              <strong>Metric Relationship:</strong> Higher automated schema compliance directly reduces Monday-morning manual reporting delays.
            </div>
          </aside>
        </div>

        <div class="demo-footnote">
          <span>DEMONSTRATION ONLY · LOCALLY COMPUTED SAMPLE FIGURES</span>
          <span>NOT REAL CLIENT METRICS OR EXTERNAL DATA</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 05. EXPERTISE & TECHNICAL CAPABILITIES (CAPABILITY-MAPPED MATRIX) -->
  <section class="section tech-human-section" id="technologies" data-section-id="services" data-section-label="Technical Stack" data-tech-matrix>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Expertise &amp; Technical Capabilities</span>
          <h2 class="display-lg">Chosen around your environment, not vendor hype.</h2>
          <p class="lead">We organise engineering, cloud, analytics and applied ML technologies by the capability problem they solve — adapting cleanly to the platforms you already run.</p>
        </div>
        <div class="tech-filter-pills" role="group" aria-label="Filter technologies by capability">
          <button type="button" class="tech-filter-btn" data-tech-filter="all" aria-pressed="true">All Capabilities</button>
          ${SITE.techEcosystem
            .map(
              (grp) => `<button type="button" class="tech-filter-btn" data-tech-filter="${grp.key}" aria-pressed="false">${grp.category.split("&")[0].trim()}</button>`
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
        <span>Listed platforms and languages reflect areas of hands-on implementation expertise, not official vendor partnerships or certifications.</span>
        <a class="btn-inline" href="#contact">Ask about your current stack ${ARROW_UP_RIGHT}</a>
      </div>
    </div>
  </section>

  <!-- 06. HOW WE WORK (5-STAGE ENGAGEMENT JOURNEY + ENGAGEMENT MODELS) -->
  <section class="section journey-section" id="our-approach" data-section-id="our-approach" data-section-label="How We Work" data-journey>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">How We Work</span>
          <h2 class="display-lg">A structured path from diagnosis to maintainable delivery.</h2>
          <p class="lead">Five clear stages — Understand, Assess, Design, Build and Improve — keep technical scope grounded in real business outcomes at every step.</p>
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

      <div class="process-stage-view reveal">
        <div class="process-stage-card" aria-live="polite">
          <span class="mono-index" style="color:var(--accent-violet);" data-j-kicker>STAGE ${firstStep.num} · ${firstStep.title.toUpperCase()}</span>
          <h3 class="display-md" style="margin-top:8px;" data-j-title>${firstStep.summary}</h3>
          <p style="margin-top:12px;color:var(--ink-secondary);" data-j-details>${firstStep.details}</p>

          <ul class="stage-activity-list" data-j-activities>
            ${firstStep.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>

          <div class="process-stage-visual">
            <span class="mono-index" style="color:var(--accent-mint);font-size:10px;">STAGE OUTCOME</span>
            <p style="margin:4px 0 0;font-weight:600;color:var(--deep-charcoal);" data-j-output>${firstStep.output}</p>
          </div>
        </div>

        <aside class="prep-checklist-card">
          <span class="mono-index" style="color:var(--accent-violet);">PREPARING FOR AN INITIAL CALL</span>
          <h3 style="margin-top:8px;font-size:20px;">What makes the first conversation productive</h3>
          <ul>
            <li>A concise overview of the reporting, pipeline or analytical bottleneck.</li>
            <li>Which operational systems, warehouses or spreadsheets are currently involved.</li>
            <li>What a helpful practical outcome looks like for leadership or your team.</li>
            <li>Any timeline pressures or internal team handover needs.</li>
          </ul>
          <p style="margin:14px 0 0;font-size:13px;color:var(--muted-grey);">There is no need to prepare sensitive customer records or system credentials before an initial exploratory call.</p>
          <div style="margin-top:18px;">
            <a class="btn btn-primary" href="#contact" data-magnetic>Discuss a project ${ARROW_UP_RIGHT}</a>
          </div>
        </aside>
      </div>

      <div class="models-strip reveal" id="engagement-models">
        <div>
          <span class="eyebrow">Engagement Options</span>
          <h3 class="display-md" style="margin-top:10px;">Flexible ways to work together.</h3>
          <p style="margin-top:10px;color:var(--ink-secondary);">Scope, commercial structure, timelines and deliverables are agreed transparently after discovery rather than forced into rigid packages.</p>
        </div>

        <div class="models-rows">
          ${SITE.engagementModels
            .map(
              (m) => `
          <div class="model-row">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">${m.num}</span>
              <h4>${m.title}</h4>
            </div>
            <div>
              <strong style="font-size:14px;">${m.forWho}</strong>
              <p>${m.description}</p>
            </div>
          </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- 07. OUR APPROACH & PRINCIPLES (CHARCOAL CONTRAST BAND) -->
  <section class="section surface-charcoal principles-section" id="principles" data-section-id="our-approach" data-section-label="Our Principles">
    <div class="container">
      <div class="principles-layout">
        <div class="principles-intro reveal">
          <span class="eyebrow">Approach &amp; Operating Principles</span>
          <h2 class="display-lg" style="margin-top:12px;">Built for clarity and long-term use — not temporary demos.</h2>
          <p class="lead" style="margin-top:14px;">Good data consulting should leave your organisation with systems your own people understand, verify and rely on long after launch.</p>
          <div style="margin-top:24px;">
            <a class="btn btn-secondary" href="#contact">Talk through your goals ${ARROW_UP_RIGHT}</a>
          </div>
        </div>

        <div class="principles-list reveal">
          ${SITE.principles
            .map(
              (p) => `
          <div class="principle-row">
            <span class="mono-index principle-num">${p.num}</span>
            <div>
              <h3>${p.title}</h3>
              <p>${p.summary}</p>
            </div>
          </div>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- 08. WHO WE WORK WITH -->
  <section class="section audiences-section" id="who-we-work-with" data-section-id="about-us" data-section-label="Who We Work With">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Who We Work With</span>
          <h2 class="display-lg">Tailored support from early scale-ups to specialised data teams.</h2>
          <p class="lead">Where our capabilities apply best — described honestly as engagement profiles we support rather than claimed client case studies.</p>
        </div>
        <span class="tag tag--lavender">Target Fit · Honest Positioning</span>
      </div>

      <div class="audience-ruled-table reveal">
        ${SITE.audiences
          .map(
            (aud) => `
        <div class="audience-row audience-row--${aud.tone}">
          <div class="audience-name">
            <span class="mono-index" style="color:var(--accent-violet);">${aud.num}</span>
            <h3>${aud.group}</h3>
          </div>
          <div class="audience-detail">
            <small>Typical Need</small>
            <p>${aud.need}</p>
          </div>
          <div class="audience-detail">
            <small>Where We Help</small>
            <p>${aud.focus}</p>
          </div>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 09. WHY SUSHIL CONSULTING & FOUNDER DOSSIER -->
  <section class="section credibility-section" id="about-us" data-section-id="about-us" data-section-label="About Us">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Why Sushil Consulting</span>
          <h2 class="display-lg">Direct technical depth without agency overhead.</h2>
          <p class="lead">You work directly with an experienced data practitioner who bridges pipeline engineering, analytics modelling and business governance.</p>
        </div>
      </div>

      <div class="why-pillars-strip reveal">
        ${SITE.whyUs
          .map(
            (item, i) => `
        <div class="why-pillar">
          <span class="mono-index" style="color:var(--accent-violet);">0${i + 1}</span>
          <h3>${item.title}</h3>
          <p>${item.detail}</p>
        </div>`
          )
          .join("")}
      </div>

      <div class="founder-editorial-grid" style="margin-top:44px;">
        <aside class="founder-portrait-frame reveal">
          <div class="founder-monogram" aria-hidden="true">TT</div>
          <h3>${SITE.founder}</h3>
          <span class="mono-index">Founder · Data &amp; Analytics Practitioner</span>
          <ul class="founder-facts">
            <li><span>Professional Experience</span><strong>3+ Years</strong></li>
            <li><span>Prior Organisations</span><strong>ProcDNA · Deloitte · Sanofi</strong></li>
            <li><span>Primary Markets</span><strong>US · UK · Europe</strong></li>
          </ul>
          <p style="margin:16px 0 0;font-size:12px;color:var(--ink-secondary);line-height:1.55;">Previous employment reflects Tarun Tiwari's individual professional background and is distinct from Sushil Consulting client engagements. No endorsement by prior employers is implied.</p>
        </aside>

        <div class="reveal">
          <blockquote class="founder-philosophy">
            "Data work succeeds when engineering reliability, thoughtful governance and commercial clarity sit together — not in separate silos."
          </blockquote>

          <div class="founder-ruled-list">
            <div class="founder-ruled-row">
              <strong>Data engineering &amp; ETL workflows</strong>
              <span>Designing and maintaining ingestion, transformation, SQL/PySpark processing and automated data quality controls.</span>
            </div>
            <div class="founder-ruled-row">
              <strong>Healthcare &amp; life sciences data</strong>
              <span>Working within complex pharmaceutical and healthcare data environments requiring careful lineage and reconciliation.</span>
            </div>
            <div class="founder-ruled-row">
              <strong>Enterprise data integrations</strong>
              <span>Experience supporting Workday-related integrations, cloud data pipelines and structured operational workflows.</span>
            </div>
            <div class="founder-ruled-row">
              <strong>Analytics &amp; reporting</strong>
              <span>Translating operational data into KPI frameworks, reconciled reporting layers and decision-focused BI views.</span>
            </div>
            <div class="founder-ruled-row">
              <strong>Data governance &amp; security</strong>
              <span>Contributing to Visier security model reviews, role and group governance, access management and go-live readiness.</span>
            </div>
            <div class="founder-ruled-row">
              <strong>Network analytics &amp; insights</strong>
              <span>Applying network centrality and analytical modelling across healthcare professional relationships.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 10. FREQUENTLY ASKED QUESTIONS -->
  <section class="section faq-section" id="faq" data-section-id="about-us" data-section-label="FAQ">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Frequently Asked Questions</span>
          <h2 class="display-lg">Clear answers before you reach out.</h2>
          <p class="lead">Straightforward answers on project scope, working with your stack, team collaboration and next steps.</p>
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

      <div class="faq-bottom-cta reveal">
        <span>Have a question specific to your environment or timeline?</span>
        <a class="btn-inline" href="#contact">Discuss a project ${ARROW_UP_RIGHT}</a>
      </div>
    </div>
  </section>

  <!-- 11. FINAL CONVERSION & PROJECT ENQUIRY -->
  <section class="section invitation-section" id="contact" data-section-id="contact" data-section-label="Contact">
    <div class="container invitation-grid">
      <div class="reveal">
        <span class="eyebrow">Next Step · Start a Conversation</span>
        <h2 class="display-lg" style="margin-top:12px;">Let's discuss what your data <span class="serif-accent">needs next.</span></h2>
        <p class="lead" style="margin-top:16px;">Whether you are stabilising an unreliable pipeline, consolidating Power BI or Tableau reporting, or assessing where applied ML fits your workflow, share a brief overview to begin.</p>

        <div class="invitation-note">
          <small>What Happens After Submitting</small>
          <p>We validate required fields cleanly in your browser, compose a structured enquiry draft and open your default email application addressed to <strong>${SITE.email}</strong> so you retain full control before sending.</p>
        </div>

        <div class="invitation-note">
          <small>Direct Email &amp; Coverage</small>
          <p>Prefer writing directly? Email <a class="btn-inline" href="mailto:${SITE.email}">${SITE.email} ${ARROW_UP_RIGHT}</a> — working remotely across ${SITE.markets}.</p>
        </div>
      </div>

      <div class="enquiry-panel reveal">
        <div class="enquiry-panel-head">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">PROJECT BRIEF</span>
            <h3 class="display-md" style="margin-top:4px;">Discuss a project</h3>
          </div>
          <span class="required-legend"><span aria-hidden="true">*</span> Required fields</span>
        </div>

        <div class="prompt-chips-wrap" aria-label="Quick topic starters">
          <span class="prompt-chips-label">Need a starting point? Click a common goal to pre-fill:</span>
          <div class="prompt-chips">
            <button type="button" class="prompt-chip" data-project-prompt="We have failing or brittle data pipelines that need stabilising and automated validation checks." data-prompt-service="Data Engineering">Unstable pipelines</button>
            <button type="button" class="prompt-chip" data-project-prompt="Our leadership and finance reports still depend on manual spreadsheet exports and need clean KPI dashboards." data-prompt-service="Business Intelligence & Analytics">Executive BI &amp; KPIs</button>
            <button type="button" class="prompt-chip" data-project-prompt="We want to assess feasibility and data readiness for a practical predictive model or AI workflow." data-prompt-service="AI & Machine Learning">Applied AI / ML</button>
            <button type="button" class="prompt-chip" data-project-prompt="We need a data architecture review and delivery roadmap before modernising our stack." data-prompt-service="Data Strategy & Consulting">Architecture review</button>
          </div>
        </div>

        <form id="project-enquiry-form" novalidate>
          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-name">Full name <span class="req-star" aria-hidden="true">*</span></label>
              <input id="enquiry-name" name="fullName" type="text" autocomplete="name" required aria-required="true" aria-describedby="enquiry-name-error" placeholder="Your full name">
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
              <input id="enquiry-company" name="company" type="text" autocomplete="organization" placeholder="Organisation name">
            </div>

            <div class="form-field">
              <label for="enquiry-job-title">Job title <span class="opt-label">(optional)</span></label>
              <input id="enquiry-job-title" name="jobTitle" type="text" autocomplete="organization-title" placeholder="Your role">
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-service">Primary area of need <span class="req-star" aria-hidden="true">*</span></label>
              <select id="enquiry-service" name="service" required aria-required="true" aria-describedby="enquiry-service-error">
                <option value="">Select a capability or option</option>
                <option value="Data Engineering">Data Engineering</option>
                <option value="Business Intelligence & Analytics">Business Intelligence &amp; Analytics</option>
                <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                <option value="Data Strategy & Consulting">Data Strategy &amp; Consulting</option>
                <option value="Assessment or Delivery Partnership">Assessment or Delivery Partnership</option>
                <option value="Other enquiry">Other enquiry</option>
              </select>
              <span class="field-error" id="enquiry-service-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="enquiry-contact-method">Preferred follow-up <span class="opt-label">(optional)</span></label>
              <select id="enquiry-contact-method" name="contactMethod">
                <option value="">No preference</option>
                <option value="Email">Email reply</option>
                <option value="Video call">Exploratory video call</option>
              </select>
            </div>
          </div>

          <div class="form-field">
            <label for="enquiry-description">Describe your project or challenge <span class="req-star" aria-hidden="true">*</span></label>
            <textarea id="enquiry-description" name="projectDescription" rows="4" required aria-required="true" aria-describedby="enquiry-description-hint enquiry-description-error" placeholder="Example: current data sources, reporting or pipeline bottlenecks, and what outcome you are aiming for."></textarea>
            <span class="field-hint" id="enquiry-description-hint">Share your main systems and goal — no credentials or sensitive data needed.</span>
            <span class="field-error" id="enquiry-description-error" role="alert"></span>
          </div>

          <div class="checkbox-field">
            <input id="enquiry-consent" name="consent" type="checkbox" required aria-required="true" aria-describedby="enquiry-consent-error">
            <label for="enquiry-consent">I understand these details will be used only to prepare and respond to my email enquiry. <span class="req-star" aria-hidden="true">*</span></label>
          </div>
          <span class="field-error" id="enquiry-consent-error" role="alert" style="display:block;margin:-10px 0 14px;"></span>

          <div class="form-submit-row">
            <button type="submit" class="btn btn-primary" id="enquiry-submit-btn" data-magnetic>Discuss a project — Prepare Email ${ARROW_UP_RIGHT}</button>
            <span class="form-status-note" id="enquiry-form-status" role="status" aria-live="polite"></span>
          </div>
        </form>

        <div class="enquiry-handoff-box" id="enquiry-prepared" hidden aria-live="polite">
          <span class="mono-index" style="color:var(--accent-mint);">READY FOR EMAIL SUBMISSION</span>
          <h4 style="margin-top:6px;font-size:18px;">Review and send your prepared enquiry</h4>
          <p style="margin:6px 0 0;font-size:14px;color:var(--ink-secondary);">Your default email client has been triggered with this structured brief addressed to <strong>${SITE.email}</strong>. Because this static website does not run a background mail server, your message is delivered when you press send in your email app — or copy the formatted text below to paste into webmail.</p>
          <pre id="enquiry-prepared-text"></pre>
          <div class="btn-group">
            <a class="btn btn-primary" id="enquiry-mailto-link" href="mailto:${SITE.email}">Open Email Client Again ${ARROW_UP_RIGHT}</a>
            <button type="button" class="btn btn-secondary" id="enquiry-copy-btn">Copy Brief Text</button>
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
      "Sushil Consulting provides data engineering, business intelligence, applied AI and data strategy consulting to help businesses turn fragmented data into dependable decisions.",
    url: `${normalizedBase}/`,
    founder: {
      "@type": "Person",
      name: SITE.founder
    },
    email: SITE.email
  };
  const headExtra = `<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>`;

  return renderSinglePage({
    title: "Sushil Consulting | Data Engineering, Analytics & Practical AI Consulting",
    description:
      "Sushil Consulting helps businesses unify fragmented data, build dependable pipelines, deliver executive BI dashboards and apply practical AI.",
    bodyContent,
    siteUrl,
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
    <h1>Return to our <em>consulting homepage.</em></h1>
    <p>Everything about Sushil Consulting — our capabilities, engagement process, technical stack, FAQs and contact — is available on the main website.</p>
    <a class="btn" id="home-link" href="./index.html">Explore Sushil Consulting ${ARROW_UP_RIGHT}</a>
  </main>
  <script>
    (function () {
      var link = document.getElementById("home-link");
      if (!link) return;
      var parts = window.location.pathname.split("/").filter(Boolean);
      link.setAttribute("href", parts[0] === "sushilconsulting" ? "/sushilconsulting/" : "/");
    })();
  </script>
</body>
</html>
`;
}
