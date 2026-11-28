import { PUBLICATION } from "../config/publication.mjs";
import { SITE } from "../data/site.mjs";
import { escapeHtml } from "../lib/substack.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

function renderDataBriefSection(feedData) {
  const articles = Array.isArray(feedData?.articles) ? feedData.articles : [];
  const hasPublished = articles.length > 0;
  const pubUrl = feedData?.publicationUrl || "";
  const subscribeUrl = feedData?.subscribeUrl || "";

  const featuredContent = hasPublished
    ? (() => {
        const lead = articles[0];
        const metaParts = [lead.formattedDate, lead.readingMinutes ? `${lead.readingMinutes} min read` : ""].filter(Boolean);
        return `
        <article class="brief-featured" data-brief-item data-brief-category="${escapeHtml(lead.category)}">
          <div class="brief-cover-frame">
            ${
              lead.coverImage
                ? `<img src="${escapeHtml(lead.coverImage)}" alt="Cover image for ${escapeHtml(lead.title)}" loading="lazy">`
                : `<div class="brief-cover-fallback"><span class="tag tag--lavender">${escapeHtml(lead.categoryLabel)}</span><strong>${escapeHtml(lead.title)}</strong><span class="mono-index" style="color:var(--accent-violet);">THE DATA BRIEF · FEATURED</span></div>`
            }
          </div>
          <div>
            <div class="brief-meta-line">
              <span class="tag tag--lavender">${escapeHtml(lead.categoryLabel)}</span>
              ${metaParts.map((m) => `<span>${escapeHtml(m)}</span>`).join("<span>·</span>")}
            </div>
            <h3 class="display-md" style="margin-top:12px;">${escapeHtml(lead.title)}</h3>
            <p style="margin-top:12px;color:var(--ink-secondary);">${escapeHtml(lead.excerpt)}</p>
            <div class="brief-article-actions" style="margin-top:20px;">
              <a class="btn btn-primary" href="${escapeHtml(lead.url)}" target="_blank" rel="noopener noreferrer">Read article on Substack ${ARROW_UP_RIGHT}</a>
            </div>
          </div>
        </article>`;
      })()
    : (() => {
        const firstTopic = PUBLICATION.plannedTopics[0];
        return `
        <article class="brief-featured" data-brief-item data-brief-category="${firstTopic.category}">
          <div class="brief-cover-frame">
            <div class="brief-cover-fallback">
              <span class="tag tag--lavender">Editorial Launch · Topic in Focus</span>
              <strong>${escapeHtml(firstTopic.title)}</strong>
              <span class="mono-index" style="color:var(--accent-violet);">PLANNED TOPIC 01 · NOT YET PUBLISHED</span>
            </div>
          </div>
          <div>
            <div class="brief-meta-line">
              <span class="tag tag--blue">${escapeHtml(firstTopic.categoryLabel)}</span>
              <span>Planned Editorial Topic</span>
            </div>
            <h3 class="display-md" style="margin-top:12px;">${escapeHtml(firstTopic.title)}</h3>
            <p style="margin-top:10px;color:var(--ink-secondary);">${escapeHtml(firstTopic.summary)}</p>
            <div style="margin-top:14px;">
              <button type="button" class="brief-outline-toggle" aria-expanded="false" aria-controls="brief-outline-lead" data-accordion-trigger>
                Preview topic outline <span data-accordion-sign>+</span>
              </button>
              <div class="brief-outline-panel" id="brief-outline-lead" hidden>
                ${escapeHtml(firstTopic.outline)}
              </div>
            </div>
          </div>
        </article>`;
      })();

  const secondaryItems = hasPublished
    ? articles
        .slice(1)
        .map((art, idx) => {
          const isVisual = idx % 3 === 0 && art.coverImage;
          const metaParts = [art.formattedDate, art.readingMinutes ? `${art.readingMinutes} min read` : ""].filter(Boolean);
          return `
          <article class="brief-article-item${isVisual ? " brief-article-item--visual" : ""}" data-brief-item data-brief-category="${escapeHtml(art.category)}">
            ${
              isVisual
                ? `<div class="brief-thumb"><img src="${escapeHtml(art.coverImage)}" alt="Cover image for ${escapeHtml(art.title)}" loading="lazy"></div>`
                : ""
            }
            <div class="brief-article-inner">
              <div class="brief-meta-line">
                <span class="tag tag--lavender">${escapeHtml(art.categoryLabel)}</span>
                ${metaParts.map((m) => `<span>${escapeHtml(m)}</span>`).join("")}
              </div>
              <h3>${escapeHtml(art.title)}</h3>
              <p>${escapeHtml(art.excerpt)}</p>
              <div class="brief-article-actions">
                <a class="btn-inline" href="${escapeHtml(art.url)}" target="_blank" rel="noopener noreferrer">Read article ${ARROW_UP_RIGHT}</a>
              </div>
            </div>
          </article>`;
        })
        .join("")
    : PUBLICATION.plannedTopics
        .slice(1)
        .map((topic, idx) => {
          const panelId = `brief-topic-outline-${idx}`;
          return `
          <article class="brief-article-item" data-brief-item data-brief-category="${topic.category}">
            <div class="brief-article-inner">
              <div class="brief-meta-line">
                <span class="tag">${escapeHtml(topic.categoryLabel)}</span>
                <span>Planned Topic ${topic.num} · Not yet published</span>
              </div>
              <h3>${escapeHtml(topic.title)}</h3>
              <p>${escapeHtml(topic.summary)}</p>
              <div class="brief-article-actions">
                <button type="button" class="brief-outline-toggle" aria-expanded="false" aria-controls="${panelId}" data-accordion-trigger>
                  Preview topic outline <span data-accordion-sign>+</span>
                </button>
              </div>
              <div class="brief-outline-panel" id="${panelId}" hidden>
                ${escapeHtml(topic.outline)}
              </div>
            </div>
          </article>`;
        })
        .join("");

  return `
  <!-- 08. THE DATA BRIEF BY SUSHIL CONSULTING -->
  <section class="section insights-section" id="insights" data-section-id="insights" data-section-label="The Data Brief" data-brief-section>
    <div class="container">
      <div class="brief-masthead reveal">
        <div class="brief-masthead-copy">
          <span class="eyebrow">${escapeHtml(PUBLICATION.name)}</span>
          <h2 class="display-lg">${escapeHtml(PUBLICATION.headline)}</h2>
          <p class="lead">${escapeHtml(PUBLICATION.supportingText)}</p>
        </div>

        <div class="brief-intro-box">
          <p>${escapeHtml(PUBLICATION.introText)}</p>
          <div class="brief-masthead-actions">
            ${
              pubUrl
                ? `<a class="btn btn-primary" href="${escapeHtml(pubUrl)}" target="_blank" rel="noopener noreferrer">View all articles on Substack ${ARROW_UP_RIGHT}</a>`
                : `<span class="tag tag--lavender">Editorial Launch State · Substack Publication Pending</span>`
            }
          </div>
        </div>
      </div>

      <!-- Four Distinct Editorial Categories -->
      <div class="brief-categories-grid reveal" role="group" aria-label="Editorial categories">
        ${PUBLICATION.categories
          .map(
            (cat) => `
        <button type="button" class="brief-cat-card brief-cat-card--${cat.tone}" data-brief-cat-card="${cat.key}" aria-pressed="false">
          <span class="mono-index" style="color:var(--accent-violet);">CATEGORY</span>
          <h3>${escapeHtml(cat.label)}</h3>
          <div class="brief-cat-topics">
            ${cat.topics.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
          </div>
        </button>`
          )
          .join("")}
      </div>

      <!-- Interactive Category Filters -->
      <div class="brief-filter-row reveal">
        <div class="brief-filter-pills" role="group" aria-label="Filter articles and topics by category">
          <button type="button" class="brief-filter-btn" data-brief-filter="all" aria-pressed="true">All (${hasPublished ? articles.length : PUBLICATION.plannedTopics.length})</button>
          ${PUBLICATION.categories
            .map(
              (cat) => `
          <button type="button" class="brief-filter-btn" data-brief-filter="${cat.key}" aria-pressed="false">${escapeHtml(cat.label)}</button>`
            )
            .join("")}
        </div>
        <span class="mono-index" style="color:var(--muted-grey);" data-brief-count>
          ${hasPublished ? `Showing ${articles.length} published ${articles.length === 1 ? "article" : "articles"}` : `Editorial Launch · ${PUBLICATION.plannedTopics.length} planned topics`}
        </span>
      </div>

      ${featuredContent}

      <div class="brief-editorial-grid">
        ${secondaryItems}
      </div>

      <div class="brief-empty-state" data-brief-empty hidden>
        <p style="margin:0;font-weight:600;color:var(--deep-charcoal);">No articles are available in this category yet.</p>
        <p style="margin:6px 0 16px;font-size:14px;color:var(--ink-secondary);">Explore another category or view all upcoming and published perspectives.</p>
        <button type="button" class="btn btn-secondary" data-brief-reset>Show all topics</button>
      </div>

      <!-- Newsletter Subscription Invitation (Substack Direct Handoff) -->
      <div class="brief-subscribe-box reveal">
        <div>
          <span class="eyebrow">Newsletter · Substack</span>
          <h3 class="display-md" style="margin-top:8px;">${escapeHtml(PUBLICATION.subscriptionTitle)}</h3>
          <p style="margin:10px 0 0;color:var(--ink-secondary);max-width:520px;">${escapeHtml(PUBLICATION.subscriptionCopy)}</p>
        </div>
        <div class="brief-subscribe-actions">
          ${
            subscribeUrl
              ? `<a class="btn btn-primary" href="${escapeHtml(subscribeUrl)}" target="_blank" rel="noopener noreferrer" data-magnetic>Subscribe on Substack ${ARROW_UP_RIGHT}</a>
                 <span style="font-size:12px;color:var(--ink-secondary);">Opens the official Substack subscription page for ${escapeHtml(PUBLICATION.name)}.</span>`
              : `<span class="btn btn-secondary" aria-disabled="true" style="cursor:default;">Substack subscription opens at launch</span>
                 <span style="font-size:12px;color:var(--ink-secondary);">Once our Substack URL is configured in <code>src/config/publication.mjs</code>, this button will take you directly to Substack to subscribe.</span>`
          }
        </div>
      </div>

      <p class="brief-disclaimer">Topics explored in The Data Brief span broader technology, data, analytics and security awareness; not every subject represents a currently offered consulting service.</p>
    </div>
  </section>`;
}

export function buildHomePage(siteUrl = SITE.baseUrl, versions = {}, feedData = null) {
  const firstProblem = SITE.problems[0];
  const firstService = SITE.services[0];
  const firstTech = SITE.techGroups[0];
  const firstStep = SITE.processSteps[0];

  const bodyContent = `
  <!-- 01. LIVING INTERACTIVE DATA ECOSYSTEM HERO -->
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
          <a class="btn btn-primary" href="#contact" data-magnetic>Let's talk about your data ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="#what-we-do" data-magnetic>Explore what we do</a>
        </div>
      </div>

      <div class="hero-eco-shell" data-hero-shell>
        <div class="eco-stage-bar">
          <div class="eco-status">
            <span class="eco-dot" aria-hidden="true"></span>
            <span>Living Data Ecosystem</span>
          </div>
          <span class="mono-index" style="color:var(--muted-grey);">HOVER OR TAP ANY NODE</span>
        </div>

        <div class="eco-graph-wrap">
          <svg class="eco-graph-svg" viewBox="0 0 560 212" fill="none" role="img" aria-label="Interactive ecosystem graph showing data flowing from business systems through validation and warehousing into analytics">
            <!-- Base Wires & Animated Data Streams -->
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

            <!-- Source Nodes -->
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

            <!-- Core Pipeline & Quality Gate -->
            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Pipeline and Quality Core node" data-eco-node="pipeline">
              <rect class="node-bg" x="218" y="54" width="134" height="104" rx="14" fill="#eae4fc" stroke="rgba(90,70,168,0.45)"/>
              <text x="233" y="78" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">TRANSFORM + QA</text>
              <text x="233" y="101" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">Pipeline Core</text>
              <rect x="233" y="116" width="104" height="22" rx="7" fill="#d8efe5"/>
              <text x="242" y="130" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">SCHEMA: VERIFIED</text>
            </g>

            <!-- Structured Warehouse & Reporting -->
            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Structured Warehouse node" data-eco-node="warehouse">
              <rect class="node-bg" x="418" y="34" width="134" height="60" rx="12" fill="#d9eaf7" stroke="rgba(47,101,153,0.35)"/>
              <text x="432" y="56" fill="#2f6599" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">FOUNDATION</text>
              <text x="432" y="75" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Structured Layer</text>
            </g>

            <g class="eco-svg-node" tabindex="0" role="button" aria-label="Inspect Decision and BI Reporting node" data-eco-node="analytics">
              <rect class="node-bg" x="418" y="118" width="134" height="60" rx="12" fill="#d8efe5" stroke="rgba(33,110,84,0.35)"/>
              <text x="432" y="140" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">DECISION LAYER</text>
              <text x="432" y="159" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">Actionable BI</text>
            </g>
          </svg>

          <div class="eco-quick-pills" aria-label="Quick node selection">
            <button type="button" class="eco-pill-btn" data-eco-pill="operations" aria-pressed="true">Operations</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="crm" aria-pressed="false">CRM &amp; Finance</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="apps" aria-pressed="false">Cloud &amp; Apps</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="pipeline" aria-pressed="false">Pipeline Core</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="warehouse" aria-pressed="false">Warehouse</button>
            <button type="button" class="eco-pill-btn" data-eco-pill="analytics" aria-pressed="false">Actionable BI</button>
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

  <!-- 02. STICKY PROBLEM-TO-SOLUTION STORYTELLING -->
  <section class="section problem-section" id="problems" data-section-id="what-we-do" data-section-label="Problems We Solve" data-problem-story>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">The Problems We Solve</span>
          <h2 class="display-lg">Your business has data. Does your data work for your business?</h2>
          <p class="lead">Select a challenge to see what is happening underneath, why it hurts decisions and how a connected architecture resolves it.</p>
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
              <button type="button" data-eco-view="fragmented" aria-pressed="true">Before</button>
              <button type="button" data-eco-view="connected" aria-pressed="false">After</button>
            </div>
          </div>

          <div class="problem-svg-box">
            <svg data-svg-fragmented viewBox="0 0 460 144" fill="none" role="img" aria-label="Before state showing fragmented silos and broken reporting flows">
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
              <text x="362" y="47" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">RELIABLE BI</text>
              <text x="362" y="70" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700">Shared KPIs</text>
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
              <small>Why it is a problem</small>
              <p data-prob-matters>${firstProblem.whyMatters}</p>
            </div>
            <div class="problem-dim-card">
              <small>If left unresolved</small>
              <p data-prob-unresolved>${firstProblem.ifUnresolved}</p>
            </div>
            <div class="problem-dim-card problem-dim-card--help">
              <small>How it can be addressed</small>
              <p data-prob-help>${firstProblem.howWeHelp}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 03. INTERACTIVE PRODUCT-STYLE SERVICE EXPLORER -->
  <section class="section services-section" id="what-we-do" data-section-id="what-we-do" data-section-label="Services" data-service-studio>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Interactive Service Explorer</span>
          <h2 class="display-lg">We turn complexity <span class="serif-accent">into clarity.</span></h2>
          <p class="lead">Select a service area to inspect its architecture flow, the business problem it resolves, relevant activities, deliverables and supporting tools.</p>
        </div>
      </div>

      <div class="service-studio reveal">
        <div>
          <div class="service-selector-rail" role="tablist" aria-label="Sushil Consulting service offerings">
            ${SITE.services
              .map(
                (svc, i) => `
            <button type="button" class="service-select-btn" role="tab" aria-selected="${i === 0}" data-svc-idx="${i}">
              <span class="mono-index">${svc.num} · SERVICE OFFERING</span>
              <h3>${svc.title}</h3>
              <p>${svc.description}</p>
            </button>`
              )
              .join("")}
          </div>

          <div class="service-org-callout" aria-live="polite">
            <small>Who Might Need This</small>
            <p data-svc-org>${firstService.targetOrg}</p>
          </div>
        </div>

        <div class="service-stage-board" aria-live="polite">
          <div class="service-blueprint-visual" data-svc-visual data-tone="${firstService.tone}">
            <svg viewBox="0 0 500 124" fill="none" role="img" aria-label="Dynamic service architecture schematic">
              <rect x="8" y="30" width="132" height="64" rx="11" fill="#ffffff" stroke="rgba(41,41,54,0.18)"/>
              <text x="22" y="54" fill="#777786" font-family="JetBrains Mono, monospace" font-size="9">STAGE 01</text>
              <text x="22" y="74" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s1>${firstService.visual.stage1}</text>
              <text x="22" y="88" fill="#777786" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s1-sub>${firstService.visual.stage1Sub}</text>

              <path class="eco-wire-flow is-lit" d="M140 62 H184"/>

              <rect x="184" y="24" width="138" height="76" rx="13" fill="#eae4fc" stroke="#5a46a8" stroke-width="1.4"/>
              <text x="198" y="48" fill="#5a46a8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">STAGE 02</text>
              <text x="198" y="70" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s2>${firstService.visual.stage2}</text>
              <text x="198" y="86" fill="#4e4e5e" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s2-sub>${firstService.visual.stage2Sub}</text>

              <path class="eco-wire-flow is-lit" d="M322 62 H364"/>

              <rect x="364" y="30" width="128" height="64" rx="11" fill="#d8efe5" stroke="rgba(33,110,84,0.4)"/>
              <text x="378" y="54" fill="#216e54" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">STAGE 03</text>
              <text x="378" y="74" fill="#292936" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" data-svc-s3>${firstService.visual.stage3}</text>
              <text x="378" y="88" fill="#216e54" font-family="Plus Jakarta Sans, sans-serif" font-size="10" data-svc-s3-sub>${firstService.visual.stage3Sub}</text>
            </svg>
          </div>

          <div class="service-ps-grid">
            <div>
              <h4>The Business Problem</h4>
              <p data-svc-problem>${firstService.problem}</p>
            </div>
            <div>
              <h4>The Solution</h4>
              <p data-svc-solution>${firstService.solution}</p>
            </div>
          </div>

          <div class="service-ad-grid">
            <div class="service-ad-col">
              <h4>Relevant Activities</h4>
              <ul data-svc-activities>
                ${firstService.activities.map((a) => `<li>${a}</li>`).join("")}
              </ul>
            </div>
            <div class="service-ad-col">
              <h4>Potential Deliverables</h4>
              <ul data-svc-deliverables>
                ${firstService.deliverables.map((d) => `<li>${d}</li>`).join("")}
              </ul>
            </div>
          </div>

          <div class="service-stage-foot">
            <div>
              <span class="mono-index" style="color:var(--muted-grey);display:block;margin-bottom:6px;">TECHNOLOGIES INVOLVED</span>
              <div class="tech-context-pills" data-svc-tech>
                ${firstService.technologies.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
              </div>
            </div>
            <a class="btn btn-primary" href="#contact" data-magnetic data-svc-cta data-prefill-service="${firstService.formValue}">Discuss ${firstService.title} ${ARROW_UP_RIGHT}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 04. FUNCTIONAL ILLUSTRATIVE ANALYTICS DEMONSTRATION -->
  <section class="section dashboard-section" id="outcomes" data-section-id="what-we-do" data-section-label="Analytics Demo" data-studio-dash>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Interactive Analytics Demonstration</span>
          <h2 class="display-lg">From fragmented information to decisions you can trust.</h2>
          <p class="lead">Switch views, change time periods, filter domains and select KPIs to see how different operational metrics relate. All calculations run locally in the browser on sample demonstration data.</p>
        </div>
        <span class="tag tag--blue">Demonstration Data · Not Client Metrics</span>
      </div>

      <div class="studio-shell reveal">
        <div class="studio-controls-bar">
          <div class="studio-tabs" role="tablist" aria-label="Dashboard views">
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="true" data-dash-view="health">Pipeline Health</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="quality">Data Quality</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="operational">Operational Performance</button>
            <button type="button" class="studio-tab-btn" role="tab" aria-selected="false" data-dash-view="reporting">Business Reporting</button>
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
            <small data-kpi-l3>Manual Interventions</small>
            <strong data-kpi-v3>Low</strong>
            <span data-kpi-s3>Automated retry coverage</span>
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

  <!-- 05. PRACTICAL USE-CASE LIBRARY -->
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

  <!-- TECHNOLOGIES IN HUMAN LANGUAGE -->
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

  <!-- 06. CONNECTED 4-STAGE PROCESS THREAD & ENGAGEMENT MODELS -->
  <section class="section journey-section" id="how-we-work" data-section-id="how-we-work" data-section-label="How We Work" data-journey>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Engagement Journey</span>
          <h2 class="display-lg">From the first conversation to a working solution.</h2>
          <p class="lead">Four connected stages — Understand, Assess, Build and Improve — keeping scope, previous context and next milestones visible throughout.</p>
        </div>
      </div>

      <div class="process-thread-wrap reveal">
        <div class="process-thread-line" aria-hidden="true">
          <div class="process-thread-fill" data-thread-fill style="width:12%;"></div>
        </div>
        <div class="process-4-nodes" role="tablist" aria-label="Four-stage process journey">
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

          <ul style="margin:16px 0 0;padding-left:18px;display:grid;gap:6px;font-size:14px;color:var(--deep-charcoal);" data-j-activities>
            ${firstStep.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>

          <div class="process-stage-visual">
            <span class="mono-index" style="color:var(--accent-mint);font-size:10px;">STAGE OUTPUT</span>
            <p style="margin:4px 0 0;font-weight:600;color:var(--deep-charcoal);" data-j-output>${firstStep.output}</p>
          </div>
        </div>

        <aside class="prep-checklist-card">
          <span class="mono-index" style="color:var(--accent-violet);">BEFORE OUR FIRST CONVERSATION</span>
          <h3 style="margin-top:8px;font-size:20px;">What helps us make the first call productive</h3>
          <ul>
            <li>A short description of the business challenge or bottleneck.</li>
            <li>An overview of the key systems, platforms or spreadsheets involved.</li>
            <li>What a useful outcome would look like for your team.</li>
            <li>Any relevant operational constraints or target timelines.</li>
          </ul>
          <p style="margin:14px 0 0;font-size:13px;color:var(--muted-grey);">There is no need to share sensitive data, credentials or confidential records during an initial discussion.</p>
        </aside>
      </div>

      <div class="models-strip reveal" id="engagement-models">
        <div>
          <span class="eyebrow">Engagement Models</span>
          <h3 class="display-md" style="margin-top:10px;">Flexible ways to work together.</h3>
          <p style="margin-top:10px;color:var(--ink-secondary);">Scope, pricing, timelines and deliverables are discussed and agreed transparently based on your actual requirements.</p>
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

  <!-- 07. EDITORIAL FOUNDER & CREDIBILITY NARRATIVE -->
  <section class="section credibility-section" id="experience" data-section-id="experience" data-section-label="Experience">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Founder &amp; Background</span>
          <h2 class="display-lg">Experience that goes beyond the tools.</h2>
        </div>
      </div>

      <div class="founder-editorial-grid">
        <aside class="founder-portrait-frame reveal">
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
              <span>Applying network centrality techniques across healthcare professional networks and key opinion leader relationships.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  ${renderDataBriefSection(feedData)}

  <section class="section faq-section" id="faq" data-section-id="faq" data-section-label="FAQ">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Frequently Asked Questions</span>
          <h2 class="display-lg">Clear answers before you reach out.</h2>
          <p class="lead">Straightforward answers on how we work, who we help and what to expect from an initial conversation.</p>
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

  <!-- 09. CONTACT INVITATION & FUNCTIONAL MAILTO FORM -->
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

          <button type="submit" class="btn btn-primary" data-magnetic>Prepare &amp; Open Email ${ARROW_UP_RIGHT}</button>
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

  const pubSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: PUBLICATION.name,
    description: PUBLICATION.purpose,
    publisher: {
      "@type": "Organization",
      name: SITE.brand
    },
    ...(feedData?.publicationUrl ? { url: feedData.publicationUrl } : {})
  };
  const headExtra = `<script type="application/ld+json">${JSON.stringify(pubSchema)}</script>`;

  return renderSinglePage({
    title: "Sushil Consulting | Make Your Data Work Harder",
    description:
      "Sushil Consulting helps businesses connect their data, strengthen their pipelines and turn complex information into reliable business intelligence.",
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
