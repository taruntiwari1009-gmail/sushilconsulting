import { EXPERIENCE_DATA } from "../data/experience.mjs";
import { SITE } from "../data/site.mjs";
import { ARROW_UP_RIGHT, renderSinglePage } from "../templates/layout.mjs";

export function buildDataExperiencePage(siteUrl = SITE.baseUrl, versions = {}) {
  const firstStage = EXPERIENCE_DATA.architectureStages[0];
  const liveDemo = EXPERIENCE_DATA.demonstrations[0];

  const bodyContent = `
  <!-- 01. DATA EXPERIENCE HERO -->
  <section class="exp-hero">
    <div class="container exp-hero-grid">
      <div>
        <span class="eyebrow">${EXPERIENCE_DATA.eyebrow}</span>
        <h1 class="display-xl" style="margin-top:14px;">${EXPERIENCE_DATA.heroHeadline} <span class="serif-accent">${EXPERIENCE_DATA.heroAccent}</span></h1>
        <p class="lead" style="margin-top:16px;max-width:540px;">${EXPERIENCE_DATA.heroDescription}</p>
        <p class="exp-governance-note">${EXPERIENCE_DATA.attributionNotice}</p>

        <div class="btn-group" style="margin-top:24px;">
          <a class="btn btn-primary" href="#demonstrations" data-magnetic>Explore the demonstrations ${ARROW_UP_RIGHT}</a>
          <a class="btn btn-secondary" href="../index.html#contact">Discuss a project</a>
        </div>
      </div>

      <aside class="exp-hero-preview" aria-label="E-commerce Intelligence snapshot">
        <div class="exp-preview-head">
          <span class="tag tag--mint">LIVE · CC BY 4.0 VERIFIED</span>
          <span class="mono-index" style="color:var(--muted-grey);">2015–2018 · 37 MONTHS</span>
        </div>
        <h2>E-commerce &amp; Supply Chain Intelligence</h2>
        <div class="exp-preview-kpis">
          <div><small>UNIQUE ORDERS</small><strong>65,752</strong></div>
          <div><small>ORDER ITEMS</small><strong>180,519</strong></div>
          <div><small>GLOBAL MARKETS</small><strong>5 · 164 Countries</strong></div>
          <div><small>JSON PAYLOAD</small><strong>324 KB Cube</strong></div>
        </div>
        <svg class="exp-preview-spark" viewBox="0 0 420 96" fill="none" role="img" aria-label="Stylised trend preview of monthly order sales">
          <path d="M10 74 L48 68 L86 64 L124 58 L162 60 L200 46 L238 40 L276 44 L314 26 L352 20 L410 30 L410 90 L10 90 Z" fill="rgba(90,70,168,0.12)"/>
          <path d="M10 74 L48 68 L86 64 L124 58 L162 60 L200 46 L238 40 L276 44 L314 26 L352 20 L410 30" stroke="#5a46a8" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="352" cy="20" r="4.5" fill="#216e54"/>
        </svg>
        <div style="margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;">
          <span style="font-size:12px;color:var(--ink-secondary);">Source: DataCo (Mendeley Data)</span>
          <a class="btn-inline" href="./ecommerce-intelligence/index.html">Open live dashboard ${ARROW_UP_RIGHT}</a>
        </div>
      </aside>
    </div>
  </section>

  <!-- 02. WHAT YOU CAN EXPLORE -->
  <section class="section surface-white hairline-top" id="demonstrations">
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">What You Can Explore</span>
          <h2 class="display-lg">Live demonstration and planned releases.</h2>
          <p class="lead">Every experience uses verified, openly licensed public data — processed cleanly offline and never overstated as proprietary client work.</p>
        </div>
      </div>

      <div class="exp-demo-featured reveal">
        <div class="exp-demo-featured-head">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;">
              <span class="tag tag--mint">${liveDemo.statusLabel}</span>
              <span class="tag tag--lavender">${liveDemo.licenceLabel}</span>
            </div>
            <h3 class="display-md">${liveDemo.title}</h3>
            <p style="margin:8px 0 0;font-size:15px;color:var(--ink-secondary);max-width:640px;">${liveDemo.summary}</p>
          </div>
          <a class="btn btn-primary" href="${liveDemo.href}" data-magnetic>${liveDemo.ctaLabel} ${ARROW_UP_RIGHT}</a>
        </div>

        <div class="exp-demo-featured-body">
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">QUESTIONS YOU CAN ANSWER</span>
            <ul class="exp-q-list">
              ${liveDemo.questions.map((q) => `<li>${q}</li>`).join("")}
            </ul>
          </div>
          <div>
            <span class="mono-index" style="color:var(--accent-violet);">CAPABILITIES DEMONSTRATED</span>
            <div class="exp-cap-pills">
              ${liveDemo.capabilities.map((c) => `<span class="tech-tool-badge">${c}</span>`).join("")}
            </div>
            <p style="margin:14px 0 0;font-size:13px;color:var(--muted-grey);">Note: Kaggle's Olist dataset (CC BY-NC-SA 4.0) was excluded due to NonCommercial terms and substituted with DataCo Smart Supply Chain (Mendeley Data, CC BY 4.0).</p>
          </div>
        </div>
      </div>

      <div class="exp-planned-grid reveal">
        ${EXPERIENCE_DATA.demonstrations
          .slice(1)
          .map(
            (demo) => `
        <article class="exp-planned-card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
            <span class="tag tag--blue">${demo.statusLabel}</span>
            <span class="mono-index" style="color:var(--muted-grey);">${demo.licenceLabel}</span>
          </div>
          <h3 style="margin-top:14px;">${demo.title}</h3>
          <p class="exp-dataset-sub">${demo.datasetTitle}</p>
          <p style="margin:10px 0 0;font-size:14px;color:var(--ink-secondary);">${demo.summary}</p>
          <ul class="exp-q-list" style="margin-top:12px;">
            ${demo.questions.map((q) => `<li>${q}</li>`).join("")}
          </ul>
          <div class="exp-cap-pills" style="margin-top:14px;">
            ${demo.capabilities.map((c) => `<span class="tech-tool-badge">${c}</span>`).join("")}
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- 03. FROM RAW DATA TO INSIGHT (INTERACTIVE ARCHITECTURE STEPPER) -->
  <section class="section surface-lilac hairline-top" id="pipeline-architecture" data-exp-pipeline>
    <div class="container">
      <div class="section-header reveal">
        <div class="section-header-main">
          <span class="eyebrow">Engineering Architecture</span>
          <h2 class="display-lg">From raw dataset to governed browser intelligence.</h2>
          <p class="lead">Select each stage of our offline Python pipeline to see how raw public files are audited, deduplicated and compressed cleanly.</p>
        </div>
      </div>

      <div class="exp-arch-strip reveal" role="tablist" aria-label="Pipeline engineering stages">
        ${EXPERIENCE_DATA.architectureStages
          .map(
            (st, idx) => `
        <button type="button" class="exp-arch-btn" role="tab" aria-selected="${idx === 0}" data-exp-stage="${idx}">
          <span class="mono-index">${st.num}</span>
          <strong>${st.title}</strong>
        </button>`
          )
          .join("")}
      </div>

      <div class="exp-arch-detail reveal" aria-live="polite">
        <span class="mono-index" style="color:var(--accent-violet);" data-arch-num>STAGE ${firstStage.num}</span>
        <h3 class="display-md" style="margin-top:6px;" data-arch-title>${firstStage.summary}</h3>
        <p style="margin:10px 0 0;color:var(--ink-secondary);max-width:740px;" data-arch-detail>${firstStage.detail}</p>
      </div>
    </div>
  </section>

  <!-- 04. WHAT WE DEMONSTRATE & BUSINESS RELEVANCE -->
  <section class="section surface-white hairline-top" id="capabilities-shown">
    <div class="container">
      <div class="exp-caps-split reveal">
        <div>
          <span class="eyebrow">What We Demonstrate</span>
          <h2 class="display-md" style="margin-top:10px;">Six technical disciplines working together.</h2>
          <div class="exp-caps-grid">
            ${EXPERIENCE_DATA.demonstratedCapabilities
              .map(
                (cap) => `
            <div class="exp-cap-box">
              <h3>${cap.name}</h3>
              <p>${cap.desc}</p>
            </div>`
              )
              .join("")}
          </div>
        </div>

        <aside class="exp-relevance-box">
          <span class="eyebrow">Business Relevance</span>
          <h3 class="display-md" style="margin-top:10px;">Why this approach matters in practice</h3>
          <ul class="exp-q-list" style="margin-top:16px;">
            ${EXPERIENCE_DATA.businessRelevance.map((r) => `<li>${r}</li>`).join("")}
          </ul>
          <div style="margin-top:22px;padding-top:18px;border-top:1px solid var(--border-subtle);">
            <strong style="display:block;font-size:17px;">Have a business problem hidden in your data?</strong>
            <div class="btn-group" style="margin-top:14px;">
              <a class="btn btn-primary" href="../index.html#contact" data-magnetic>Let's explore it together ${ARROW_UP_RIGHT}</a>
              <a class="btn btn-secondary" href="./ecommerce-intelligence/index.html">Launch Demo 01</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
  `;

  return renderSinglePage({
    title: "The Data Experience | Interactive Analytics by Sushil Consulting",
    description:
      "Explore openly licensed datasets through interactive business intelligence demonstrations by Sushil Consulting, featuring E-commerce & Supply Chain Intelligence.",
    bodyContent,
    siteUrl,
    canonicalPath: "/data-experience/",
    basePrefix: "..",
    activeNav: "data-experience",
    cssVersion: versions.cssVersion || "1",
    jsVersion: versions.jsVersion || "1"
  });
}
