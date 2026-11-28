import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

export function buildHomePage(siteUrl = SITE.baseUrl) {
  const firstProblem = SITE.problems[0];
  const firstTech = SITE.techGroups[0];
  const firstStep = SITE.processSteps[0];

  const bodyContent = `
  <!-- 1A. HERO -->
  <section class="hero-opening" data-section-id="top" data-section-label="Overview">
    <div class="container hero-layout">
      <div class="hero-copy">
        <span class="eyebrow">Sushil Consulting · Data Engineering &amp; Analytics</span>
        <h1 class="display-xl">Make your data <span class="serif-accent">work harder.</span></h1>
        <p class="lead">Businesses generate information across applications, platforms and operational systems. But disconnected systems, unreliable pipelines and fragmented reporting make it difficult to use that information effectively.</p>
        <p class="hero-copy-sub">Sushil Consulting helps businesses connect their data, strengthen their infrastructure and turn information into reliable business intelligence.</p>

        <ul class="hero-capabilities" aria-label="Core capabilities">
          <li>Build reliable data pipelines.</li>
          <li>Create connected data ecosystems.</li>
          <li>Turn information into actionable insights.</li>
        </ul>

        <div class="btn-group">
          <a class="btn btn-primary" href="#contact">Let's talk about your data ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="#what-we-do">Explore what we do</a>
        </div>
      </div>

      <div class="eco-stage" data-hero-stage>
        <div class="eco-stage-bar">
          <div class="eco-status">
            <span class="eco-dot" aria-hidden="true"></span>
            <span>Interactive Data Ecosystem</span>
          </div>
          <span class="mono-index" style="color:var(--muted-grey);">HOVER OR TAP NODES</span>
        </div>

        <div class="eco-canvas">
          <svg viewBox="0 0 540 162" fill="none" role="img" aria-label="Connected data ecosystem diagram">
            <rect x="8" y="14" width="116" height="34" rx="8" fill="#ffffff" stroke="rgba(41,41,54,0.16)"/>
            <text x="20" y="35" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">OPERATIONS</text>

            <rect x="8" y="64" width="116" height="34" rx="8" fill="#ffffff" stroke="rgba(41,41,54,0.16)"/>
            <text x="20" y="85" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">CRM &amp; FINANCE</text>

            <rect x="8" y="114" width="116" height="34" rx="8" fill="#ffffff" stroke="rgba(41,41,54,0.16)"/>
            <text x="20" y="135" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">APPLICATIONS</text>

            <path d="M124 31 C170 31, 170 81, 212 81" stroke="#5a46a8" stroke-width="1.8" class="stream-line"/>
            <path d="M124 81 L212 81" stroke="#2f6599" stroke-width="1.8" class="stream-line"/>
            <path d="M124 131 C170 131, 170 81, 212 81" stroke="#216e54" stroke-width="1.8" class="stream-line"/>

            <rect x="212" y="35" width="136" height="92" rx="12" fill="#eae4fc" stroke="#5a46a8" stroke-width="1.4"/>
            <text x="228" y="59" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">PIPELINE CORE</text>
            <text x="228" y="81" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Validated Data</text>
            <rect x="228" y="95" width="104" height="16" rx="8" fill="#d8efe5"/>
            <text x="237" y="106" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">QA CHECKS: ON</text>

            <path d="M348 81 C382 81, 382 47, 412 47" stroke="#5a46a8" stroke-width="1.8" class="stream-line"/>
            <path d="M348 81 C382 81, 382 115, 412 115" stroke="#216e54" stroke-width="1.8" class="stream-line"/>

            <rect x="412" y="20" width="120" height="52" rx="10" fill="#d9eaf7" stroke="#2f6599" stroke-opacity="0.32"/>
            <text x="424" y="41" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">FOUNDATION</text>
            <text x="424" y="58" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Connected Layer</text>

            <rect x="412" y="89" width="120" height="52" rx="10" fill="#d8efe5" stroke="#216e54" stroke-opacity="0.32"/>
            <text x="424" y="110" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">INTELLIGENCE</text>
            <text x="424" y="127" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Actionable BI</text>
          </svg>

          <div class="eco-nodes">
            <button type="button" class="eco-node-btn eco-node-btn--lilac is-active" data-hero-node="sources">
              <span>01 · Connect</span>
              <strong>Data Ecosystems</strong>
            </button>
            <button type="button" class="eco-node-btn eco-node-btn--blue" data-hero-node="foundation">
              <span>02 · Strengthen</span>
              <strong>Reliable Pipelines</strong>
            </button>
            <button type="button" class="eco-node-btn eco-node-btn--mint" data-hero-node="decisions">
              <span>03 · Act</span>
              <strong>Actionable BI</strong>
            </button>
          </div>
        </div>

        <div class="eco-inspector" aria-live="polite">
          <div>
            <small data-hero-label>01 · CONNECTED ECOSYSTEMS</small>
            <strong data-hero-title>Bring scattered business systems together</strong>
            <p data-hero-desc>Connect applications, spreadsheets and operational databases into one consistent foundation.</p>
          </div>
          <div class="eco-bars" aria-hidden="true">
            <div class="eco-bar-row"><span>SYNC</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-1 style="width:88%;background:#5a46a8;"></div></div></div>
            <div class="eco-bar-row"><span>QUALITY</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-2 style="width:94%;background:#2f6599;"></div></div></div>
            <div class="eco-bar-row"><span>INSIGHT</span><div class="eco-bar-track"><div class="eco-bar-fill" data-bar-3 style="width:91%;background:#216e54;"></div></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 1B. THE PROBLEMS WE SOLVE -->
  <section class="section problem-section" id="problems" data-section-id="what-we-do" data-section-label="Problems We Solve" data-problem-story>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">The Problems We Solve</span>
          <h2 class="display-lg">Your business has data. Does your data work for your business?</h2>
          <p class="lead">Select a challenge to see what it looks like in day-to-day operations, why it matters and how Sushil Consulting helps resolve it.</p>
        </div>
      </div>

      <div class="problem-split">
        <div class="challenge-steps reveal" role="tablist" aria-label="Common business data challenges">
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
              <button type="button" data-eco-view="fragmented" aria-pressed="true">Fragmented</button>
              <button type="button" data-eco-view="connected" aria-pressed="false">Connected</button>
            </div>
          </div>

          <div class="problem-svg-box">
            <svg data-svg-fragmented viewBox="0 0 460 146" fill="none" role="img" aria-label="Fragmented data silos with manual exports and inconsistent outputs">
              <rect x="12" y="14" width="96" height="32" rx="7" fill="#faf9f6" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="34" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM A</text>
              <rect x="12" y="57" width="96" height="32" rx="7" fill="#faf9f6" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="77" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM B</text>
              <rect x="12" y="100" width="96" height="32" rx="7" fill="#faf9f6" stroke="rgba(41,41,54,0.2)"/>
              <text x="26" y="120" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SHEETS</text>
              <path d="M108 30 L184 50 M108 73 L184 62 M108 116 L184 102" stroke="#8c3f61" stroke-width="1.6" stroke-dasharray="4 4"/>
              <rect x="184" y="24" width="118" height="44" rx="8" fill="#fcf1f6" stroke="#8c3f61" stroke-opacity="0.4"/>
              <text x="198" y="43" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">MANUAL WORK</text>
              <text x="198" y="58" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">CSV Assembly</text>
              <rect x="184" y="78" width="118" height="44" rx="8" fill="#fcf1f6" stroke="#8c3f61" stroke-opacity="0.4"/>
              <text x="198" y="97" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">NO CHECKS</text>
              <text x="198" y="112" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Fragile Logic</text>
              <path d="M302 46 L348 46 M302 100 L348 100" stroke="#8c3f61" stroke-width="1.5" stroke-dasharray="3 3"/>
              <rect x="348" y="20" width="100" height="106" rx="9" fill="#faf9f6" stroke="rgba(41,41,54,0.2)"/>
              <text x="362" y="45" fill="#8c3f61" font-family="JetBrains Mono, monospace" font-size="9">CONFLICT</text>
              <text x="362" y="67" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Report V1</text>
              <text x="362" y="89" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Report V2?</text>
              <text x="362" y="112" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">DELAYED</text>
            </svg>

            <svg data-svg-connected style="display:none" viewBox="0 0 460 146" fill="none" role="img" aria-label="Organised data ecosystem with automated pipelines and consistent reporting">
              <rect x="12" y="14" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.4"/>
              <text x="26" y="34" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM A</text>
              <rect x="12" y="57" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.4"/>
              <text x="26" y="77" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SYSTEM B</text>
              <rect x="12" y="100" width="94" height="32" rx="7" fill="#eff6fc" stroke="#2f6599" stroke-opacity="0.4"/>
              <text x="26" y="120" fill="#292936" font-family="JetBrains Mono, monospace" font-size="10">SHEETS</text>
              <path d="M106 30 C144 30, 144 73, 180 73 M106 73 L180 73 M106 116 C144 116, 144 73, 180 73" stroke="#5a46a8" stroke-width="1.8" class="stream-line"/>
              <rect x="180" y="24" width="128" height="98" rx="11" fill="#eae4fc" stroke="#5a46a8" stroke-width="1.4"/>
              <text x="195" y="48" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">UNIFIED CORE</text>
              <text x="195" y="71" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Validated Data</text>
              <text x="195" y="94" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9">QA GATES: PASS</text>
              <text x="195" y="110" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="9">LINEAGE: CLEAR</text>
              <path d="M308 73 H348" stroke="#216e54" stroke-width="1.8" class="stream-line"/>
              <rect x="348" y="24" width="100" height="98" rx="11" fill="#d8efe5" stroke="#216e54" stroke-opacity="0.45"/>
              <text x="362" y="48" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">RELIABLE BI</text>
              <text x="362" y="71" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Shared KPIs</text>
              <text x="362" y="94" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="11">Automated</text>
              <text x="362" y="110" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9">ON SCHEDULE</text>
            </svg>
          </div>

          <div class="problem-dimensions">
            <div class="problem-dim-card">
              <small>What it looks like in a real business</small>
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
              <small>How Sushil Consulting can help</small>
              <p data-prob-help>${firstProblem.howWeHelp}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 1C. SERVICES WITH REAL DEPTH -->
  <section class="section services-section" id="what-we-do" data-section-id="what-we-do" data-section-label="Services">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Core Services</span>
          <h2 class="display-lg">We turn complexity <span class="serif-accent">into clarity.</span></h2>
          <p class="lead">Three focused service offerings — each structured around what it includes, when it is useful and what tangible deliverables your team receives.</p>
        </div>
      </div>

      <div class="service-deep-list">
        ${SITE.services
          .map(
            (svc) => `
        <article class="service-deep-card service-deep-card--${svc.tone} reveal" id="${svc.id}">
          <div class="service-deep-header">
            <div>
              <span class="mono-index" style="color:var(--accent-violet);">${svc.num} · SERVICE OFFERING</span>
              <h3>${svc.title}</h3>
              <p>${svc.description}</p>
            </div>
            <div class="service-cap-grid" aria-label="${svc.title} capabilities">
              ${svc.capabilities.map((cap) => `<span class="service-cap-pill">${cap}</span>`).join("")}
            </div>
          </div>

          <div class="service-deep-columns">
            <div class="service-subpanel">
              <h4>${svc.situationsTitle || "Common Situations Where This Helps"}</h4>
              <ul>
                ${svc.situations.map((s) => `<li>${s}</li>`).join("")}
              </ul>
            </div>
            <div class="service-subpanel">
              <h4>${svc.deliverablesTitle || "Potential Deliverables"}</h4>
              <ul>
                ${svc.deliverables.map((d) => `<li>${d}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="service-deep-footer">
            <span style="font-size:13px;color:var(--muted-grey);">Scope and deliverables are agreed transparently around your environment.</span>
            <a class="btn btn-primary" href="#contact" data-prefill-service="${svc.formValue}">Discuss ${svc.title} ${ARROW_UP_RIGHT}</a>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- ILLUSTRATIVE PRODUCT DASHBOARD -->
  <section class="section dashboard-section" id="outcomes" data-section-id="what-we-do" data-section-label="Product Demo" data-product-demo>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Illustrative Product Demonstration</span>
          <h2 class="display-lg">From fragmented information to decisions you can trust.</h2>
          <p class="lead">An interactive illustration of the pipeline monitoring, data quality visibility and KPI reporting that structured engineering enables. All values shown are locally defined sample data.</p>
        </div>
        <span class="tag tag--blue">Illustrative Demo · Sample Data</span>
      </div>

      <div class="product-shell reveal">
        <div class="product-topbar">
          <div class="product-tabs" role="tablist" aria-label="Dashboard focus areas">
            <button type="button" class="product-tab-btn" role="tab" aria-selected="true" data-demo-tab="health">Pipeline Health</button>
            <button type="button" class="product-tab-btn" role="tab" aria-selected="false" data-demo-tab="quality">Data Quality</button>
            <button type="button" class="product-tab-btn" role="tab" aria-selected="false" data-demo-tab="performance">Business Performance</button>
            <button type="button" class="product-tab-btn" role="tab" aria-selected="false" data-demo-tab="automation">Reporting Automation</button>
          </div>

          <div class="product-views" role="group" aria-label="View comparison mode">
            <button type="button" class="product-view-btn" aria-pressed="true" data-demo-view="snapshot">Current View</button>
            <button type="button" class="product-view-btn" aria-pressed="false" data-demo-view="compare">Before vs After</button>
          </div>
        </div>

        <div class="source-strip">
          <div class="source-status-item"><small>Connected Sources</small><strong data-demo-k1>4 / 4</strong><span data-demo-s1>ERP, CRM, Billing, Ops (Sample)</span></div>
          <div class="source-status-item"><small>Quality Checks</small><strong data-demo-k2>98.6%</strong><span data-demo-s2>Schema &amp; completeness gates</span></div>
          <div class="source-status-item"><small>Sync Cadence</small><strong data-demo-k3>Scheduled</strong><span data-demo-s3>Automated daily &amp; hourly runs</span></div>
          <div class="source-status-item"><small>Reporting State</small><strong data-demo-k4>Aligned</strong><span data-demo-s4>Single KPI layer across teams</span></div>
        </div>

        <div class="dashboard-body">
          <div class="chart-stage">
            <div class="chart-head">
              <div>
                <strong data-demo-chart-title style="font-size:16px;">Illustrative Pipeline Reliability Trend</strong>
                <div style="font-size:12px;color:var(--muted-grey);">Hover or tap any bar to inspect details</div>
              </div>
              <div class="chart-tooltip" data-demo-tooltip aria-live="polite">Sample P6 · 96% scheduled run consistency</div>
            </div>

            <div class="bars-grid">
              <div class="bar-col"><button type="button" class="bar-btn" style="height:54%" data-demo-bar="0" aria-label="Sample period 1"></button><span class="bar-lbl">P1</span></div>
              <div class="bar-col"><button type="button" class="bar-btn" style="height:63%" data-demo-bar="1" aria-label="Sample period 2"></button><span class="bar-lbl">P2</span></div>
              <div class="bar-col"><button type="button" class="bar-btn" style="height:74%" data-demo-bar="2" aria-label="Sample period 3"></button><span class="bar-lbl">P3</span></div>
              <div class="bar-col"><button type="button" class="bar-btn" style="height:83%" data-demo-bar="3" aria-label="Sample period 4"></button><span class="bar-lbl">P4</span></div>
              <div class="bar-col"><button type="button" class="bar-btn" style="height:91%" data-demo-bar="4" aria-label="Sample period 5"></button><span class="bar-lbl">P5</span></div>
              <div class="bar-col"><button type="button" class="bar-btn is-active" style="height:96%" data-demo-bar="5" aria-label="Sample period 6"></button><span class="bar-lbl">P6</span></div>
            </div>
          </div>

          <aside class="insight-rail">
            <span class="mono-index" style="color:var(--accent-violet);">WHAT THIS ENABLES</span>
            <div class="insight-block" style="background:var(--surface-blush-tint);"><small>Without Foundation</small><strong data-demo-before>Manual CSV exports &amp; conflicting reports</strong></div>
            <div class="insight-block" style="background:var(--surface-mint-tint);"><small>With Connected Layer</small><strong data-demo-after>Validated warehouse &amp; automated BI</strong></div>
            <div class="insight-block"><small>Decision Benefit</small><strong data-demo-benefit>Leaders act on trusted metrics immediately</strong></div>
          </aside>
        </div>

        <div class="demo-footnote">
          <span>DEMONSTRATION ONLY · LOCALLY DEFINED ILLUSTRATIVE DATA</span>
          <span>NOT REAL CLIENT METRICS OR LIVE TELEMETRY</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. PRACTICAL USE-CASE LIBRARY -->
  <section class="section usecases-section" id="use-cases" data-section-id="what-we-do" data-section-label="Use Cases">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Practical Use-Case Library</span>
          <h2 class="display-lg">Where better data makes a difference.</h2>
          <p class="lead">Examples of how structured data engineering and reporting apply across different business contexts. These are illustrative use cases, not completed client projects.</p>
        </div>
        <span class="tag tag--lavender">Illustrative Use Cases · Not Client Projects</span>
      </div>

      <div class="usecase-grid">
        ${SITE.useCases
          .map(
            (uc, i) => `
        <article class="usecase-card usecase-card--${uc.tone} reveal">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">ILLUSTRATIVE USE CASE 0${i + 1}</span>
            <h3 style="margin-top:8px;">${uc.sector}</h3>
          </div>
          <ul class="usecase-examples">
            ${uc.examples.map((ex) => `<li>${ex}</li>`).join("")}
          </ul>
          <div class="usecase-meta-grid">
            <div class="usecase-meta-item"><small>Business Context</small><p>${uc.context}</p></div>
            <div class="usecase-meta-item"><small>Data Challenge</small><p>${uc.challenge}</p></div>
            <div class="usecase-meta-item"><small>Technical Approach</small><p>${uc.approach}</p></div>
            <div class="usecase-meta-item"><small>Expected Benefit</small><p>${uc.benefit}</p></div>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 3. TECHNOLOGIES IN HUMAN LANGUAGE -->
  <section class="section tech-human-section" id="technologies" data-section-id="what-we-do" data-section-label="Technologies" data-tech-explorer>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Technology in Plain English</span>
          <h2 class="display-lg">The right tools for the right problem.</h2>
          <p class="lead">Technology is chosen around the problem, your team's capabilities and existing platforms. Not every tool is needed for every project.</p>
        </div>
      </div>

      <div class="tech-interactive-grid reveal">
        <div class="tech-group-tabs" role="tablist" aria-label="Technology purpose groups">
          ${SITE.techGroups
            .map(
              (grp, i) => `
          <button type="button" class="tech-group-btn" role="tab" aria-selected="${i === 0}" data-tech-key="${grp.key}">
            <strong>${grp.title}</strong>
            <span>${grp.tools.join(" · ")}</span>
          </button>`
            )
            .join("")}
        </div>

        <div class="tech-detail-stage" aria-live="polite">
          <span class="mono-index" style="color:var(--accent-violet);">ROLE IN YOUR DATA STACK</span>
          <h3 class="display-md" style="margin-top:8px;" data-tech-title>${firstTech.title}</h3>
          <p class="lead" style="margin-top:12px;" data-tech-role>${firstTech.role}</p>
          <div class="tech-tool-badges" data-tech-badges>
            ${firstTech.tools.map((t) => `<span class="tech-tool-badge">${t}</span>`).join("")}
          </div>
          <p style="margin:20px 0 0;font-size:13px;color:var(--muted-grey);">Listed tools represent areas of hands-on professional capability, not official vendor partnerships or certifications.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4 & 5. DETAILED 5-STEP ENGAGEMENT PROCESS & ENGAGEMENT MODELS -->
  <section class="section journey-section" id="how-we-work" data-section-id="how-we-work" data-section-label="How We Work" data-journey>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Engagement Process</span>
          <h2 class="display-lg">From the first conversation to a working solution.</h2>
          <p class="lead">Five transparent steps from initial discovery through validation and handover — designed to keep scope, responsibilities and outcomes clear.</p>
        </div>
      </div>

      <div class="process-5-rail reveal" role="tablist" aria-label="Five-step engagement process">
        ${SITE.processSteps
          .map(
            (st, i) => `
        <button type="button" class="journey-step-btn" role="tab" aria-selected="${i === 0}" data-journey-step="${st.num}">
          <span class="journey-step-num">${st.num}</span>
          <strong>${st.title}</strong>
          <small>${st.summary}</small>
        </button>`
          )
          .join("")}
      </div>

      <div class="process-detail-split reveal">
        <div class="process-active-card" aria-live="polite">
          <span class="mono-index" style="color:var(--accent-violet);" data-j-kicker>STEP ${firstStep.num} · ${firstStep.title.toUpperCase()}</span>
          <h3 class="display-md" style="margin-top:8px;" data-j-title>${firstStep.summary}</h3>
          <p style="margin-top:12px;color:var(--ink-secondary);" data-j-details>${firstStep.details}</p>
          <div style="margin-top:18px;padding:14px 16px;border-radius:var(--radius-sm);background:var(--surface-mint-tint);border:1px solid rgba(33,110,84,0.22);">
            <span class="mono-index" style="color:var(--accent-mint);font-size:10px;">STEP OUTPUT</span>
            <p style="margin:4px 0 0;font-weight:600;" data-j-output>${firstStep.output}</p>
          </div>
        </div>

        <aside class="prep-checklist-card">
          <span class="mono-index" style="color:var(--accent-violet);">BEFORE WE SPEAK</span>
          <h3 style="margin-top:8px;font-size:20px;">What to prepare before your first conversation</h3>
          <ul>
            <li>A short description of the business challenge or bottleneck.</li>
            <li>An overview of the key systems, platforms or spreadsheets involved.</li>
            <li>What a useful outcome would look like for your team.</li>
            <li>Any relevant operational constraints or target timelines.</li>
          </ul>
          <p style="margin:14px 0 0;font-size:13px;color:var(--muted-grey);">There is no need to share sensitive data, credentials or confidential records during an initial discussion.</p>
        </aside>
      </div>

      <!-- 5. ENGAGEMENT MODELS -->
      <div style="margin-top:52px;" id="engagement-models">
        <div class="reveal" style="max-width:700px;">
          <span class="eyebrow">Engagement Models</span>
          <h3 class="display-md" style="margin-top:10px;">Flexible ways to work together.</h3>
          <p style="margin-top:10px;color:var(--ink-secondary);">Scope, pricing, timelines and deliverables are discussed and agreed transparently based on your actual requirements.</p>
        </div>

        <div class="models-grid">
          ${SITE.engagementModels
            .map(
              (m) => `
          <article class="model-card model-card--${m.tone} reveal">
            <span class="mono-index" style="color:var(--accent-violet);">${m.num} · MODEL</span>
            <h3>${m.title}</h3>
            <p style="font-weight:600;color:var(--deep-charcoal);">${m.forWho}</p>
            <p>${m.description}</p>
          </article>`
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>

  <!-- 7. FOUNDER CREDIBILITY & EXPERIENCE -->
  <section class="section credibility-section" id="experience" data-section-id="experience" data-section-label="Experience">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Founder &amp; Background</span>
          <h2 class="display-lg">Experience that goes beyond the tools.</h2>
          <p class="lead">Sushil Consulting is led directly by founder Tarun Tiwari — combining practical data engineering execution with exposure to complex enterprise and analytics environments.</p>
        </div>
      </div>

      <div class="founder-intro-grid">
        <aside class="founder-card reveal">
          <div class="founder-monogram" aria-hidden="true">TT</div>
          <h3>Tarun Tiwari</h3>
          <span class="mono-index">Founder · Data &amp; Analytics Professional</span>
          <ul class="founder-facts">
            <li><span>Professional Experience</span><strong>3+ Years</strong></li>
            <li><span>Prior Organisations</span><strong>ProcDNA · Deloitte · Sanofi</strong></li>
            <li><span>Primary Markets</span><strong>US · UK · Europe</strong></li>
          </ul>
          <p style="margin:16px 0 0;font-size:12px;color:var(--ink-secondary);">Previous employment reflects Tarun Tiwari's individual professional background and is distinct from Sushil Consulting client engagements. No endorsement by prior employers is implied.</p>
        </aside>

        <div class="reveal">
          <span class="tag tag--lavender">Areas of Prior Professional Exposure</span>
          <div class="founder-exp-grid">
            <div class="founder-exp-box">
              <h4>Data engineering &amp; ETL workflows</h4>
              <p>Designing and maintaining ingestion, transformation, SQL/PySpark processing and automated data quality controls.</p>
            </div>
            <div class="founder-exp-box">
              <h4>Healthcare &amp; life sciences data</h4>
              <p>Working within complex pharmaceutical and healthcare data environments requiring careful lineage and reconciliation.</p>
            </div>
            <div class="founder-exp-box">
              <h4>Enterprise data integrations</h4>
              <p>Experience supporting Workday-related integrations, cloud data pipelines and structured operational workflows.</p>
            </div>
            <div class="founder-exp-box">
              <h4>Analytics &amp; reporting</h4>
              <p>Translating operational data into KPI frameworks, reconciled reporting layers and decision-focused BI views.</p>
            </div>
            <div class="founder-exp-box">
              <h4>Data governance &amp; security</h4>
              <p>Contributing to Visier security model reviews, role and group governance, access management and go-live readiness.</p>
            </div>
            <div class="founder-exp-box">
              <h4>Network analytics &amp; insights</h4>
              <p>Applying network centrality techniques across healthcare professional networks and key opinion leader relationships.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. INSIGHTS: THINKING BEYOND THE DASHBOARD -->
  <section class="section insights-section" id="insights" data-section-id="faq" data-section-label="Insights">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Knowledge Library</span>
          <h2 class="display-lg">Thinking beyond the dashboard.</h2>
          <p class="lead">Practical perspectives on data quality, pipelines, KPIs and cloud platforms — expand any topic below to read the full note.</p>
        </div>
      </div>

      <div class="insights-accordion reveal" data-accordion-group>
        ${SITE.insights
          .map(
            (art, idx) => `
        <article class="insight-panel">
          <button type="button" class="insight-trigger" aria-expanded="false" aria-controls="insight-body-${idx}" data-accordion-trigger>
            <div>
              <span class="tag tag--lavender">${art.category}</span>
              <h3>${art.title}</h3>
              <p>${art.summary}</p>
            </div>
            <span class="mono-index" style="color:var(--accent-violet);padding-top:4px;" data-accordion-sign>+</span>
          </button>
          <div class="insight-body" id="insight-body-${idx}" hidden>
            <p>${art.body}</p>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 6. MEANINGFUL FAQ SECTION -->
  <section class="section faq-section" id="faq" data-section-id="faq" data-section-label="FAQ">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Frequently Asked Questions</span>
          <h2 class="display-lg">Clear answers before you reach out.</h2>
          <p class="lead">Straightforward answers on how we work, who we help and what to expect from an initial conversation.</p>
        </div>
      </div>

      <div class="faq-list reveal" data-accordion-group>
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

  <!-- 9. FINAL INVITATION & FUNCTIONAL MAILTO CONTACT FORM -->
  <section class="section invitation-section" id="contact" data-section-id="contact" data-section-label="Contact">
    <div class="container invitation-grid">
      <div class="reveal">
        <span class="eyebrow">Start a Conversation</span>
        <h2 class="display-lg" style="margin-top:12px;">Let's make your data work <span class="serif-accent">for you.</span></h2>
        <p class="lead" style="margin-top:16px;">Whether you're fixing an existing data pipeline, improving reporting or looking for a dependable delivery partner, let's start with a conversation.</p>

        <div class="invitation-note">
          <small>Direct Email</small>
          <p>You can write directly anytime at <a class="btn-inline" href="mailto:${SITE.email}">${SITE.email} ${ARROW_UP_RIGHT}</a></p>
        </div>

        <div class="invitation-note">
          <small>How This Form Works</small>
          <p>Submitting validates your enquiry locally and opens your default email client with a pre-filled message addressed to ${SITE.email} so you can review and send it directly.</p>
        </div>
      </div>

      <div class="enquiry-panel reveal">
        <span class="mono-index" style="color:var(--accent-violet);">PROJECT ENQUIRY</span>
        <h3 class="display-md" style="margin-top:6px;margin-bottom:20px;">Tell us about your requirement</h3>

        <form id="project-enquiry-form" novalidate>
          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-name">Full name <span aria-hidden="true">*</span></label>
              <input id="enquiry-name" name="fullName" type="text" autocomplete="name" required aria-required="true" aria-describedby="enquiry-name-error" placeholder="Your full name">
              <span class="field-error" id="enquiry-name-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="enquiry-email">Work email <span aria-hidden="true">*</span></label>
              <input id="enquiry-email" name="workEmail" type="email" autocomplete="email" required aria-required="true" aria-describedby="enquiry-email-error" placeholder="name@company.com">
              <span class="field-error" id="enquiry-email-error" role="alert"></span>
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-company">Company</label>
              <input id="enquiry-company" name="company" type="text" autocomplete="organization" placeholder="Organisation (optional)">
            </div>

            <div class="form-field">
              <label for="enquiry-job-title">Job title</label>
              <input id="enquiry-job-title" name="jobTitle" type="text" autocomplete="organization-title" placeholder="Your role (optional)">
            </div>
          </div>

          <div class="form-row-2">
            <div class="form-field">
              <label for="enquiry-service">What do you need help with? <span aria-hidden="true">*</span></label>
              <select id="enquiry-service" name="service" required aria-required="true" aria-describedby="enquiry-service-error">
                <option value="">Select an option</option>
                <option value="Data Pipeline Rescue">Data Pipeline Rescue</option>
                <option value="Analytics & Reporting">Analytics &amp; Reporting</option>
                <option value="Data Engineering Partnership">Data Engineering Partnership</option>
                <option value="Data Assessment or Advisory">Data Assessment or Advisory</option>
                <option value="Something else">Something else</option>
              </select>
              <span class="field-error" id="enquiry-service-error" role="alert"></span>
            </div>

            <div class="form-field">
              <label for="enquiry-contact-method">Preferred contact method</label>
              <select id="enquiry-contact-method" name="contactMethod">
                <option value="">No preference</option>
                <option value="Email">Email</option>
                <option value="Video call">Video call</option>
              </select>
            </div>
          </div>

          <div class="form-field">
            <label for="enquiry-description">Tell us a little about your requirement <span aria-hidden="true">*</span></label>
            <textarea id="enquiry-description" name="projectDescription" rows="4" required aria-required="true" aria-describedby="enquiry-description-error" placeholder="Describe the challenge, systems involved and what would be helpful."></textarea>
            <span class="field-error" id="enquiry-description-error" role="alert"></span>
          </div>

          <div class="checkbox-field">
            <input id="enquiry-consent" name="consent" type="checkbox" required aria-required="true" aria-describedby="enquiry-consent-error">
            <label for="enquiry-consent">I understand that this information will be used solely to respond to my enquiry via email. <span aria-hidden="true">*</span></label>
          </div>
          <span class="field-error" id="enquiry-consent-error" role="alert" style="display:block;margin:-10px 0 14px;"></span>

          <button type="submit" class="btn btn-primary">Prepare &amp; Open Email ${ARROW_UP_RIGHT}</button>
        </form>

        <div class="enquiry-handoff-box" id="enquiry-prepared" hidden aria-live="polite">
          <span class="mono-index" style="color:var(--accent-violet);">EMAIL APPLICATION HANDOFF</span>
          <h4 style="margin-top:6px;font-size:18px;">Please review and send the pre-filled email</h4>
          <p style="margin:6px 0 0;font-size:14px;color:var(--ink-secondary);">We have opened your default email application with the details below addressed to <strong>${SITE.email}</strong>. Because this website does not transmit messages through a backend server, your enquiry is only delivered once you click send in your email client.</p>
          <pre id="enquiry-prepared-text"></pre>
          <div class="btn-group">
            <a class="btn btn-primary" id="enquiry-mailto-link" href="mailto:${SITE.email}">Open Email Again (${SITE.email}) ${ARROW_UP_RIGHT}</a>
            <button type="button" class="btn btn-secondary" id="enquiry-copy-btn">Copy Email Text</button>
          </div>
          <p id="enquiry-copy-status" style="margin:10px 0 0;font-size:13px;color:var(--accent-violet);" role="status"></p>
        </div>
      </div>
    </div>
  </section>
  `;

  return renderSinglePage({
    title: "Sushil Consulting | Make Your Data Work Harder",
    description:
      "Sushil Consulting helps businesses connect their data, strengthen their pipelines and turn complex information into reliable business intelligence.",
    bodyContent,
    siteUrl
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
    <h1>This page has moved into our <em>single experience.</em></h1>
    <p>Everything about Sushil Consulting — our services, process, use cases, FAQs and contact — is now on one continuous homepage.</p>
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
