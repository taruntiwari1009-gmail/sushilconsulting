/**
 * Sushil Consulting — Interactive Experience & Conversion Controllers
 * Frontend-only: zero backend APIs, zero browser persistence, full keyboard & reduced-motion support.
 */

(function () {
  "use strict";

  const CONTACT_EMAIL = "sushil.mediation@gmail.com";
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------------
     1. Sticky Orientation, Reading Progress & Accessible Mobile Menu
     ------------------------------------------------------------------------ */
  function initScrollOrientation() {
    const header = document.getElementById("site-header");
    const progressBar = document.querySelector("[data-scroll-progress]");
    const navLinks = document.querySelectorAll("[data-nav-section]");
    const activeLabelEl = document.querySelector("[data-active-label]");
    const sections = document.querySelectorAll("[data-section-id]");

    const updateScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 16);
      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    if ("IntersectionObserver" in window && sections.length) {
      const setActive = (sectionEl) => {
        const navId = sectionEl.dataset.sectionId;
        const label = sectionEl.dataset.sectionLabel;
        navLinks.forEach((link) => {
          link.classList.toggle("is-current", link.dataset.navSection === navId);
        });
        if (activeLabelEl && label) activeLabelEl.textContent = label;
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target);
          });
        },
        { rootMargin: "-28% 0px -54% 0px", threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    const menuToggle = document.getElementById("menu-toggle");
    const mobileSheet = document.getElementById("mobile-nav-sheet");
    if (menuToggle && mobileSheet) {
      const setSheet = (open) => {
        mobileSheet.hidden = !open;
        mobileSheet.classList.toggle("is-open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        const iconOpen = menuToggle.querySelector("[data-icon-open]");
        const iconClose = menuToggle.querySelector("[data-icon-close]");
        if (iconOpen && iconClose) {
          iconOpen.style.display = open ? "none" : "block";
          iconClose.style.display = open ? "block" : "none";
        }
      };

      menuToggle.addEventListener("click", () => {
        setSheet(!mobileSheet.classList.contains("is-open"));
      });
      mobileSheet.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => setSheet(false));
      });
      document.addEventListener("click", (e) => {
        if (
          mobileSheet.classList.contains("is-open") &&
          !mobileSheet.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          setSheet(false);
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileSheet.classList.contains("is-open")) {
          setSheet(false);
          menuToggle.focus();
        }
      });
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Reveals & Magnetic Micro-interactions
     ------------------------------------------------------------------------ */
  function initRevealsAndMicro() {
    const items = document.querySelectorAll(".reveal");
    if (items.length) {
      if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
      } else {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
        );
        items.forEach((el) => observer.observe(el));
      }
    }

    if (!prefersReducedMotion() && isFinePointer()) {
      document.querySelectorAll("[data-magnetic]").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Living Hero Architecture Graph
     ------------------------------------------------------------------------ */
  function initHeroEcosystem() {
    const shell = document.querySelector("[data-hero-shell]");
    if (!shell) return;

    const specs = {
      operations: {
        label: "SOURCE 01 · OPERATIONS & ERP",
        title: "Connect operational records without manual exports",
        desc: "Inventory, scheduling and ERP tables flow into automated extraction pipelines with tracked lineage.",
        bars: ["90%", "94%", "88%"],
        wires: ["operations-pipeline", "pipeline-warehouse"]
      },
      crm: {
        label: "SOURCE 02 · CRM & FINANCE",
        title: "Unify customer and billing definitions",
        desc: "Account hierarchies, invoices and renewals align cleanly so sales and finance work from identical figures.",
        bars: ["92%", "96%", "91%"],
        wires: ["crm-pipeline", "pipeline-warehouse", "pipeline-analytics"]
      },
      apps: {
        label: "SOURCE 03 · CLOUD & APPS",
        title: "Capture product and SaaS API events reliably",
        desc: "Incremental ingestion handles schema updates cleanly instead of silently dropping records.",
        bars: ["89%", "93%", "90%"],
        wires: ["apps-pipeline", "pipeline-analytics"]
      },
      pipeline: {
        label: "CORE · TRANSFORM + QUALITY GATES",
        title: "Catch anomalies before they reach BI or ML models",
        desc: "SQL, Python and Spark workflows enforce schema contracts, deduplication and tie-out checks automatically.",
        bars: ["96%", "99%", "95%"],
        wires: ["operations-pipeline", "crm-pipeline", "apps-pipeline", "pipeline-warehouse", "pipeline-analytics"]
      },
      warehouse: {
        label: "FOUNDATION · WAREHOUSE & LAKEHOUSE",
        title: "Governed cloud tables ready for every team",
        desc: "Dimensional models in Snowflake, Databricks, AWS or Azure organise raw data into reusable entities.",
        bars: ["94%", "98%", "96%"],
        wires: ["pipeline-warehouse", "warehouse-analytics"]
      },
      analytics: {
        label: "DECISION LAYER · BI & APPLIED AI",
        title: "Turn structured data into confident decisions",
        desc: "Power BI, Tableau and practical ML workflows run on curated, trusted data across leadership and operations.",
        bars: ["95%", "97%", "99%"],
        wires: ["pipeline-analytics", "warehouse-analytics"]
      }
    };

    const svgNodes = shell.querySelectorAll("[data-eco-node]");
    const pillBtns = shell.querySelectorAll("[data-eco-pill]");
    const wires = shell.querySelectorAll("[data-wire]");
    const labelEl = shell.querySelector("[data-hero-label]");
    const titleEl = shell.querySelector("[data-hero-title]");
    const descEl = shell.querySelector("[data-hero-desc]");
    const bar1 = shell.querySelector("[data-bar-1]");
    const bar2 = shell.querySelector("[data-bar-2]");
    const bar3 = shell.querySelector("[data-bar-3]");

    const activateNode = (key) => {
      const spec = specs[key];
      if (!spec) return;

      svgNodes.forEach((n) => {
        const isMatch = n.dataset.ecoNode === key;
        n.classList.toggle("is-active", isMatch);
        n.classList.toggle("is-dim", !isMatch && key !== "pipeline");
      });

      pillBtns.forEach((p) => {
        p.setAttribute("aria-pressed", String(p.dataset.ecoPill === key));
      });

      wires.forEach((w) => {
        const isLit = spec.wires.includes(w.dataset.wire);
        w.classList.toggle("is-lit", isLit);
        w.classList.toggle("is-dim", !isLit);
      });

      if (labelEl) labelEl.textContent = spec.label;
      if (titleEl) titleEl.textContent = spec.title;
      if (descEl) descEl.textContent = spec.desc;
      if (bar1) bar1.style.width = spec.bars[0];
      if (bar2) bar2.style.width = spec.bars[1];
      if (bar3) bar3.style.width = spec.bars[2];
    };

    svgNodes.forEach((node) => {
      const key = node.dataset.ecoNode;
      node.addEventListener("mouseenter", () => activateNode(key));
      node.addEventListener("focus", () => activateNode(key));
      node.addEventListener("click", () => activateNode(key));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateNode(key);
        }
      });
    });

    pillBtns.forEach((btn) => {
      btn.addEventListener("click", () => activateNode(btn.dataset.ecoPill));
    });

    if (!prefersReducedMotion() && isFinePointer()) {
      shell.addEventListener("mousemove", (e) => {
        const rect = shell.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        shell.style.transform = `perspective(1200px) rotateY(${(x * 2.4).toFixed(2)}deg) rotateX(${(-y * 2).toFixed(2)}deg)`;
      });
      shell.addEventListener("mouseleave", () => {
        shell.style.transform = "";
      });
    }

    activateNode("operations");
  }

  /* ------------------------------------------------------------------------
     4. Sticky Problem-to-Solution Storytelling (6 Client Challenges)
     ------------------------------------------------------------------------ */
  function initProblemExplorer() {
    const root = document.querySelector("[data-problem-story]");
    if (!root) return;

    const problems = {
      fragmented: {
        header: "01 · FRAGMENTED DATA ACROSS SYSTEMS",
        looks: "Teams export CSVs weekly and match IDs by hand across disconnected tools.",
        matters: "No single view reflects the whole business reliably.",
        help: "Automated ingestion and shared identifiers across your core systems."
      },
      manual: {
        header: "02 · MANUAL AND INEFFICIENT REPORTING",
        looks: "Skilled staff copy spreadsheets, fix formats and rebuild recurring decks manually.",
        matters: "High-value analysts stay stuck on repetitive plumbing with risk of human error.",
        help: "End-to-end pipeline and BI refresh automation on clean warehouse tables."
      },
      unreliable: {
        header: "03 · UNRELIABLE DATA PIPELINES",
        looks: "Jobs stall quietly, duplicate rows appear, or source updates break reports without alerts.",
        matters: "Once leaders spot wrong numbers, trust in reporting drops fast.",
        help: "Resilient ETL/ELT refactoring with automated schema and tie-out checks."
      },
      visibility: {
        header: "04 · POOR PERFORMANCE VISIBILITY",
        looks: "Teams maintain conflicting KPI rules and crowded charts that hide root causes.",
        matters: "Decisions default to guesswork rather than shared operational evidence.",
        help: "Aligned KPI definitions backed by clean dimensional models and executive views."
      },
      operationalising: {
        header: "05 · DIFFICULTY OPERATIONALISING ANALYTICS",
        looks: "Useful scripts live on local machines instead of scheduled business workflows.",
        matters: "Ad-hoc work cannot scale into day-to-day commercial or operational decisions.",
        help: "Productionise workflows cleanly into warehouse schedules and team BI."
      },
      ai: {
        header: "06 · AI INITIATIVES WITHOUT PRACTICAL VALUE",
        looks: "Models are explored before fixing duplicate records or workflow integration.",
        matters: "Applied AI only delivers when inputs are trustworthy and outputs fit daily work.",
        help: "Ground predictive modelling and automation in validated data and clear evaluation."
      }
    };

    let activeKey = "fragmented";
    let activeView = "fragmented";

    const btns = root.querySelectorAll("[data-challenge]");
    const viewBtns = root.querySelectorAll("[data-eco-view]");
    const headerEl = root.querySelector("[data-prob-header]");
    const looksEl = root.querySelector("[data-prob-looks]");
    const mattersEl = root.querySelector("[data-prob-matters]");
    const helpEl = root.querySelector("[data-prob-help]");
    const svgFrag = root.querySelector("[data-svg-fragmented]");
    const svgConn = root.querySelector("[data-svg-connected]");

    const render = () => {
      const p = problems[activeKey];
      if (!p) return;
      btns.forEach((b) => {
        const match = b.dataset.challenge === activeKey;
        b.setAttribute("aria-pressed", String(match));
        b.setAttribute("aria-selected", String(match));
      });
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ecoView === activeView)));
      if (svgFrag) svgFrag.style.display = activeView === "connected" ? "none" : "block";
      if (svgConn) svgConn.style.display = activeView === "connected" ? "block" : "none";
      if (headerEl) headerEl.textContent = p.header;
      if (looksEl) looksEl.textContent = p.looks;
      if (mattersEl) mattersEl.textContent = p.matters;
      if (helpEl) helpEl.textContent = p.help;
    };

    btns.forEach((b) => b.addEventListener("click", () => { activeKey = b.dataset.challenge; render(); }));
    viewBtns.forEach((b) => b.addEventListener("click", () => { activeView = b.dataset.ecoView; render(); }));
  }

  /* ------------------------------------------------------------------------
     5. Interactive Capabilities Studio (4 Practice Areas)
     ------------------------------------------------------------------------ */
  function initServiceStudio() {
    const root = document.querySelector("[data-service-studio]");
    if (!root) return;

    const services = [
      {
        title: "Data Engineering",
        formValue: "Data Engineering",
        tone: "mint",
        org: "Organisations dealing with broken scheduled jobs, disconnected operational systems, spreadsheet bottlenecks or growing data complexity.",
        problem: "Manual CSV exports, silent schema drift, brittle point-to-point scripts and tables that fail to reconcile across platforms.",
        solution: "Modular SQL, Python and Spark/PySpark pipelines backed by automated validation gates, clear lineage and maintainable warehouse architecture.",
        visual: ["Ingest & Connect", "APIs, ERP & databases", "Transform & Check", "SQL / Spark + QA gates", "Warehouse Ready", "Scheduled & governed"],
        activities: [
          "ETL/ELT pipeline development and rescue",
          "Data integration and transformation across systems",
          "Data warehouse and lakehouse engineering",
          "Pipeline automation, validation and reliability checks"
        ],
        deliverables: [
          "Architecture and pipeline audit",
          "Automated ETL/ELT workflows with quality gates",
          "Modelled warehouse or lakehouse tables",
          "Operational runbooks and team handover"
        ],
        tech: ["Python", "SQL", "Apache Spark", "Databricks", "Snowflake", "AWS", "Azure", "IICS"]
      },
      {
        title: "Business Intelligence & Analytics",
        formValue: "Business Intelligence & Analytics",
        tone: "blue",
        org: "Leadership, finance and operations teams whose departments report conflicting figures or lose hours assembling manual packs.",
        problem: "Inconsistent metric calculations across spreadsheets, slow ad-hoc queries and crowded dashboards that obscure key drivers.",
        solution: "Stakeholder-aligned KPI definitions backed by dimensional star schemas, DAX/Power Query logic and clean executive views.",
        visual: ["Align KPIs", "Agreed business rules", "Semantic Layer", "Modelled measures", "Decision BI", "Power BI & Tableau"],
        activities: [
          "Power BI and Tableau dashboard development",
          "Executive and operational KPI reporting frameworks",
          "Dimensional data modelling and SQL analysis",
          "Reporting automation and existing workbook refactoring"
        ],
        deliverables: [
          "KPI dictionary and metric alignment specification",
          "Semantic data model (SQL, DAX, Power Query)",
          "Interactive executive & drill-down dashboards",
          "Documentation and user walkthrough"
        ],
        tech: ["Power BI", "Tableau", "SQL", "Snowflake", "Databricks", "DAX", "Power Query"]
      },
      {
        title: "AI & Machine Learning",
        formValue: "AI & Machine Learning",
        tone: "lilac",
        org: "Teams ready to move beyond manual analysis or stalled experiments into measurable forecasting, scoring or workflow automation.",
        problem: "Models stuck in ad-hoc notebooks, unvalidated predictions or AI ideas disconnected from clean operational data and team workflows.",
        solution: "Well-scoped predictive and applied ML pipelines in Python and cloud data platforms, evaluated against clear baselines and integrated cleanly.",
        visual: ["Curated Features", "Validated historical data", "Model & Evaluate", "Python & ML workflows", "Operational Output", "Integrated into decisions"],
        activities: [
          "Predictive modelling (forecasting, churn, propensity, risk)",
          "Practical machine learning applications and network analytics",
          "Applied AI solutions integrated with structured data",
          "Intelligent workflow and classification automation"
        ],
        deliverables: [
          "Feasibility & data-readiness evaluation",
          "Reproducible Python training and scoring pipelines",
          "Validation metrics and baseline comparison report",
          "Operational integration and monitoring notes"
        ],
        tech: ["Python", "Machine Learning", "Apache Spark", "Databricks", "SQL", "AWS", "Azure"]
      },
      {
        title: "Data Strategy & Consulting",
        formValue: "Data Strategy & Consulting",
        tone: "blush",
        org: "Businesses modernising infrastructure, teams planning analytics transformation, or consultancies needing dependable engineering capacity.",
        problem: "Unclear technical priorities, role/access governance gaps and roadmaps stalling because specialist data capacity is stretched.",
        solution: "Structured technical diagnostics, right-sized architecture plans, access governance reviews and hands-on engineering partnership.",
        visual: ["Assess & Map", "Systems & governance", "Practical Plan", "Right-sized architecture", "Guided Delivery", "Maintainable systems"],
        activities: [
          "Data architecture assessment and roadmap planning",
          "Analytics transformation and platform right-sizing",
          "Data quality frameworks and role-based access governance",
          "Technical consulting and collaborative team implementation"
        ],
        deliverables: [
          "Current-state technical assessment and gap report",
          "Prioritised target architecture and delivery plan",
          "Data quality, lineage and access governance standards",
          "Scoped advisory or co-delivery execution"
        ],
        tech: ["SQL", "Snowflake", "Databricks", "AWS", "Azure", "Workday", "Visier", "IICS"]
      }
    ];

    const tabs = root.querySelectorAll("[data-svc-idx]");
    const orgEl = root.querySelector("[data-svc-org]");
    const visualEl = root.querySelector("[data-svc-visual]");
    const s1 = root.querySelector("[data-svc-s1]");
    const s1Sub = root.querySelector("[data-svc-s1-sub]");
    const s2 = root.querySelector("[data-svc-s2]");
    const s2Sub = root.querySelector("[data-svc-s2-sub]");
    const s3 = root.querySelector("[data-svc-s3]");
    const s3Sub = root.querySelector("[data-svc-s3-sub]");
    const probEl = root.querySelector("[data-svc-problem]");
    const solEl = root.querySelector("[data-svc-solution]");
    const actEl = root.querySelector("[data-svc-activities]");
    const delivEl = root.querySelector("[data-svc-deliverables]");
    const techEl = root.querySelector("[data-svc-tech]");
    const ctaEl = root.querySelector("[data-svc-cta]");

    const fillList = (container, items) => {
      if (!container) return;
      container.replaceChildren(
        ...items.map((txt) => {
          const li = document.createElement("li");
          li.textContent = txt;
          return li;
        })
      );
    };

    const selectService = (idx) => {
      const s = services[idx];
      if (!s) return;

      tabs.forEach((t) => t.setAttribute("aria-selected", String(Number(t.dataset.svcIdx) === idx)));
      if (orgEl) orgEl.textContent = s.org;
      if (visualEl) visualEl.dataset.tone = s.tone;
      if (s1) s1.textContent = s.visual[0];
      if (s1Sub) s1Sub.textContent = s.visual[1];
      if (s2) s2.textContent = s.visual[2];
      if (s2Sub) s2Sub.textContent = s.visual[3];
      if (s3) s3.textContent = s.visual[4];
      if (s3Sub) s3Sub.textContent = s.visual[5];
      if (probEl) probEl.textContent = s.problem;
      if (solEl) solEl.textContent = s.solution;
      fillList(actEl, s.activities);
      fillList(delivEl, s.deliverables);

      if (techEl) {
        techEl.replaceChildren(
          ...s.tech.map((t) => {
            const span = document.createElement("span");
            span.className = "tech-pill";
            span.textContent = t;
            return span;
          })
        );
      }

      if (ctaEl) {
        ctaEl.dataset.prefillService = s.formValue;
        const svg = ctaEl.querySelector("svg");
        ctaEl.textContent = `Discuss ${s.title} `;
        if (svg) ctaEl.appendChild(svg);
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectService(idx));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          selectService(next);
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          selectService(prev);
        }
      });
    });

    document.querySelectorAll("[data-footer-cap]").forEach((link) => {
      link.addEventListener("click", () => {
        const idx = Number(link.dataset.footerCap);
        if (!Number.isNaN(idx)) selectService(idx);
      });
    });

    ctaEl?.addEventListener("click", () => {
      const formSelect = document.getElementById("enquiry-service");
      if (formSelect && ctaEl.dataset.prefillService) {
        formSelect.value = ctaEl.dataset.prefillService;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Functional Illustrative Analytics Demonstration
     ------------------------------------------------------------------------ */
  function initStudioDashboard() {
    const root = document.querySelector("[data-studio-dash]");
    if (!root) return;

    const views = {
      health: {
        kpis: [
          { label: "Pipeline Run Stability", base: 98.4, unit: "%", sub: "Scheduled jobs completed", series: [68, 76, 82, 89, 94, 98.4] },
          { label: "Schema Compliance", base: 99.2, unit: "%", sub: "Contracts passing validation", series: [74, 81, 86, 92, 96, 99.2] },
          { label: "Sync Latency", base: 14, unit: " min", sub: "Median extract-to-warehouse", series: [48, 39, 31, 24, 18, 14] },
          { label: "Retry Recovery", base: 96, unit: "%", sub: "Transient errors auto-resolved", series: [52, 64, 75, 84, 91, 96] }
        ],
        relation: "Improving schema validation upfront prevents downstream transformation stalls and lowers manual Monday-morning triage.",
        breakdown: [
          { name: "ERP & Operations Connector", all: 97, ops: 98, com: 86 },
          { name: "CRM & Subscription Sync", all: 95, ops: 84, com: 97 },
          { name: "Warehouse Transform Layer", all: 99, ops: 99, com: 98 }
        ]
      },
      quality: {
        kpis: [
          { label: "Completeness Pass Rate", base: 99.1, unit: "%", sub: "Required fields populated", series: [70, 79, 85, 91, 96, 99.1] },
          { label: "Key Uniqueness", base: 100, unit: "%", sub: "Duplicate primary keys blocked", series: [82, 88, 93, 97, 99, 100] },
          { label: "Reconciliation Match", base: 99.5, unit: "%", sub: "Source-to-report tie-out", series: [71, 78, 86, 92, 97, 99.5] },
          { label: "Quarantined Rows", base: 0.4, unit: "%", sub: "Isolated before BI refresh", series: [4.8, 3.6, 2.4, 1.5, 0.8, 0.4] }
        ],
        relation: "Quarantining malformed records at ingestion keeps executive totals aligned even when an upstream application changes format.",
        breakdown: [
          { name: "Null & Type Assertions", all: 99, ops: 99, com: 98 },
          { name: "Cross-System ID Mapping", all: 94, ops: 92, com: 96 },
          { name: "Financial Tie-Out Checks", all: 98, ops: 97, com: 99 }
        ]
      },
      operational: {
        kpis: [
          { label: "On-Time Fulfilment", base: 95.8, unit: "%", sub: "Orders shipped within SLA", series: [82, 85, 88, 91, 94, 95.8] },
          { label: "Cycle Visibility", base: 4, unit: " hrs", sub: "Reporting lag after close", series: [48, 36, 24, 14, 8, 4] },
          { label: "Exception Resolution", base: 91, unit: "%", sub: "Bottlenecks flagged same-day", series: [46, 58, 69, 78, 86, 91] },
          { label: "Capacity Balance", base: 87, unit: "%", sub: "Team utilisation visibility", series: [62, 68, 74, 79, 84, 87] }
        ],
        relation: "Shrinking reporting lag from days to hours lets operations leads address regional bottlenecks before backlogs compound.",
        breakdown: [
          { name: "Order & Fulfilment Flow", all: 96, ops: 97, com: 89 },
          { name: "Inventory & Capacity Sync", all: 91, ops: 94, com: 85 },
          { name: "Service SLA Tracking", all: 93, ops: 95, com: 90 }
        ]
      },
      reporting: {
        kpis: [
          { label: "KPI Definition Alignment", base: 100, unit: "%", sub: "Shared semantic model rules", series: [45, 62, 78, 88, 95, 100] },
          { label: "Automated Packs", base: 94, unit: "%", sub: "Manual spreadsheet prep removed", series: [34, 48, 64, 77, 88, 94] },
          { label: "Refresh Cadence", base: 24, unit: "x/mo", sub: "Scheduled morning updates", series: [4, 8, 12, 16, 20, 24] },
          { label: "Leadership Adoption", base: 92, unit: "%", sub: "Weekly active decision views", series: [42, 56, 69, 80, 87, 92] }
        ],
        relation: "Consolidating metric logic inside one warehouse semantic layer removes conflicting departmental spreadsheets.",
        breakdown: [
          { name: "Executive Performance View", all: 96, ops: 92, com: 98 },
          { name: "Department Margin Packs", all: 91, ops: 89, com: 94 },
          { name: "Automated Distribution", all: 95, ops: 94, com: 96 }
        ]
      }
    };

    const periodLabels = {
      "30d": ["W1", "W2", "W3", "W4", "W5", "Now"],
      "90d": ["M1", "M2", "M3", "M4", "M5", "M6"],
      "12m": ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6"]
    };

    const periodFactor = { "30d": 0.98, "90d": 1, "12m": 1.02 };
    const domainOffset = { all: 0, ops: 1.1, com: -1.3 };

    let currentView = "health";
    let currentPeriod = "90d";
    let currentDomain = "all";
    let currentKpiIdx = 0;
    let currentPtIdx = 5;

    const viewTabs = root.querySelectorAll("[data-dash-view]");
    const periodSelect = root.querySelector("[data-dash-period]");
    const domainBtns = root.querySelectorAll("[data-dash-domain]");
    const kpiBtns = root.querySelectorAll("[data-dash-kpi]");
    const titleEl = root.querySelector("[data-dash-chart-title]");
    const tooltipEl = root.querySelector("[data-dash-tooltip]");
    const areaEl = root.querySelector("[data-dash-area]");
    const lineEl = root.querySelector("[data-dash-line]");
    const pointsGroup = root.querySelector("[data-dash-points]");
    const xLabelsGroup = root.querySelector("[data-dash-xlabels]");
    const breakdownEl = root.querySelector("[data-dash-breakdown]");
    const relationEl = root.querySelector("[data-dash-relation]");

    const formatVal = (val, unit) => {
      if (unit === "%") return `${Math.min(100, Math.max(0, val)).toFixed(1).replace(/\.0$/, "")}%`;
      return `${Math.max(1, Math.round(val))}${unit}`;
    };

    const renderDashboard = () => {
      const v = views[currentView];
      if (!v) return;

      viewTabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.dashView === currentView)));
      domainBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.dashDomain === currentDomain)));
      kpiBtns.forEach((b, i) => b.setAttribute("aria-pressed", String(i === currentKpiIdx)));

      v.kpis.forEach((k, i) => {
        const lEl = root.querySelector(`[data-kpi-l${i}]`);
        const vEl = root.querySelector(`[data-kpi-v${i}]`);
        const sEl = root.querySelector(`[data-kpi-s${i}]`);
        const adjusted = k.unit === "%" ? Math.min(100, k.base * periodFactor[currentPeriod] + domainOffset[currentDomain] * 0.4) : k.base;
        if (lEl) lEl.textContent = k.label;
        if (vEl) vEl.textContent = formatVal(adjusted, k.unit);
        if (sEl) sEl.textContent = k.sub;
      });

      const activeKpi = v.kpis[currentKpiIdx] || v.kpis[0];
      const labels = periodLabels[currentPeriod];
      const periodName = periodSelect?.options[periodSelect.selectedIndex]?.text || "Last Quarter";
      if (titleEl) titleEl.textContent = `${activeKpi.label} — ${periodName} (Sample)`;

      const series = activeKpi.series.map((raw) =>
        activeKpi.unit === "%" ? Math.min(100, Math.max(5, raw * periodFactor[currentPeriod] + domainOffset[currentDomain] * 0.5)) : raw
      );
      const minVal = Math.min(...series);
      const maxVal = Math.max(...series);
      const span = maxVal - minVal || 1;
      const xs = [40, 132, 224, 316, 408, 500];
      const ys = series.map((val) => 142 - ((val - minVal) / span) * 112);

      const linePath = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x} ${ys[i].toFixed(1)}`).join(" ");
      const areaPath = `${linePath} L500 156 L40 156 Z`;
      if (lineEl) lineEl.setAttribute("d", linePath);
      if (areaEl) areaEl.setAttribute("d", areaPath);

      if (pointsGroup) {
        pointsGroup.replaceChildren(
          ...xs.map((x, i) => {
            const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            c.setAttribute("cx", String(x));
            c.setAttribute("cy", ys[i].toFixed(1));
            c.setAttribute("r", i === currentPtIdx ? "6.5" : "4.5");
            c.setAttribute("fill", i === currentPtIdx ? "#5a46a8" : "#ffffff");
            c.setAttribute("stroke", "#5a46a8");
            c.setAttribute("stroke-width", "2.2");
            c.setAttribute("tabindex", "0");
            c.setAttribute("class", "studio-point-btn");
            c.setAttribute("aria-label", `${labels[i]} sample value ${formatVal(series[i], activeKpi.unit)}`);
            const updatePt = () => {
              currentPtIdx = i;
              if (tooltipEl) tooltipEl.textContent = `Sample ${labels[i]} · ${formatVal(series[i], activeKpi.unit)}`;
              pointsGroup.querySelectorAll("circle").forEach((pt, idx) => {
                pt.setAttribute("r", idx === i ? "6.5" : "4.5");
                pt.setAttribute("fill", idx === i ? "#5a46a8" : "#ffffff");
              });
            };
            c.addEventListener("mouseenter", updatePt);
            c.addEventListener("focus", updatePt);
            c.addEventListener("click", updatePt);
            return c;
          })
        );
      }

      if (xLabelsGroup) {
        xLabelsGroup.replaceChildren(
          ...xs.map((x, i) => {
            const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
            t.setAttribute("x", String(x));
            t.setAttribute("y", "176");
            t.setAttribute("text-anchor", "middle");
            t.textContent = labels[i];
            return t;
          })
        );
      }

      if (tooltipEl) {
        tooltipEl.textContent = `Sample ${labels[currentPtIdx]} · ${formatVal(series[currentPtIdx], activeKpi.unit)}`;
      }

      if (breakdownEl) {
        breakdownEl.replaceChildren(
          ...v.breakdown.map((row) => {
            const pct = row[currentDomain];
            const wrap = document.createElement("div");
            wrap.className = "breakdown-row";
            wrap.innerHTML = `<div class="breakdown-row-head"><span>${row.name}</span><span>${pct}%</span></div><div class="breakdown-track"><div class="breakdown-fill" style="width:${pct}%"></div></div>`;
            return wrap;
          })
        );
      }

      if (relationEl) {
        relationEl.innerHTML = `<strong>Metric Relationship:</strong> ${v.relation}`;
      }
    };

    viewTabs.forEach((t) => {
      t.addEventListener("click", () => {
        currentView = t.dataset.dashView;
        currentKpiIdx = 0;
        currentPtIdx = 5;
        renderDashboard();
      });
    });

    periodSelect?.addEventListener("change", () => {
      currentPeriod = periodSelect.value;
      renderDashboard();
    });

    domainBtns.forEach((b) => {
      b.addEventListener("click", () => {
        currentDomain = b.dataset.dashDomain;
        renderDashboard();
      });
    });

    kpiBtns.forEach((b, i) => {
      b.addEventListener("click", () => {
        currentKpiIdx = i;
        renderDashboard();
      });
    });

    renderDashboard();
  }

  /* ------------------------------------------------------------------------
     7. Capability-Mapped Technical Ecosystem Filter & 5-Stage Process Thread
     ------------------------------------------------------------------------ */
  function initTechMatrix() {
    const root = document.querySelector("[data-tech-matrix]");
    if (!root) return;

    const btns = root.querySelectorAll("[data-tech-filter]");
    const rows = root.querySelectorAll("[data-tech-row]");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.techFilter;
        btns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        rows.forEach((row) => {
          const match = key === "all" || row.dataset.techRow === key;
          row.hidden = !match;
        });
      });
    });
  }

  function initProcessThread() {
    const root = document.querySelector("[data-journey]");
    if (!root) return;

    const steps = {
      "01": {
        kicker: "STAGE 01 · UNDERSTAND",
        title: "Clarify your business goals, key decisions and operational bottlenecks.",
        activities: ["Stakeholder discovery call", "Current reporting review", "Clear scope definition"],
        output: "Shared clarity on priorities and target outcomes.",
        fill: "8%"
      },
      "02": {
        kicker: "STAGE 02 · ASSESS",
        title: "Examine existing pipelines, spreadsheets, data quality and maturity.",
        activities: ["Pipeline & schema audit", "Reconciliation gap check", "Bottleneck isolation"],
        output: "Technical diagnosis with practical remediation options.",
        fill: "31%"
      },
      "03": {
        kicker: "STAGE 03 · DESIGN",
        title: "Define a right-sized architecture and transparent delivery plan.",
        activities: ["Target data model design", "Stack-fit tool selection", "Agreed milestones & deliverables"],
        output: "Practical architecture blueprint before implementation starts.",
        fill: "54%"
      },
      "04": {
        kicker: "STAGE 04 · BUILD",
        title: "Deliver modular pipelines, models or BI views with validation gates.",
        activities: ["SQL, Python or Spark builds", "Automated quality assertions", "Power BI / Tableau semantic layer"],
        output: "Working, reconciled solution running in your environment.",
        fill: "77%"
      },
      "05": {
        kicker: "STAGE 05 · IMPROVE",
        title: "Document workflows, transfer ownership cleanly and support optimisation.",
        activities: ["Operational runbooks", "Internal team walkthroughs", "Targeted performance tuning"],
        output: "Maintainable systems your team owns with confidence.",
        fill: "100%"
      }
    };

    const btns = root.querySelectorAll("[data-journey-step]");
    const fillEl = root.querySelector("[data-thread-fill]");
    const kickerEl = root.querySelector("[data-j-kicker]");
    const titleEl = root.querySelector("[data-j-title]");
    const detailsEl = root.querySelector("[data-j-details]");
    const actEl = root.querySelector("[data-j-activities]");
    const outputEl = root.querySelector("[data-j-output]");

    const activate = (btn, idx) => {
      const s = steps[btn.dataset.journeyStep];
      if (!s) return;
      btns.forEach((b, i) => {
        b.setAttribute("aria-selected", String(i === idx));
        b.classList.toggle("is-passed", i < idx);
      });
      if (fillEl) fillEl.style.width = s.fill;
      if (kickerEl) kickerEl.textContent = s.kicker;
      if (titleEl) titleEl.textContent = s.title;
      if (detailsEl) detailsEl.textContent = s.details;
      if (outputEl) outputEl.textContent = s.output;
      if (actEl) {
        actEl.replaceChildren(
          ...s.activities.map((a) => {
            const li = document.createElement("li");
            li.textContent = a;
            return li;
          })
        );
      }
    };

    btns.forEach((btn, idx) => {
      btn.addEventListener("click", () => activate(btn, idx));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = (idx + 1) % btns.length;
          btns[next].focus();
          activate(btns[next], next);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = (idx - 1 + btns.length) % btns.length;
          btns[prev].focus();
          activate(btns[prev], prev);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. FAQ Accordions & Conversion-Focused Project Enquiry Composer
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll("[data-accordion-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        const sign = btn.querySelector("[data-accordion-sign]");
        if (sign) sign.textContent = isOpen ? "+" : "−";
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById("project-enquiry-form");
    if (!form) return;

    const promptBtns = document.querySelectorAll("[data-project-prompt]");
    const serviceField = document.getElementById("enquiry-service");
    const descField = document.getElementById("enquiry-description");
    const statusNote = document.getElementById("enquiry-form-status");
    const submitBtn = document.getElementById("enquiry-submit-btn");

    const validators = {
      fullName: (v) => (v.trim().length < 2 ? "Please enter your full name (at least 2 characters)." : ""),
      workEmail: (v) => {
        const t = v.trim();
        if (!t) return "Please enter your work email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)
          ? ""
          : "Please enter a valid work email address (for example, name@company.com).";
      },
      service: (v) => (!v ? "Please select the primary area you need help with." : ""),
      projectDescription: (v) =>
        v.trim().length < 15
          ? "Please share a short overview (at least 15 characters) of your project or challenge."
          : "",
      consent: (checked) => (!checked ? "Please confirm consent so we can prepare your enquiry email." : "")
    };

    const showFieldError = (input, message) => {
      const errEl = document.getElementById(`${input.id}-error`);
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        if (errEl) errEl.textContent = "";
      }
    };

    promptBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        promptBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (descField && (!descField.value.trim() || descField.dataset.autoPrompt === "true")) {
          descField.value = btn.dataset.projectPrompt || "";
          descField.dataset.autoPrompt = "true";
          showFieldError(descField, "");
        }
        if (serviceField && btn.dataset.promptService) {
          serviceField.value = btn.dataset.promptService;
          showFieldError(serviceField, "");
        }
        descField?.focus();
      });
    });

    descField?.addEventListener("input", () => {
      descField.dataset.autoPrompt = "false";
    });

    ["fullName", "workEmail", "service", "projectDescription"].forEach((name) => {
      const input = form.elements.namedItem(name);
      if (!input) return;
      input.addEventListener("blur", () => showFieldError(input, validators[name](input.value)));
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") {
          showFieldError(input, validators[name](input.value));
        }
      });
    });

    const consentInput = form.elements.namedItem("consent");
    consentInput?.addEventListener("change", () => {
      showFieldError(consentInput, validators.consent(consentInput.checked));
    });

    const handoffBox = document.getElementById("enquiry-prepared");
    const handoffText = document.getElementById("enquiry-prepared-text");
    const mailtoBtn = document.getElementById("enquiry-mailto-link");
    const copyBtn = document.getElementById("enquiry-copy-btn");
    const copyStatus = document.getElementById("enquiry-copy-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let firstInvalid = null;
      let errorCount = 0;
      ["fullName", "workEmail", "service", "projectDescription"].forEach((name) => {
        const input = form.elements.namedItem(name);
        if (!input) return;
        const msg = validators[name](input.value);
        showFieldError(input, msg);
        if (msg) {
          errorCount += 1;
          if (!firstInvalid) firstInvalid = input;
        }
      });

      if (consentInput) {
        const consentMsg = validators.consent(consentInput.checked);
        showFieldError(consentInput, consentMsg);
        if (consentMsg) {
          errorCount += 1;
          if (!firstInvalid) firstInvalid = consentInput;
        }
      }

      if (firstInvalid) {
        if (statusNote) {
          statusNote.textContent = `Please complete ${errorCount} highlighted ${errorCount === 1 ? "field" : "fields"} above.`;
          statusNote.className = "form-status-note is-error";
        }
        firstInvalid.focus();
        if (handoffBox) handoffBox.hidden = true;
        return;
      }

      const fullName = form.elements.namedItem("fullName").value.trim();
      const workEmail = form.elements.namedItem("workEmail").value.trim();
      if (company) { /* keep optional values safe */ }
      const companyName = (form.elements.namedItem("company")?.value || "").trim() || "Not provided";
      const service = form.elements.namedItem("service").value;
      const description = form.elements.namedItem("projectDescription").value.trim();

      const bodyLines = [
        `Full Name: ${fullName}`,
        `Work Email: ${workEmail}`,
        `Company: ${companyName}`,
        `Area of Need: ${service}`,
        "Consent Confirmed: Yes (details provided to respond to this enquiry)",
        "",
        "Project Overview:",
        description
      ].join("\n");

      const subject = `Project Enquiry — ${fullName} (${service})`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;

      if (submitBtn) submitBtn.setAttribute("aria-busy", "true");
      if (statusNote) {
        statusNote.textContent = "Prepared brief — opening your email client now…";
        statusNote.className = "form-status-note is-ready";
      }

      if (handoffText) handoffText.textContent = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${bodyLines}`;
      if (mailtoBtn) mailtoBtn.setAttribute("href", mailtoUrl);
      if (copyStatus) copyStatus.textContent = "";
      if (handoffBox) {
        handoffBox.hidden = false;
        handoffBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
      }

      window.setTimeout(() => {
        if (submitBtn) submitBtn.removeAttribute("aria-busy");
        if (statusNote) {
          statusNote.textContent = "Enquiry prepared below. Send via your email client or copy the text.";
        }
      }, 300);

      window.location.href = mailtoUrl;
    });

    copyBtn?.addEventListener("click", async () => {
      const text = handoffText?.textContent || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        if (copyStatus) copyStatus.textContent = "Brief text copied to your clipboard.";
      } catch (_) {
        if (copyStatus) copyStatus.textContent = "Clipboard access unavailable — please copy the text above manually.";
      }
    });
  }

  function initExperienceStepper() {
    const root = document.querySelector("[data-exp-pipeline]");
    if (!root) return;

    const stages = [
      {
        num: "STAGE 01",
        title: "Verify commercial, redistribution and attribution terms before ingestion.",
        detail: "Public datasets are audited at source. For example, Olist Kaggle data (CC BY-NC-SA 4.0) was excluded due to NonCommercial terms and substituted with DataCo (Mendeley Data, CC BY 4.0)."
      },
      {
        num: "STAGE 02",
        title: "Drop direct/masked identifiers and enforce schema and uniqueness checks.",
        detail: "Emails, names, passwords, street addresses and image URLs are dropped immediately in Python before asserting unique Order Item IDs and valid dates."
      },
      {
        num: "STAGE 03",
        title: "Deduplicate multi-item orders to eliminate inflated KPIs and averages.",
        detail: "Because one order can span up to 5 categories across multiple line items, order-level metrics (orders, AOV, delivery days) are deduplicated at Order Id grain."
      },
      {
        num: "STAGE 04",
        title: "Compress 95 MB raw CSV into a 324 KB filterable analytical payload.",
        detail: "Instead of shipping millions of raw cells to the browser, Pandas aggregates exact fact cubes across months, markets, categories and shipping modes."
      },
      {
        num: "STAGE 05",
        title: "Every KPI card and chart recalculates from the same filtered slice.",
        detail: "Lazy-loaded visualisations react instantaneously in the browser with clear formula definitions, data limitations and evidence-backed insights."
      }
    ];

    const btns = root.querySelectorAll("[data-exp-stage]");
    const numEl = root.querySelector("[data-arch-num]");
    const titleEl = root.querySelector("[data-arch-title]");
    const detailEl = root.querySelector("[data-arch-detail]");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = stages[Number(btn.dataset.expStage)];
        if (!s) return;
        btns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        if (numEl) numEl.textContent = s.num;
        if (titleEl) titleEl.textContent = s.title;
        if (detailEl) detailEl.textContent = s.detail;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrollOrientation();
    initRevealsAndMicro();
    initHeroEcosystem();
    initProblemExplorer();
    initServiceStudio();
    initStudioDashboard();
    initTechMatrix();
    initProcessThread();
    initAccordions();
    initContactForm();
    initExperienceStepper();
  });
})();
