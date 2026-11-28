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
     6. Raw Data to Business Intelligence Stepper
     ------------------------------------------------------------------------ */
  function initRawToBiStepper() {
    const root = document.querySelector("[data-raw-to-bi]");
    if (!root) return;

    const stages = [
      {
        num: "01 · RAW DATA & GOVERNANCE",
        title: "Controlled ingestion, licence verification and privacy stripping",
        detail: "Before processing starts, we audit dataset rights (CC BY 4.0), strip sensitive fields (customer names, emails, masked keys, street addresses), and isolate raw files outside production assets.",
        why: "Prevents compliance surprises, keeps personal data out of analytical layers, and guarantees raw files never clog reporting performance."
      },
      {
        num: "02 · DATA ENGINEERING & CLEANING",
        title: "Automated schema validation, date parsing and status isolation",
        detail: "Python and Pandas pipelines verify unique Order Item IDs (180,519 rows), parse 37 calendar months cleanly, normalise Spanish country names, and separate canceled/fraud records from active dispatches.",
        why: "Eliminates silent upstream failures and prevents stale or canceled records from skewing executive totals."
      },
      {
        num: "03 · DATA MODELLING",
        title: "Order-grain deduplication and multi-dimensional cubes",
        detail: "Because a single Order Id can span up to 5 categories, order-level metrics are deduplicated at Order Id grain (65,752 unique orders) into compact monthly/market/category/mode cubes (324 KB).",
        why: "Eliminates subtle double-counting in dashboards while shrinking 95 MB raw CSVs by over 99% for rapid exploration."
      },
      {
        num: "04 · ANALYTICS & KPI ENGINEERING",
        title: "Explicit metric formulas paired with visual cross-filtering",
        detail: "Every KPI (Realised Net Sales, AOV, Avg Delivery Days, On-Time Rate) and chart reads from the identical filtered population with clickable categories, markets and shipping modes.",
        why: "Builds executive trust when sales, finance and operations see identical reconciled definitions across every chart."
      },
      {
        num: "05 · BUSINESS DECISIONS",
        title: "Surface real bottlenecks rather than passive numbers",
        detail: "Dynamic observations highlight concrete gaps — such as First Class SLA promises running 100% late against multi-day physical transit — paired directly with next-step recommendations.",
        why: "Turns passive reporting into clear operational priorities around SLAs, high-margin lines and regional planning."
      }
    ];

    const btns = root.querySelectorAll("[data-exp-stage]");
    const numEl = root.querySelector("[data-arch-num]");
    const titleEl = root.querySelector("[data-arch-title]");
    const detailEl = root.querySelector("[data-arch-detail]");
    const whyEl = root.querySelector("[data-arch-why]");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = stages[Number(btn.dataset.expStage)];
        if (!s) return;
        btns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        if (numEl) numEl.textContent = s.num;
        if (titleEl) titleEl.textContent = s.title;
        if (detailEl) detailEl.textContent = s.detail;
        if (whyEl) whyEl.textContent = s.why;
      });
    });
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

  document.addEventListener("DOMContentLoaded", () => {
    initScrollOrientation();
    initRevealsAndMicro();
    initHeroEcosystem();
    initProblemExplorer();
    initServiceStudio();
    initRawToBiStepper();
    initTechMatrix();
    initProcessThread();
    initAccordions();
    initContactForm();
  });
})();
