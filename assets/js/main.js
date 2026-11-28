/**
 * Sushil Consulting — Creative Experience & Interactive Studio Controllers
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
     1. Sticky Orientation, Reading Progress & Mobile Sheet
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
        { rootMargin: "-32% 0px -52% 0px", threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    const menuToggle = document.getElementById("menu-toggle");
    const mobileSheet = document.getElementById("mobile-nav-sheet");
    if (menuToggle && mobileSheet) {
      const setSheet = (open) => {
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
     3. Living Hero Ecosystem (Direct SVG Node Hover/Tap + Wire Illumination)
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
        desc: "Account hierarchies, invoices and renewals align cleanly so sales and finance look at identical figures.",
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
        title: "Catch anomalies before they reach reporting",
        desc: "SQL and PySpark jobs enforce schema contracts, deduplication and row-count checks automatically.",
        bars: ["96%", "99%", "95%"],
        wires: ["operations-pipeline", "crm-pipeline", "apps-pipeline", "pipeline-warehouse", "pipeline-analytics"]
      },
      warehouse: {
        label: "FOUNDATION · STRUCTURED LAYER",
        title: "Governed cloud tables ready for every team",
        desc: "Dimensional models organise raw extracts into documented, reusable business entities.",
        bars: ["94%", "98%", "96%"],
        wires: ["pipeline-warehouse", "warehouse-analytics"]
      },
      analytics: {
        label: "DECISION LAYER · ACTIONABLE BI",
        title: "Turn structured data into confident decisions",
        desc: "Power BI and Tableau views update on schedule with consistent KPI definitions across leadership.",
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
        shell.style.transform = `perspective(1200px) rotateY(${(x * 2.6).toFixed(2)}deg) rotateX(${(-y * 2.2).toFixed(2)}deg)`;
      });
      shell.addEventListener("mouseleave", () => {
        shell.style.transform = "";
      });
    }

    activateNode("operations");
  }

  /* ------------------------------------------------------------------------
     4. Sticky Problem-to-Solution Storytelling
     ------------------------------------------------------------------------ */
  function initProblemExplorer() {
    const root = document.querySelector("[data-problem-story]");
    if (!root) return;

    const problems = {
      disconnected: {
        header: "01 · DISCONNECTED DATA SYSTEMS",
        looks: "Sales data sits in a CRM, billing lives in accounting software, operations run in spreadsheets, and customer activity sits in another tool. Teams export CSVs and match IDs by hand.",
        matters: "When systems do not share a common structure, every report requires manual assembly and no single view reflects the whole business.",
        unresolved: "Time lost to reconciliation grows as transaction volume rises, and leaders make decisions from partial or out-of-date snapshots.",
        help: "We design reliable ingestion and integration workflows that bring key operational systems into one structured, consistent data foundation."
      },
      unreliable: {
        header: "02 · UNRELIABLE DATA PIPELINES",
        looks: "Scheduled jobs fail quietly overnight, duplicate rows creep into summary tables, or minor changes in a source system break downstream spreadsheets without warning.",
        matters: "Once business leaders spot incorrect figures in a weekly report, confidence in the entire analytics setup drops quickly.",
        unresolved: "Technical and finance teams end up firefighting broken loads every week instead of improving operations or answering strategic questions.",
        help: "We diagnose bottlenecks, refactor brittle transformations and add automated data quality and schema checks so issues are caught early."
      },
      visibility: {
        header: "03 · LIMITED VISIBILITY",
        looks: "Teams receive dense tables or dozens of disconnected charts each month, yet still cannot answer basic questions about margin by segment, fulfilment delays or retention.",
        matters: "Reporting is only valuable when it clarifies what changed, why it changed and where attention is needed.",
        unresolved: "Decisions rely on gut feel or late hindsight rather than timely, shared operational evidence.",
        help: "We align KPI definitions with decision-makers first, then build structured data models and clear dashboards focused on actionable measures."
      },
      complexity: {
        header: "04 · GROWING DATA COMPLEXITY",
        looks: "Early scripts and one-off spreadsheets worked when the company was smaller, but new products, regions or enterprise tools have turned the setup into a maze only one person understands.",
        matters: "Undocumented, tightly coupled workflows slow down new initiatives and create operational risk around data access and security.",
        unresolved: "Every new reporting request takes longer to deliver, and onboarding new team members or tools becomes fragile.",
        help: "We introduce modular cloud data architecture, clear naming conventions, role-based access practices and clean documentation."
      },
      manual: {
        header: "05 · MANUAL REPORTING PROCESSES",
        looks: "Skilled analysts or operations managers spend Monday mornings or month-end copying files, fixing date formats, running VLOOKUPs and pasting charts into slide decks.",
        matters: "Skilled people get stuck doing repetitive data plumbing, and manual formatting introduces avoidable human error.",
        unresolved: "Reporting bottlenecks delay leadership reviews and prevent teams from exploring higher-value improvements.",
        help: "We automate extraction, cleansing, transformation and dashboard refresh schedules so recurring reports run reliably without manual assembly."
      }
    };

    let activeKey = "disconnected";
    let activeView = "fragmented";

    const btns = root.querySelectorAll("[data-challenge]");
    const viewBtns = root.querySelectorAll("[data-eco-view]");
    const headerEl = root.querySelector("[data-prob-header]");
    const looksEl = root.querySelector("[data-prob-looks]");
    const mattersEl = root.querySelector("[data-prob-matters]");
    const unresEl = root.querySelector("[data-prob-unresolved]");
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
      if (unresEl) unresEl.textContent = p.unresolved;
      if (helpEl) helpEl.textContent = p.help;
    };

    btns.forEach((b) => b.addEventListener("click", () => { activeKey = b.dataset.challenge; render(); }));
    viewBtns.forEach((b) => b.addEventListener("click", () => { activeView = b.dataset.ecoView; render(); }));
  }

  /* ------------------------------------------------------------------------
     5. Interactive Product-Style Service Explorer
     ------------------------------------------------------------------------ */
  function initServiceStudio() {
    const root = document.querySelector("[data-service-studio]");
    if (!root) return;

    const services = [
      {
        title: "Data Pipeline Rescue",
        formValue: "Data Pipeline Rescue",
        tone: "mint",
        org: "Organisations where scheduled loads break, numbers fail to reconcile across platforms, or analysts spend hours patching CSVs by hand.",
        problem: "Broken scheduled jobs, silent schema drift, duplicate records and point-to-point scripts that only one person knows how to restart.",
        solution: "We trace end-to-end lineage, isolate failure bottlenecks, refactor transformations for idempotency and introduce automated validation gates.",
        visual: ["Audit & Trace", "Failure points isolated", "Refactor & Validate", "Schema + tie-out gates", "Automated Run", "Monitored & documented"],
        activities: [
          "ETL and ELT pipeline assessment",
          "Data integration troubleshooting",
          "Data transformation improvements",
          "Data quality checks and validation",
          "Pipeline monitoring and reliability improvements",
          "Workflow automation & documentation"
        ],
        deliverables: [
          "Pipeline and workflow assessment",
          "Identified bottlenecks and issues",
          "Recommended remediation plan",
          "Improved pipeline implementation, where agreed",
          "Validation and documentation"
        ],
        tech: ["Python", "SQL", "PySpark", "IICS", "AWS", "Azure"]
      },
      {
        title: "Analytics & Reporting Accelerator",
        formValue: "Analytics & Reporting",
        tone: "blue",
        org: "Leadership, finance and operations teams whose departments report conflicting figures or wait days for manual management packs.",
        problem: "Metrics calculated differently inside separate spreadsheets, slow ad-hoc queries and crowded dashboards that hide what actually changed.",
        solution: "We align KPI definitions with stakeholders first, model clean warehouse tables and build automated Power BI or Tableau views on top.",
        visual: ["Align Metrics", "Shared KPI rules", "Semantic Model", "Clean star schema", "Executive BI", "Automated refresh"],
        activities: [
          "Business intelligence dashboard development",
          "KPI design and reporting frameworks",
          "Dimensional data modelling & SQL analysis",
          "Power BI, Tableau, DAX & Power Query builds",
          "Reporting automation & consolidation",
          "Existing dashboard improvement"
        ],
        deliverables: [
          "Reporting requirements assessment",
          "KPI and metric definitions",
          "Data model and dashboard design",
          "Interactive reporting dashboards",
          "Documentation and handover"
        ],
        tech: ["Snowflake", "Databricks", "SQL", "Power BI", "Tableau", "DAX", "Power Query"]
      },
      {
        title: "Data Engineering Delivery Partner",
        formValue: "Data Engineering Partnership",
        tone: "blush",
        org: "Software development companies, BI and analytics consultancies, cloud implementation partners, SaaS businesses and teams with temporary delivery gaps.",
        problem: "Client commitments or product roadmaps stall when specialist ETL, cloud integration or analytics engineering workloads spike ahead of hiring.",
        solution: "We plug cleanly into your repository, sprint cadence and quality standards — owning scoped data workstreams with clear documentation and handover.",
        visual: ["Align Scope", "Shared Git & standards", "Co-Deliver", "Pipelines & BI layers", "Clean Handover", "Runbooks & review"],
        activities: [
          "ETL/ELT & cloud data integration",
          "Python, SQL, Databricks & Snowflake workflows",
          "AWS and Azure data services delivery",
          "Analytics engineering & dashboard delivery",
          "Defined project-based or scoped support",
          "Behind-the-scenes delivery (subject to arrangement)"
        ],
        deliverables: [
          "Defined project-based delivery",
          "Scoped implementation support",
          "Production-ready code & PR reviews",
          "Architecture & runbook documentation",
          "Smooth handover to your team"
        ],
        tech: ["Python", "SQL", "PySpark", "Snowflake", "Databricks", "AWS", "Azure", "Workday", "Visier"]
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

    ctaEl?.addEventListener("click", () => {
      const formSelect = document.getElementById("enquiry-service");
      if (formSelect && ctaEl.dataset.prefillService) {
        formSelect.value = ctaEl.dataset.prefillService;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Functional Illustrative Analytics Studio (Multi-Filter + SVG Chart)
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

      // Update KPI cards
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

      // Compute SVG coordinates for the selected KPI series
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
     7. Technology Group Explorer & Connected 4-Stage Process Thread
     ------------------------------------------------------------------------ */
  function initTechExplorer() {
    const root = document.querySelector("[data-tech-explorer]");
    if (!root) return;

    const groups = {
      processing: {
        title: "Programming and data processing",
        tools: ["Python", "SQL", "PySpark"],
        role: "Used to extract data from APIs and databases, clean and reshape records, run automated quality checks and process larger datasets reliably without manual intervention."
      },
      platforms: {
        title: "Cloud and data platforms",
        tools: ["AWS", "Azure", "Snowflake", "Databricks"],
        role: "Provide scalable storage, compute, workflow orchestration and governed data warehousing so growing businesses do not outgrow local files or fragile scripts."
      },
      bi: {
        title: "Business intelligence",
        tools: ["Power BI", "Tableau", "DAX", "Power Query"],
        role: "Transform curated data models into clear KPI frameworks, interactive executive dashboards and automated recurring reports teams can explore safely."
      },
      enterprise: {
        title: "Enterprise integration",
        tools: ["IICS", "Workday", "Visier"],
        role: "Support structured enterprise system integrations, workforce data reconciliation, role-based security reviews and access governance."
      }
    };

    const btns = root.querySelectorAll("[data-tech-key]");
    const titleEl = root.querySelector("[data-tech-title]");
    const roleEl = root.querySelector("[data-tech-role]");
    const badgesEl = root.querySelector("[data-tech-badges]");

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = groups[btn.dataset.techKey];
        if (!g) return;
        btns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        if (titleEl) titleEl.textContent = g.title;
        if (roleEl) roleEl.textContent = g.role;
        if (badgesEl) {
          badgesEl.replaceChildren(
            ...g.tools.map((tool) => {
              const span = document.createElement("span");
              span.className = "tech-tool-badge";
              span.textContent = tool;
              return span;
            })
          );
        }
      });
    });
  }

  function initProcessThread() {
    const root = document.querySelector("[data-journey]");
    if (!root) return;

    const steps = {
      "01": {
        kicker: "STAGE 01 · UNDERSTAND",
        title: "Learn about the business, existing systems, stakeholders and the actual decision bottleneck.",
        details: "We begin by understanding what decisions are hard today, where information originates and who relies on the outputs — ensuring technical scope stays anchored to real operational value.",
        activities: ["Stakeholder discovery conversation", "Review of current spreadsheets & tools", "Definition of practical target outcomes"],
        output: "Shared clarity on priorities, constraints and scope boundaries.",
        fill: "12%"
      },
      "02": {
        kicker: "STAGE 02 · ASSESS",
        title: "Identify bottlenecks, dependencies, data quality risks and agree a clear proposal.",
        details: "We inspect existing pipelines, schemas, manual handoffs and metric rules to pinpoint root causes, then agree deliverables, milestones and responsibilities in writing before building.",
        activities: ["Pipeline & query bottleneck review", "Data quality & reconciliation gap check", "Written proposal, milestones & scope sign-off"],
        output: "Prioritised technical plan and agreed scope of work.",
        fill: "40%"
      },
      "03": {
        kicker: "STAGE 03 · BUILD",
        title: "Implement the data pipelines, cloud warehouse models or BI reporting in structured increments.",
        details: "We develop modular ETL/ELT workflows, clean dimensional tables and executive dashboards with automated validation checks and regular progress check-ins.",
        activities: ["Modular SQL, Python or PySpark engineering", "Automated schema & completeness gates", "Power BI or Tableau semantic model & views"],
        output: "Working, tested pipelines and reporting layers in your environment.",
        fill: "70%"
      },
      "04": {
        kicker: "STAGE 04 · IMPROVE",
        title: "Validate outputs against baselines, document the system and support evolution as needs grow.",
        details: "We reconcile figures with business owners, deliver practical operational runbooks and walk your team through day-to-day maintenance so ownership transfers cleanly.",
        activities: ["Baseline metric tie-out & user validation", "Architecture & runbook documentation", "Team walkthrough & iterative refinement"],
        output: "Validated outputs, clear documentation and confident ownership.",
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
     8. The Data Brief Category Filtering, Accordions & Functional Mailto Form
     ------------------------------------------------------------------------ */
  function initDataBrief() {
    const root = document.querySelector("[data-brief-section]");
    if (!root) return;

    const filterBtns = root.querySelectorAll("[data-brief-filter]");
    const catCards = root.querySelectorAll("[data-brief-cat-card]");
    const items = root.querySelectorAll("[data-brief-item]");
    const emptyBox = root.querySelector("[data-brief-empty]");
    const resetBtn = root.querySelector("[data-brief-reset]");
    const countEl = root.querySelector("[data-brief-count]");

    const applyFilter = (category) => {
      let visibleCount = 0;
      filterBtns.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.briefFilter === category));
      });
      catCards.forEach((card) => {
        card.setAttribute("aria-pressed", String(card.dataset.briefCatCard === category));
      });
      items.forEach((item) => {
        const match = category === "all" || item.dataset.briefCategory === category;
        item.classList.toggle("is-hidden", !match);
        if (match) visibleCount += 1;
      });
      if (emptyBox) emptyBox.hidden = visibleCount > 0;
      if (countEl) {
        countEl.textContent =
          category === "all"
            ? `Showing all ${visibleCount} ${visibleCount === 1 ? "item" : "items"}`
            : `Showing ${visibleCount} matching ${visibleCount === 1 ? "item" : "items"}`;
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.briefFilter));
    });
    catCards.forEach((card) => {
      card.addEventListener("click", () => {
        const key = card.dataset.briefCatCard;
        const alreadyActive = card.getAttribute("aria-pressed") === "true";
        applyFilter(alreadyActive ? "all" : key);
      });
    });
    resetBtn?.addEventListener("click", () => applyFilter("all"));
  }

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

    const validators = {
      fullName: (v) => (v.trim().length < 2 ? "Please enter your full name (at least 2 characters)." : ""),
      workEmail: (v) => {
        const t = v.trim();
        if (!t) return "Please enter your work email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)
          ? ""
          : "Please enter a valid work email address (for example, name@company.com).";
      },
      service: (v) => (!v ? "Please select what you need help with." : ""),
      projectDescription: (v) =>
        v.trim().length < 15
          ? "Please share a short overview (at least 15 characters) of your requirement."
          : "",
      consent: (checked) => (!checked ? "Please confirm consent so we can prepare your email enquiry." : "")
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
      ["fullName", "workEmail", "service", "projectDescription"].forEach((name) => {
        const input = form.elements.namedItem(name);
        if (!input) return;
        const msg = validators[name](input.value);
        showFieldError(input, msg);
        if (msg && !firstInvalid) firstInvalid = input;
      });

      if (consentInput) {
        const consentMsg = validators.consent(consentInput.checked);
        showFieldError(consentInput, consentMsg);
        if (consentMsg && !firstInvalid) firstInvalid = consentInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        if (handoffBox) handoffBox.hidden = true;
        return;
      }

      const fullName = form.elements.namedItem("fullName").value.trim();
      const workEmail = form.elements.namedItem("workEmail").value.trim();
      const company = (form.elements.namedItem("company")?.value || "").trim() || "Not provided";
      const jobTitle = (form.elements.namedItem("jobTitle")?.value || "").trim() || "Not provided";
      const service = form.elements.namedItem("service").value;
      const contactMethod = (form.elements.namedItem("contactMethod")?.value || "").trim() || "No preference";
      const description = form.elements.namedItem("projectDescription").value.trim();

      const bodyLines = [
        `Full Name: ${fullName}`,
        `Work Email: ${workEmail}`,
        `Company: ${company}`,
        `Job Title: ${jobTitle}`,
        `What You Need Help With: ${service}`,
        `Preferred Contact Method: ${contactMethod}`,
        "Consent Confirmed: Yes (information provided to respond to this enquiry)",
        "",
        "Requirement Overview:",
        description
      ].join("\n");

      const subject = `New Sushil Consulting Enquiry — ${fullName}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;

      if (handoffText) handoffText.textContent = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${bodyLines}`;
      if (mailtoBtn) mailtoBtn.setAttribute("href", mailtoUrl);
      if (copyStatus) copyStatus.textContent = "";
      if (handoffBox) {
        handoffBox.hidden = false;
        handoffBox.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "nearest" });
      }

      window.location.href = mailtoUrl;
    });

    copyBtn?.addEventListener("click", async () => {
      const text = handoffText?.textContent || "";
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        if (copyStatus) copyStatus.textContent = "Email text copied to your clipboard.";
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
    initStudioDashboard();
    initTechExplorer();
    initProcessThread();
    initDataBrief();
    initAccordions();
    initContactForm();
  });
})();
