/**
 * Sushil Consulting — Continuous Experience Interactive Controllers
 * Frontend-only: zero backend APIs, zero browser persistence, full keyboard & reduced-motion support.
 */

(function () {
  "use strict";

  const CONTACT_EMAIL = "sushil.mediation@gmail.com";
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
     2. Scroll Reveals
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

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

  /* ------------------------------------------------------------------------
     3. Hero Ecosystem Interaction
     ------------------------------------------------------------------------ */
  function initHeroEcosystem() {
    const stage = document.querySelector("[data-hero-stage]");
    if (!stage) return;

    const specs = {
      sources: {
        label: "01 · CONNECTED ECOSYSTEMS",
        title: "Bring scattered business systems together",
        desc: "Connect applications, spreadsheets and operational databases into one consistent foundation.",
        bars: ["88%", "94%", "91%"]
      },
      foundation: {
        label: "02 · RELIABLE PIPELINES",
        title: "Catch inconsistencies before they reach reports",
        desc: "Schema contracts, completeness gates and reconciliation checks keep pipelines dependable.",
        bars: ["95%", "98%", "94%"]
      },
      decisions: {
        label: "03 · ACTIONABLE INSIGHTS",
        title: "Turn complex information into clear decisions",
        desc: "Consistent KPI definitions and automated dashboards let teams focus on what to do next.",
        bars: ["92%", "96%", "98%"]
      }
    };

    const btns = stage.querySelectorAll("[data-hero-node]");
    const labelEl = stage.querySelector("[data-hero-label]");
    const titleEl = stage.querySelector("[data-hero-title]");
    const descEl = stage.querySelector("[data-hero-desc]");
    const bar1 = stage.querySelector("[data-bar-1]");
    const bar2 = stage.querySelector("[data-bar-2]");
    const bar3 = stage.querySelector("[data-bar-3]");

    const selectNode = (key) => {
      const s = specs[key];
      if (!s) return;
      btns.forEach((b) => b.classList.toggle("is-active", b.dataset.heroNode === key));
      if (labelEl) labelEl.textContent = s.label;
      if (titleEl) titleEl.textContent = s.title;
      if (descEl) descEl.textContent = s.desc;
      if (bar1) bar1.style.width = s.bars[0];
      if (bar2) bar2.style.width = s.bars[1];
      if (bar3) bar3.style.width = s.bars[2];
    };

    btns.forEach((btn) => {
      const key = btn.dataset.heroNode;
      btn.addEventListener("mouseenter", () => selectNode(key));
      btn.addEventListener("focus", () => selectNode(key));
      btn.addEventListener("click", () => selectNode(key));
    });
  }

  /* ------------------------------------------------------------------------
     4. 5-Problem Explorer
     ------------------------------------------------------------------------ */
  function initProblemExplorer() {
    const root = document.querySelector("[data-problem-story]");
    if (!root) return;

    const problems = {
      disconnected: {
        header: "01 · DISCONNECTED DATA SYSTEMS",
        looks: "Sales data sits in a CRM, billing lives in accounting software, operations run in spreadsheets, and customer activity sits in another tool. Teams spend hours exporting CSVs and matching names or IDs by hand.",
        matters: "When systems do not share a common structure, every report requires manual assembly and no single view reflects the whole business.",
        unresolved: "Time lost to reconciliation grows as transaction volume rises, and teams make decisions from partial or out-of-date snapshots.",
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
     5. Pre-fill Service Dropdown from Service CTA Clicks
     ------------------------------------------------------------------------ */
  function initServicePrefill() {
    const selectEl = document.getElementById("enquiry-service");
    if (!selectEl) return;
    document.querySelectorAll("[data-prefill-service]").forEach((link) => {
      link.addEventListener("click", () => {
        const val = link.dataset.prefillService;
        if (val) selectEl.value = val;
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Illustrative Product Demo
     ------------------------------------------------------------------------ */
  function initProductDemo() {
    const root = document.querySelector("[data-product-demo]");
    if (!root) return;

    const specs = {
      health: {
        k: ["4 / 4", "98.6%", "Scheduled", "Aligned"],
        s: ["ERP, CRM, Billing, Ops (Sample)", "Schema & completeness gates", "Automated daily & hourly runs", "Single KPI layer across teams"],
        snapshot: {
          title: "Illustrative Pipeline Reliability Trend",
          bars: [54, 63, 74, 83, 91, 96],
          notes: ["Sample P1 · 54% baseline run stability", "Sample P2 · 63% retry logic added", "Sample P3 · 74% SQL refactoring", "Sample P4 · 83% schema validation", "Sample P5 · 91% automated alerting", "Sample P6 · 96% scheduled run consistency"]
        },
        compare: {
          title: "Manual Scripts vs Orchestrated Pipelines (Sample)",
          bars: [34, 42, 46, 79, 89, 96],
          notes: ["Before 1 · 34% manual script stability", "Before 2 · 42% ad-hoc checks", "Before 3 · 46% fragile handoffs", "After 1 · 79% modular ELT", "After 2 · 89% quality gates active", "After 3 · 96% reliable orchestration"]
        },
        before: "Manual CSV exports & conflicting reports",
        after: "Validated warehouse & automated BI",
        benefit: "Leaders act on trusted metrics immediately"
      },
      quality: {
        k: ["99.1%", "0", "100%", "Tracked"],
        s: ["Sample completeness pass rate", "Unguarded schema drifts", "Primary-key uniqueness checks", "Source-to-target lineage"],
        snapshot: {
          title: "Illustrative Data Quality Gate Score",
          bars: [50, 66, 77, 86, 93, 98],
          notes: ["Sample P1 · 50% unvalidated inputs", "Sample P2 · 66% deduplication rules", "Sample P3 · 77% null assertions", "Sample P4 · 86% referential checks", "Sample P5 · 93% anomaly alerts", "Sample P6 · 98% governed quality score"]
        },
        compare: {
          title: "Upstream Issue Detection Speed (Sample)",
          bars: [28, 36, 44, 82, 91, 97],
          notes: ["Before 1 · Caught after reporting", "Before 2 · Manual spot checks", "Before 3 · Weekly audit lag", "After 1 · Schema contract gates", "After 2 · Automated tie-outs", "After 3 · Real-time exception routing"]
        },
        before: "Duplicates & missing records reaching leadership decks",
        after: "Automated validation gates before BI refresh",
        benefit: "Anomalies are caught at ingestion, not in board reviews"
      },
      performance: {
        k: ["1 Model", "Aligned", "Daily", "Visible"],
        s: ["Shared semantic metric layer", "Cross-team KPI definitions", "Automated morning refresh", "Margin, cohort & SLA tracking"],
        snapshot: {
          title: "Illustrative Business KPI Visibility Index",
          bars: [44, 58, 71, 82, 90, 95],
          notes: ["Sample P1 · Fragmented departmental sheets", "Sample P2 · Core metrics defined", "Sample P3 · Dimensional model live", "Sample P4 · Executive overview launched", "Sample P5 · Operational drill-downs", "Sample P6 · Unified performance visibility"]
        },
        compare: {
          title: "Metric Consistency Across Teams (Sample)",
          bars: [36, 41, 45, 84, 92, 97],
          notes: ["Before 1 · Conflicting margin formulas", "Before 2 · Manual tab edits", "Before 3 · Delayed month-end view", "After 1 · Semantic warehouse model", "After 2 · Shared BI definitions", "After 3 · Aligned decision-ready views"]
        },
        before: "Different departments presenting conflicting numbers",
        after: "Single semantic model for Power BI & Tableau",
        benefit: "Teams evaluate performance drivers instead of debating math"
      },
      automation: {
        k: ["Automated", "Zero CSV", "Repeatable", "Audited"],
        s: ["Scheduled reporting pipeline", "Manual stitching removed", "Versioned SQL logic", "Documented transformations"],
        snapshot: {
          title: "Illustrative Reporting Automation Progress",
          bars: [38, 54, 68, 80, 89, 94],
          notes: ["Sample P1 · Manual weekly compilation", "Sample P2 · Source connectors automated", "Sample P3 · SQL transforms modularised", "Sample P4 · Scheduled warehouse refresh", "Sample P5 · Automated BI distribution", "Sample P6 · End-to-end automated reporting"]
        },
        compare: {
          title: "Manual Effort Reduction Curve (Sample)",
          bars: [30, 38, 42, 80, 88, 95],
          notes: ["Before 1 · Hours spent preparing decks", "Before 2 · Copy-paste reconciliation", "Before 3 · Key-person dependency", "After 1 · Scheduled ingestion", "After 2 · Tested transformations", "After 3 · Automated reporting cadence"]
        },
        before: "Recurring manual exports every week and month-end",
        after: "Tested pipelines refreshing executive views automatically",
        benefit: "Analysts focus on insight instead of manual assembly"
      }
    };

    let activeTab = "health";
    let activeView = "snapshot";
    let activeBar = 5;

    const tabs = root.querySelectorAll("[data-demo-tab]");
    const views = root.querySelectorAll("[data-demo-view]");
    const bars = root.querySelectorAll("[data-demo-bar]");
    const chartTitle = root.querySelector("[data-demo-chart-title]");
    const tooltip = root.querySelector("[data-demo-tooltip]");
    const beforeEl = root.querySelector("[data-demo-before]");
    const afterEl = root.querySelector("[data-demo-after]");
    const benefitEl = root.querySelector("[data-demo-benefit]");

    const updateTooltip = () => {
      const viewObj = specs[activeTab]?.[activeView];
      if (!viewObj || !tooltip) return;
      tooltip.textContent = viewObj.notes[activeBar] || viewObj.notes[0];
      bars.forEach((b, i) => b.classList.toggle("is-active", i === activeBar));
    };

    const render = () => {
      const spec = specs[activeTab];
      const viewObj = spec?.[activeView];
      if (!spec || !viewObj) return;
      tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.demoTab === activeTab)));
      views.forEach((v) => v.setAttribute("aria-pressed", String(v.dataset.demoView === activeView)));
      for (let i = 0; i < 4; i++) {
        const kEl = root.querySelector(`[data-demo-k${i + 1}]`);
        const sEl = root.querySelector(`[data-demo-s${i + 1}]`);
        if (kEl) kEl.textContent = spec.k[i];
        if (sEl) sEl.textContent = spec.s[i];
      }
      if (chartTitle) chartTitle.textContent = viewObj.title;
      if (beforeEl) beforeEl.textContent = spec.before;
      if (afterEl) afterEl.textContent = spec.after;
      if (benefitEl) benefitEl.textContent = spec.benefit;
      bars.forEach((b, i) => { b.style.height = `${viewObj.bars[i]}%`; });
      updateTooltip();
    };

    tabs.forEach((t) => t.addEventListener("click", () => { activeTab = t.dataset.demoTab; render(); }));
    views.forEach((v) => v.addEventListener("click", () => { activeView = v.dataset.demoView; render(); }));
    bars.forEach((b) => {
      const idx = Number(b.dataset.demoBar);
      b.addEventListener("mouseenter", () => { activeBar = idx; updateTooltip(); });
      b.addEventListener("focus", () => { activeBar = idx; updateTooltip(); });
      b.addEventListener("click", () => { activeBar = idx; updateTooltip(); });
    });
  }

  /* ------------------------------------------------------------------------
     7. Technology Group Explorer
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

  /* ------------------------------------------------------------------------
     8. 5-Step Engagement Process
     ------------------------------------------------------------------------ */
  function initProcessJourney() {
    const root = document.querySelector("[data-journey]");
    if (!root) return;

    const steps = {
      "01": {
        kicker: "STEP 01 · DISCOVERY",
        title: "Understand the business context, existing systems, stakeholders and objectives.",
        details: "We start with a focused conversation around what decisions are currently difficult, where data originates and who relies on the outputs.",
        output: "Shared clarity on business priorities and problem boundaries."
      },
      "02": {
        kicker: "STEP 02 · ASSESSMENT",
        title: "Review the current environment, identify technical constraints and establish priorities.",
        details: "We inspect existing pipelines, spreadsheets, data quality pain points and platform capabilities to pinpoint root causes rather than symptoms.",
        output: "Clear technical diagnosis and prioritised options for moving forward."
      },
      "03": {
        kicker: "STEP 03 · PROPOSAL AND SCOPE",
        title: "Agree on deliverables, responsibilities, milestones and the scope of work.",
        details: "Before implementation begins, both sides align on what will be built, how success will be checked, realistic timelines and commercial terms.",
        output: "Written scope with clear deliverables and milestones."
      },
      "04": {
        kicker: "STEP 04 · IMPLEMENTATION",
        title: "Build, improve or integrate the required data solution.",
        details: "We develop modular pipelines, data models or dashboards in structured increments with regular check-ins so there are no late surprises.",
        output: "Working pipelines, models or reporting components in your environment."
      },
      "05": {
        kicker: "STEP 05 · VALIDATION AND HANDOVER",
        title: "Test the solution, validate outputs, document the work and hand over agreed deliverables.",
        details: "We reconcile figures against agreed baselines, write practical runbooks and walk your team through day-to-day operation and maintenance.",
        output: "Validated outputs, clear documentation and confident internal handover."
      }
    };

    const btns = root.querySelectorAll("[data-journey-step]");
    const kickerEl = root.querySelector("[data-j-kicker]");
    const titleEl = root.querySelector("[data-j-title]");
    const detailsEl = root.querySelector("[data-j-details]");
    const outputEl = root.querySelector("[data-j-output]");

    const activate = (btn) => {
      const s = steps[btn.dataset.journeyStep];
      if (!s) return;
      btns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      if (kickerEl) kickerEl.textContent = s.kicker;
      if (titleEl) titleEl.textContent = s.title;
      if (detailsEl) detailsEl.textContent = s.details;
      if (outputEl) outputEl.textContent = s.output;
    };

    btns.forEach((btn, idx) => {
      btn.addEventListener("click", () => activate(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = btns[(idx + 1) % btns.length];
          next.focus();
          activate(next);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = btns[(idx - 1 + btns.length) % btns.length];
          prev.focus();
          activate(prev);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Insights & FAQ Accessible Accordions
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

  /* ------------------------------------------------------------------------
     10. Functional Mailto Contact Form (Recipient: sushil.mediation@gmail.com)
     ------------------------------------------------------------------------ */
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
        `Consent Confirmed: Yes (information provided to respond to this enquiry)`,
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

      // Open visitor's default email client with the safely encoded mailto URL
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
    initReveals();
    initHeroEcosystem();
    initProblemExplorer();
    initServicePrefill();
    initProductDemo();
    initTechExplorer();
    initProcessJourney();
    initAccordions();
    initContactForm();
  });
})();
