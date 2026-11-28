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
      short: "Critical operational data is scattered across CRMs, billing tools, ERPs and spreadsheets.",
      looksLike: "Sales pipelines sit in a CRM, invoices in accounting tools, operations in spreadsheets and product events in separate logs. Teams export CSVs and stitch IDs manually.",
      whyMatters: "Without shared identifiers and an integration layer, no single report reflects the whole business accurately.",
      ifUnresolved: "Reconciliation consumes increasing staff hours each month while leaders act on partial or conflicting snapshots.",
      howWeHelp: "We build structured ingestion and integration workflows that bring core operational systems into a consistent, governed foundation."
    },
    {
      key: "manual",
      num: "02",
      title: "Manual and inefficient reporting",
      short: "Skilled teams spend hours copying exports, fixing formats and assembling recurring decks.",
      looksLike: "Analysts and operations managers spend Monday mornings or month-end close running repetitive formulas and copying charts from spreadsheets into presentations.",
      whyMatters: "Qualified specialists get pulled away from analysis, and manual copy-paste steps introduce avoidable human error.",
      ifUnresolved: "Leadership reviews run behind schedule and teams lack capacity for forward-looking improvements.",
      howWeHelp: "We automate extraction, cleansing, modelling and scheduled BI refreshes so recurring reports update reliably without manual assembly."
    },
    {
      key: "unreliable",
      num: "03",
      title: "Unreliable data pipelines",
      short: "Fragile scripts, silent schema changes and failed overnight loads erode trust in figures.",
      looksLike: "Scheduled jobs stall quietly overnight, duplicate rows appear in summary tables, or small upstream changes break downstream reporting without clear alerts.",
      whyMatters: "Once decision-makers discover wrong numbers in a report, confidence in the wider data platform drops rapidly.",
      ifUnresolved: "Engineering and finance teams stay stuck firefighting broken loads every week instead of delivering new capability.",
      howWeHelp: "We audit failure points, refactor transformations for idempotency and introduce automated schema, uniqueness and tie-out validation checks."
    },
    {
      key: "visibility",
      num: "04",
      title: "Poor visibility into business performance",
      short: "Leaders receive dense tables and charts yet still cannot see what changed or why.",
      looksLike: "Departments maintain conflicting KPI definitions and dozens of disconnected charts, making it hard to inspect margin drivers, retention or fulfilment delays.",
      whyMatters: "Reporting creates value only when stakeholders agree on definitions and can trace headline movements to root causes.",
      ifUnresolved: "Strategic and operational decisions default to guesswork or late hindsight instead of shared evidence.",
      howWeHelp: "We align metric rules with stakeholders first, then design clean dimensional models and focused executive dashboards."
    },
    {
      key: "operationalising",
      num: "05",
      title: "Difficulty operationalising analytics",
      short: "Insightful ad-hoc analysis stays trapped in notebooks or one-off workbooks.",
      looksLike: "Useful models and analytical scripts exist on individual machines, but never become reliable workflows integrated with BI tools or operational teams.",
      whyMatters: "Analysis that requires an analyst to re-run manually cannot scale across day-to-day commercial or operational decisions.",
      ifUnresolved: "Promising analytical work loses momentum after initial demos and fails to deliver sustained operational return.",
      howWeHelp: "We turn prototypes into modular, scheduled production workflows connected cleanly to warehouse tables and team dashboards."
    },
    {
      key: "ai",
      num: "06",
      title: "AI initiatives that lack practical value",
      short: "AI experiments struggle because underlying data quality, governance and workflows are unready.",
      looksLike: "Teams explore machine learning or AI tools ahead of resolving duplicate records, inconsistent history or unclear workflow integration.",
      whyMatters: "Applied intelligence depends on trustworthy inputs, clear evaluation criteria and seamless placement inside real business processes.",
      ifUnresolved: "Organisations spend budget on disconnected proofs of concept that teams cannot validate, govern or adopt.",
      howWeHelp: "We ground applied AI and predictive modelling in clean data foundations, measurable evaluation and practical workflow automation."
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
      tagline: "Turn fragile scripts and fragmented sources into dependable cloud data foundations.",
      description:
        "We design, build and rescue automated ETL/ELT pipelines and cloud warehouse layers so accurate data reaches your teams on schedule.",
      targetOrg: "Organisations dealing with broken scheduled jobs, disconnected operational systems, spreadsheet bottlenecks or growing data complexity.",
      problem: "Manual CSV exports, silent schema drift, brittle point-to-point scripts and tables that fail to reconcile across platforms.",
      solution: "Modular SQL, Python and Spark/PySpark pipelines backed by automated validation gates, clear lineage and maintainable warehouse architecture.",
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
      tagline: "Replace conflicting spreadsheets with shared KPI definitions and decision-ready BI.",
      description:
        "We turn curated warehouse models into clear Power BI and Tableau reporting systems that leaders and operators can trust and explore.",
      targetOrg: "Leadership, finance and operations teams whose departments report conflicting figures or lose hours assembling manual packs.",
      problem: "Inconsistent metric calculations across spreadsheets, slow ad-hoc queries and crowded dashboards that obscure key drivers.",
      solution: "Stakeholder-aligned KPI definitions backed by dimensional star schemas, DAX/Power Query logic and clean executive views.",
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
      technologies: ["Power BI", "Tableau", "SQL", "Snowflake", "Databricks", "DAX", "Power Query"],
      visual: {
        stage1: "Align KPIs",
        stage1Sub: "Agreed business rules",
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
      tagline: "Applied modelling and intelligent automation built on reliable business data.",
      description:
        "We build practical predictive models, machine learning workflows and targeted AI automations designed to solve concrete operational problems.",
      targetOrg: "Teams ready to move beyond manual analysis or stalled experiments into measurable forecasting, scoring or workflow automation.",
      problem: "Models stuck in ad-hoc notebooks, unvalidated predictions or AI ideas disconnected from clean operational data and team workflows.",
      solution: "Well-scoped predictive and applied ML pipelines in Python and cloud data platforms, evaluated against clear baselines and integrated cleanly.",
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
      technologies: ["Python", "Machine Learning", "Apache Spark", "Databricks", "SQL", "AWS", "Azure"],
      visual: {
        stage1: "Curated Features",
        stage1Sub: "Validated historical data",
        stage2: "Model & Evaluate",
        stage2Sub: "Python & ML workflows",
        stage3: "Operational Output",
        stage3Sub: "Integrated into decisions"
      }
    },
    {
      id: "cap-strategy",
      key: "strategy",
      num: "04",
      formValue: "Data Strategy & Consulting",
      title: "Data Strategy & Consulting",
      tone: "blush",
      tagline: "Pragmatic architecture planning, governance and embedded delivery support.",
      description:
        "We help organisations assess their current data landscape, strengthen governance and security, and augment internal delivery capacity cleanly.",
      targetOrg: "Businesses modernising infrastructure, teams planning analytics transformation, or consultancies needing dependable engineering capacity.",
      problem: "Unclear technical priorities, role/access governance gaps and roadmaps stalling because specialist data capacity is stretched.",
      solution: "Structured technical diagnostics, right-sized architecture plans, access governance reviews and hands-on engineering partnership.",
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
      technologies: ["SQL", "Snowflake", "Databricks", "AWS", "Azure", "Workday", "Visier", "IICS"],
      visual: {
        stage1: "Assess & Map",
        stage1Sub: "Systems & governance",
        stage2: "Practical Plan",
        stage2Sub: "Right-sized architecture",
        stage3: "Guided Delivery",
        stage3Sub: "Maintainable systems"
      }
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Understand",
      subtitle: "Business & Goals",
      summary: "Learn about the business, its goals and existing operational challenges.",
      details: "We start by understanding how your organisation operates today, which decisions lack clear evidence and what practical outcome matters most.",
      activities: ["Initial discovery conversation with stakeholders", "Review of current reporting pain points", "Definition of clear business objectives and scope"],
      output: "Shared understanding of priorities, constraints and what success looks like.",
      fill: "8%"
    },
    {
      num: "02",
      title: "Assess",
      subtitle: "Systems & Maturity",
      summary: "Examine current systems, data workflows, quality gaps and maturity.",
      details: "We inspect source platforms, pipelines, manual spreadsheet steps, metric definitions and governance controls to diagnose root bottlenecks.",
      activities: ["Pipeline, schema and reconciliation audit", "Assessment of manual workflows and risk areas", "Identification of quick wins and structural fixes"],
      output: "Clear technical diagnosis and realistic improvement options.",
      fill: "31%"
    },
    {
      num: "03",
      title: "Design",
      subtitle: "Architecture & Plan",
      summary: "Develop a practical technical architecture and transparent delivery approach.",
      details: "We design a right-sized architecture tailored to your existing stack and team capability — agreeing milestones, deliverables and responsibilities upfront.",
      activities: ["Target data model and pipeline design", "Tooling selection matched to actual scale", "Written scope, milestones and handover criteria"],
      output: "Agreed technical blueprint and phased delivery roadmap.",
      fill: "54%"
    },
    {
      num: "04",
      title: "Build",
      subtitle: "Implement & Validate",
      summary: "Implement the agreed pipelines, analytics models or AI workflows in structured increments.",
      details: "We build modular, documented code with automated data quality gates and reconcile outputs directly against business baselines with your team.",
      activities: ["Modular pipeline, warehouse or ML implementation", "Automated validation and tie-out verification", "Power BI or Tableau semantic models and views"],
      output: "Tested, production-ready solution running in your environment.",
      fill: "77%"
    },
    {
      num: "05",
      title: "Improve",
      subtitle: "Optimise & Support",
      summary: "Support reliability, clean team handover and iterative future development.",
      details: "We deliver practical documentation and runbooks, walk your team through day-to-day maintenance and support ongoing optimisation as requirements evolve.",
      activities: ["Runbook, lineage and maintenance documentation", "Knowledge transfer with internal teams", "Targeted optimisation and follow-on enhancements"],
      output: "Maintainable systems your team owns with confidence.",
      fill: "100%"
    }
  ],

  principles: [
    {
      num: "01",
      title: "Business outcomes before technology choices",
      summary: "Tool selection follows the decision or operational bottleneck — never trends or unnecessary platform complexity."
    },
    {
      num: "02",
      title: "Practical solutions over unnecessary complexity",
      summary: "If clean SQL, structured Python jobs and clear documentation solve the problem reliably, we avoid over-engineered infrastructure."
    },
    {
      num: "03",
      title: "Transparency in delivery",
      summary: "Scope, assumptions, trade-offs and technical limitations are shared openly at every stage from assessment through handover."
    },
    {
      num: "04",
      title: "Scalable and maintainable systems",
      summary: "Every pipeline, warehouse table and dashboard is built with modular structure and validation checks so it stays dependable as volume grows."
    },
    {
      num: "05",
      title: "Collaboration with internal teams",
      summary: "We work alongside your analysts, engineers and domain leads so knowledge stays inside your organisation rather than creating vendor lock-in."
    }
  ],

  techEcosystem: [
    {
      key: "engineering",
      category: "Data Engineering & Processing",
      tools: ["Python", "SQL", "Apache Spark", "Databricks", "PySpark", "IICS"],
      purpose: "Automated extraction, large-scale transformation, pipeline orchestration and automated data quality checks across structured and semi-structured sources."
    },
    {
      key: "platforms",
      category: "Cloud Platforms & Warehousing",
      tools: ["Snowflake", "AWS", "Azure", "Databricks"],
      purpose: "Scalable storage, compute, warehouse/lakehouse modelling and role-based access control tailored to your existing cloud footprint."
    },
    {
      key: "bi",
      category: "Business Intelligence & Analytics",
      tools: ["Power BI", "Tableau", "SQL", "DAX", "Power Query"],
      purpose: "Dimensional modelling, reconciled semantic layers, KPI reporting frameworks and interactive executive dashboards."
    },
    {
      key: "ai",
      category: "AI, Machine Learning & Automation",
      tools: ["Machine Learning", "Python", "Apache Spark", "Databricks"],
      purpose: "Predictive modelling, analytical scoring, entity/network analysis and practical workflow automation grounded in clean, validated inputs."
    },
    {
      key: "enterprise",
      category: "Enterprise Systems & Governance",
      tools: ["Workday", "Visier", "IICS", "SQL"],
      purpose: "Workforce and enterprise integration support, security model reviews, data reconciliation and operational go-live readiness."
    }
  ],

  audiences: [
    {
      num: "01",
      group: "Startups & growing businesses",
      tone: "mint",
      need: "Replacing early ad-hoc spreadsheets with clean warehouse tables, automated reporting and dependable KPIs without enterprise bloat.",
      focus: "Modular cloud ingestion, core KPI frameworks and fast executive visibility."
    },
    {
      num: "02",
      group: "Small and medium-sized enterprises",
      tone: "blue",
      need: "Connecting finance, CRM, ERP and operations tools so weekly and monthly reporting no longer relies on manual consolidation.",
      focus: "Pipeline automation, source-to-report reconciliation and Power BI / Tableau reporting."
    },
    {
      num: "03",
      group: "Enterprise data & analytics teams",
      tone: "lilac",
      need: "Additional senior engineering, integration, security-model review or delivery partnership capacity during complex workstreams.",
      focus: "Scoped ETL/ELT engineering, Databricks/Snowflake modelling and structured co-delivery."
    },
    {
      num: "04",
      group: "Healthcare & life sciences organisations",
      tone: "blush",
      need: "Careful handling of multi-source operational, commercial or stakeholder data requiring strict lineage and reconciliation discipline.",
      focus: "Validated ETL workflows, entity mapping, network analytics and governance controls."
    },
    {
      num: "05",
      group: "Businesses modernising data infrastructure",
      tone: "mint",
      need: "Moving cleanly off fragile scripts and legacy reporting workbooks onto maintainable cloud warehouses and applied analytics.",
      focus: "Architecture planning, phased migration, pipeline rescue and applied ML readiness."
    }
  ],

  whyUs: [
    {
      title: "Technically capable, hands-on delivery",
      detail: "Direct engineering and analytical involvement across Python, SQL, Spark, cloud data platforms and BI tools — not layers of account management."
    },
    {
      title: "Practical implementation experience",
      detail: "Grounded in real-world data engineering, healthcare/life-sciences environments, Workday integrations and Visier governance reviews."
    },
    {
      title: "Cross-functional data, BI and AI fluency",
      detail: "Bridges upstream pipeline reliability, warehouse modelling, executive dashboarding and practical machine learning workflows as one connected system."
    },
    {
      title: "Flexible consulting & engagement structures",
      detail: "Whether you need a focused diagnostic assessment, a scoped pipeline or BI project, or collaborative capacity beside internal engineers."
    },
    {
      title: "Built to be maintained and understood",
      detail: "Prioritises clean architecture, validation checks, clear naming and operational runbooks so your team can operate the solution long-term."
    }
  ],

  engagementModels: [
    {
      num: "01",
      title: "Project-based engagement",
      forWho: "Clearly defined pipeline, BI, warehouse or applied ML deliverables.",
      description: "Ideal when you have a focused objective — such as stabilising failing pipelines, consolidating reporting in Power BI/Tableau or building a cloud warehouse layer — delivered against agreed milestones."
    },
    {
      num: "02",
      title: "Assessment & advisory",
      forWho: "Organisations wanting technical clarity before committing to a build.",
      description: "A structured review of current systems, data quality bottlenecks and reporting rules, resulting in a clear prioritised roadmap."
    },
    {
      num: "03",
      title: "Delivery partnership",
      forWho: "Software, BI and cloud teams needing dependable extra engineering capacity.",
      description: "Structured collaboration alongside your internal engineers or consulting team using your shared repositories and delivery standards."
    }
  ],

  faqs: [
    {
      q: "What types of projects do you take on?",
      a: "We work across data engineering (ETL/ELT pipelines, cloud warehouses and lakehouses), business intelligence (Power BI and Tableau dashboards, KPI frameworks and semantic modelling), practical AI and machine learning applications, and data strategy or governance reviews."
    },
    {
      q: "Can you work with our existing data infrastructure?",
      a: "Yes. We adapt to your existing stack first whenever it supports the workload cleanly — across Python, SQL, Apache Spark, Databricks, Snowflake, AWS, Azure, Power BI, Tableau, IICS, Workday and Visier — improving reliability before recommending any platform change."
    },
    {
      q: "Do you offer project-based engagements?",
      a: "Yes. Many clients engage us for a scoped project with clear milestones and deliverables, or begin with a short diagnostic assessment before agreeing a wider implementation."
    },
    {
      q: "Can you work with our internal engineering or analytics team?",
      a: "Yes. We regularly collaborate directly alongside internal software engineers, analysts and technology consultancies using shared repositories, documented pull requests and transparent handover practices."
    },
    {
      q: "How does the initial consultation work?",
      a: "It starts with an exploratory conversation with founder Tarun Tiwari to understand your business goals, current systems, bottlenecks and timelines — so we can tell you honestly whether and how we can help."
    },
    {
      q: "Do you support ongoing maintenance and improvement?",
      a: "Yes. Every build includes documentation and team walkthroughs so you can run systems independently, and where ongoing optimisation or support is helpful, continuing arrangements can be discussed cleanly based on scope."
    },
    {
      q: "How is a project scoped and priced?",
      a: "Scope, deliverables, timelines and commercial terms are defined after our discovery and assessment conversation according to the actual technical complexity and business goals."
    },
    {
      q: "Do you work remotely with international clients?",
      a: "Yes. Sushil Consulting works remotely with organisations across the United States, United Kingdom and Europe."
    }
  ]
};
