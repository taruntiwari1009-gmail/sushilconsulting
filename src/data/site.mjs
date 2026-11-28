export const SITE = {
  brand: "Sushil Consulting",
  tagline: "Data Engineering, Analytics & Practical AI Consulting.",
  founder: "Tarun Tiwari",
  email: "sushil.mediation@gmail.com",
  markets: "United States · United Kingdom · Europe",
  baseUrl: "https://taruntiwari1009-gmail.github.io/sushilconsulting",

  problems: [
    {
      key: "fragmented",
      num: "01",
      title: "Fragmented data across systems",
      short: "CRM, billing, ERP and spreadsheets don't connect.",
      looksLike: "Teams export CSVs weekly and match IDs by hand across disconnected tools.",
      whyMatters: "No single view reflects the whole business reliably.",
      howWeHelp: "Automated ingestion and shared identifiers across your core systems."
    },
    {
      key: "manual",
      num: "02",
      title: "Manual and inefficient reporting",
      short: "Analysts spend hours cleaning exports by hand.",
      looksLike: "Skilled staff copy spreadsheets, fix formats and rebuild recurring decks manually.",
      whyMatters: "High-value analysts stay stuck on repetitive plumbing with risk of human error.",
      howWeHelp: "End-to-end pipeline and BI refresh automation on clean warehouse tables."
    },
    {
      key: "unreliable",
      num: "03",
      title: "Unreliable data pipelines",
      short: "Failed overnight loads and silent schema breaks.",
      looksLike: "Jobs stall quietly, duplicate rows appear, or source updates break reports without alerts.",
      whyMatters: "Once leaders spot wrong numbers, trust in reporting drops fast.",
      howWeHelp: "Resilient ETL/ELT refactoring with automated schema and tie-out checks."
    },
    {
      key: "visibility",
      num: "04",
      title: "Poor performance visibility",
      short: "Dense reports without clear decision answers.",
      looksLike: "Teams maintain conflicting KPI rules and crowded charts that hide root causes.",
      whyMatters: "Decisions default to guesswork rather than shared operational evidence.",
      howWeHelp: "Aligned KPI definitions backed by clean dimensional models and executive views."
    },
    {
      key: "operationalising",
      num: "05",
      title: "Difficulty operationalising analytics",
      short: "Valuable analysis stays trapped in one-off notebooks.",
      looksLike: "Useful scripts live on local machines instead of scheduled business workflows.",
      whyMatters: "Ad-hoc work cannot scale into day-to-day commercial or operational decisions.",
      howWeHelp: "Productionise workflows cleanly into warehouse schedules and team BI."
    },
    {
      key: "ai",
      num: "06",
      title: "AI initiatives without practical value",
      short: "AI pilots stall on messy data and unclear workflows.",
      looksLike: "Models are explored before fixing duplicate records or workflow integration.",
      whyMatters: "Applied AI only delivers when inputs are trustworthy and outputs fit daily work.",
      howWeHelp: "Ground predictive modelling and automation in validated data and clear evaluation."
    }
  ],

  capabilities: [
    {
      id: "cap-engineering",
      key: "engineering",
      num: "01",
      formValue: "Data Engineering",
      title: "Data Engineering",
      tone: "mint",
      tagline: "Dependable ETL/ELT pipelines and cloud warehouses.",
      targetOrg: "Teams with failing loads, CSV bottlenecks or growing data complexity.",
      problem: "Brittle scripts, silent schema drift and unverified source-to-report figures.",
      solution: "Modular SQL, Python and Spark pipelines with automated quality checks.",
      activities: [
        "ETL/ELT pipeline development & rescue",
        "Cross-system data integration",
        "Warehouse & lakehouse engineering",
        "Automated quality & lineage checks"
      ],
      deliverables: [
        "Pipeline audit & architecture plan",
        "Automated production ETL/ELT jobs",
        "Documented warehouse tables",
        "Runbooks & team handover"
      ],
      technologies: ["Python", "SQL", "Apache Spark", "Databricks", "Snowflake", "AWS", "Azure", "IICS"],
      visual: {
        stage1: "Ingest & Connect",
        stage1Sub: "APIs, ERP & databases",
        stage2: "Transform & Check",
        stage2Sub: "SQL / Spark + QA gates",
        stage3: "Warehouse Ready",
        stage3Sub: "Scheduled & governed"
      }
    },
    {
      id: "cap-bi",
      key: "bi",
      num: "02",
      formValue: "Business Intelligence & Analytics",
      title: "Business Intelligence & Analytics",
      tone: "blue",
      tagline: "Aligned KPIs and decision-ready Power BI & Tableau.",
      targetOrg: "Leadership and finance teams tired of conflicting departmental spreadsheets.",
      problem: "Mismatched metric formulas, slow workbooks and unclear executive reporting.",
      solution: "Consistent semantic data models powering fast, clear Power BI and Tableau dashboards.",
      activities: [
        "Power BI & Tableau dashboard builds",
        "Executive KPI frameworks",
        "Dimensional modelling & DAX / SQL",
        "Manual pack automation"
      ],
      deliverables: [
        "Agreed KPI metric definitions",
        "Star-schema semantic data model",
        "Interactive executive dashboards",
        "User guide & walkthrough"
      ],
      technologies: ["Power BI", "Tableau", "SQL", "Snowflake", "Databricks", "DAX", "Power Query"],
      visual: {
        stage1: "Align KPIs",
        stage1Sub: "Shared metric rules",
        stage2: "Semantic Layer",
        stage2Sub: "Modelled measures",
        stage3: "Decision BI",
        stage3Sub: "Power BI & Tableau"
      }
    },
    {
      id: "cap-ai",
      key: "ai",
      num: "03",
      formValue: "AI & Machine Learning",
      title: "AI & Machine Learning",
      tone: "lilac",
      tagline: "Predictive modelling and practical workflow automation.",
      targetOrg: "Teams ready to move from stalled pilots to measurable forecasting or scoring.",
      problem: "Prototype models isolated from clean operational data and team tools.",
      solution: "Well-scoped Python & cloud ML pipelines evaluated against clear business baselines.",
      activities: [
        "Predictive modelling & forecasting",
        "Practical machine learning workflows",
        "Applied AI & network analytics",
        "Intelligent workflow automation"
      ],
      deliverables: [
        "Data-readiness & feasibility check",
        "Reproducible training & scoring code",
        "Baseline evaluation report",
        "Production integration notes"
      ],
      technologies: ["Python", "Machine Learning", "Apache Spark", "Databricks", "SQL", "AWS", "Azure"],
      visual: {
        stage1: "Curated Features",
        stage1Sub: "Validated history",
        stage2: "Model & Evaluate",
        stage2Sub: "Python & ML pipelines",
        stage3: "Operational Output",
        stage3Sub: "Connected to workflows"
      }
    },
    {
      id: "cap-strategy",
      key: "strategy",
      num: "04",
      formValue: "Data Strategy & Consulting",
      title: "Data Strategy & Consulting",
      tone: "blush",
      tagline: "Architecture planning, governance and embedded delivery.",
      targetOrg: "Businesses modernising infrastructure or needing specialist engineering capacity.",
      problem: "Unclear technical priorities, governance gaps and stretched engineering teams.",
      solution: "Pragmatic architecture roadmaps, role-based access reviews and collaborative build support.",
      activities: [
        "Data architecture & roadmap planning",
        "Analytics modernisation reviews",
        "Data quality & access governance",
        "Embedded co-delivery support"
      ],
      deliverables: [
        "Current-state gap assessment",
        "Prioritised target architecture plan",
        "Governance & quality standards",
        "Scoped advisory or sprint delivery"
      ],
      technologies: ["SQL", "Snowflake", "Databricks", "AWS", "Azure", "Workday", "Visier", "IICS"],
      visual: {
        stage1: "Assess & Map",
        stage1Sub: "Systems & governance",
        stage2: "Practical Plan",
        stage2Sub: "Right-sized design",
        stage3: "Guided Delivery",
        stage3Sub: "Maintainable systems"
      }
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Understand",
      subtitle: "Goals & Context",
      summary: "Clarify your business goals, key decisions and operational bottlenecks.",
      activities: ["Stakeholder discovery call", "Current reporting review", "Clear scope definition"],
      output: "Shared clarity on priorities and target outcomes.",
      fill: "8%"
    },
    {
      num: "02",
      title: "Assess",
      subtitle: "Systems & Gaps",
      summary: "Examine existing pipelines, spreadsheets, data quality and maturity.",
      activities: ["Pipeline & schema audit", "Reconciliation gap check", "Bottleneck isolation"],
      output: "Technical diagnosis with practical remediation options.",
      fill: "31%"
    },
    {
      num: "03",
      title: "Design",
      subtitle: "Blueprint & Scope",
      summary: "Define a right-sized architecture and transparent delivery plan.",
      activities: ["Target data model design", "Stack-fit tool selection", "Agreed milestones & deliverables"],
      output: "Practical architecture blueprint before implementation starts.",
      fill: "54%"
    },
    {
      num: "04",
      title: "Build",
      subtitle: "Implement & Test",
      summary: "Deliver modular pipelines, models or BI views with validation gates.",
      activities: ["SQL, Python or Spark builds", "Automated quality assertions", "Power BI / Tableau semantic layer"],
      output: "Working, reconciled solution running in your environment.",
      fill: "77%"
    },
    {
      num: "05",
      title: "Improve",
      subtitle: "Handover & Scale",
      summary: "Document workflows, transfer ownership cleanly and support optimisation.",
      activities: ["Operational runbooks", "Internal team walkthroughs", "Targeted performance tuning"],
      output: "Maintainable systems your team owns with confidence.",
      fill: "100%"
    }
  ],

  principles: [
    {
      num: "01",
      title: "Outcomes before tools",
      summary: "Technology follows the business bottleneck — never vendor trends."
    },
    {
      num: "02",
      title: "Practical over complex",
      summary: "Clean SQL, Python and modular design over unnecessary enterprise bloat."
    },
    {
      num: "03",
      title: "Transparent delivery",
      summary: "Clear scope, trade-offs and limitations shared openly at every step."
    },
    {
      num: "04",
      title: "Built to maintain",
      summary: "Automated checks, naming clarity and runbooks ensure lasting reliability."
    },
    {
      num: "05",
      title: "Collaborative handover",
      summary: "We work alongside your internal teams so capability stays in-house."
    }
  ],

  techEcosystem: [
    {
      key: "engineering",
      category: "Data Engineering",
      tools: ["Python", "SQL", "Apache Spark", "Databricks", "PySpark", "IICS"],
      purpose: "Automated ingestion, scalable transforms and pipeline quality gates."
    },
    {
      key: "platforms",
      category: "Cloud & Warehousing",
      tools: ["Snowflake", "AWS", "Azure", "Databricks"],
      purpose: "Scalable storage, compute and governed lakehouse/warehouse modelling."
    },
    {
      key: "bi",
      category: "BI & Analytics",
      tools: ["Power BI", "Tableau", "SQL", "DAX", "Power Query"],
      purpose: "Semantic data models, aligned KPIs and interactive executive reporting."
    },
    {
      key: "ai",
      category: "AI & Machine Learning",
      tools: ["Machine Learning", "Python", "Apache Spark", "Databricks"],
      purpose: "Predictive models, analytical scoring and practical workflow automation."
    },
    {
      key: "enterprise",
      category: "Enterprise Systems",
      tools: ["Workday", "Visier", "IICS", "SQL"],
      purpose: "Workforce integrations, security model reviews and access governance."
    }
  ],

  audiences: [
    { num: "01", group: "Startups & growing businesses", tone: "mint", focus: "Replace early spreadsheets with clean cloud tables and core KPIs." },
    { num: "02", group: "Small & medium-sized enterprises", tone: "blue", focus: "Connect CRM, finance and operations into automated Power BI / Tableau reporting." },
    { num: "03", group: "Enterprise data & analytics teams", tone: "lilac", focus: "Scoped engineering capacity, Databricks/Snowflake modelling and co-delivery." },
    { num: "04", group: "Healthcare & life sciences", tone: "blush", focus: "Lineage-disciplined multi-source ETL, entity mapping and network analytics." },
    { num: "05", group: "Infrastructure modernisers", tone: "mint", focus: "Move off brittle scripts onto maintainable cloud platforms and applied ML." }
  ],

  whyUs: [
    { title: "Direct practitioner delivery", detail: "Hands-on engineering — no layers of account management." },
    { title: "End-to-end fluency", detail: "Connects pipelines, governance, executive BI and applied ML cleanly." },
    { title: "Flexible engagement", detail: "Scoped assessments, project builds or embedded co-delivery." },
    { title: "Long-term maintainability", detail: "Clean code, validation checks and clear team documentation." }
  ],

  engagementModels: [
    { num: "01", title: "Project-based delivery", desc: "Scoped builds with clear milestones and agreed deliverables." },
    { num: "02", title: "Diagnostic assessment", desc: "Focused architecture and quality audit before committing to a build." },
    { num: "03", title: "Delivery partnership", desc: "Flexible engineering capacity embedded alongside your internal team." }
  ],

  faqs: [
    {
      q: "What types of projects do you take on?",
      a: "Data engineering pipelines, cloud warehouse modelling, Power BI and Tableau dashboards, applied AI/machine learning workflows, and data strategy or governance reviews."
    },
    {
      q: "Can you work with our existing data infrastructure?",
      a: "Yes. We work cleanly with your current tools first across Python, SQL, Spark, Databricks, Snowflake, AWS, Azure, Power BI, Tableau, IICS, Workday and Visier."
    },
    {
      q: "Do you offer project-based engagements?",
      a: "Yes. Most engagements start with a short assessment or proceed directly as a clearly scoped project with agreed milestones."
    },
    {
      q: "Can you work with our internal engineering team?",
      a: "Yes. We collaborate directly inside shared repositories, sprint cadences and code review standards alongside your developers or analysts."
    },
    {
      q: "How does the initial consultation work?",
      a: "It is a direct exploratory call with founder Tarun Tiwari to review your goals, systems and bottlenecks — and give an honest recommendation on fit."
    },
    {
      q: "Do you support ongoing maintenance and optimisation?",
      a: "Yes. Every project includes documentation and handover walkthroughs, with ongoing support available where helpful."
    },
    {
      q: "Do you work remotely across time zones?",
      a: "Yes. Sushil Consulting works remotely with clients across the United States, United Kingdom and Europe."
    }
  ]
};
