export const SITE = {
  brand: "Sushil Consulting",
  tagline: "We make complex data work.",
  founder: "Tarun Tiwari",
  email: "sushil.mediation@gmail.com",
  markets: "United States · United Kingdom · Europe",
  baseUrl: "https://taruntiwari1009-gmail.github.io/sushilconsulting",

  problems: [
    {
      key: "disconnected",
      num: "01",
      title: "Disconnected data systems",
      short: "Information lives across multiple platforms, spreadsheets and applications.",
      looksLike: "Sales data sits in a CRM, billing lives in accounting software, operations run in spreadsheets, and customer activity sits in another tool. Teams export CSVs and match IDs by hand.",
      whyMatters: "When systems do not share a common structure, every report requires manual assembly and no single view reflects the whole business.",
      ifUnresolved: "Time lost to reconciliation grows as transaction volume rises, and leaders make decisions from partial or out-of-date snapshots.",
      howWeHelp: "We design reliable ingestion and integration workflows that bring key operational systems into one structured, consistent data foundation.",
      litNode: "sources"
    },
    {
      key: "unreliable",
      num: "02",
      title: "Unreliable data pipelines",
      short: "Manual processes, failed integrations and inconsistent transformations affect accuracy.",
      looksLike: "Scheduled jobs fail quietly overnight, duplicate rows creep into summary tables, or minor changes in a source system break downstream spreadsheets without warning.",
      whyMatters: "Once business leaders spot incorrect figures in a weekly report, confidence in the entire analytics setup drops quickly.",
      ifUnresolved: "Technical and finance teams end up firefighting broken loads every week instead of improving operations or answering strategic questions.",
      howWeHelp: "We diagnose bottlenecks, refactor brittle transformations and add automated data quality and schema checks so issues are caught early.",
      litNode: "pipeline"
    },
    {
      key: "visibility",
      num: "03",
      title: "Limited visibility",
      short: "Leaders receive reports but struggle to spot patterns or decide what to do next.",
      looksLike: "Teams receive dense tables or dozens of disconnected charts each month, yet still cannot answer basic questions about margin by segment, fulfilment delays or retention.",
      whyMatters: "Reporting is only valuable when it clarifies what changed, why it changed and where attention is needed.",
      ifUnresolved: "Decisions rely on gut feel or late hindsight rather than timely, shared operational evidence.",
      howWeHelp: "We align KPI definitions with decision-makers first, then build structured data models and clear dashboards focused on actionable measures.",
      litNode: "reporting"
    },
    {
      key: "complexity",
      num: "04",
      title: "Growing data complexity",
      short: "As businesses grow, existing setups become harder to maintain, scale and govern.",
      looksLike: "Early scripts and one-off spreadsheets worked when the company was smaller, but new products, regions or enterprise tools have turned the setup into a maze only one person understands.",
      whyMatters: "Undocumented, tightly coupled workflows slow down new initiatives and create operational risk around data access and security.",
      ifUnresolved: "Every new reporting request takes longer to deliver, and onboarding new team members or tools becomes fragile.",
      howWeHelp: "We introduce modular cloud data architecture, clear naming conventions, role-based access practices and clean documentation.",
      litNode: "warehouse"
    },
    {
      key: "manual",
      num: "05",
      title: "Manual reporting processes",
      short: "Teams repeatedly extract, clean and consolidate data instead of analysing it.",
      looksLike: "Skilled analysts or operations managers spend Monday mornings or month-end copying files, fixing date formats, running VLOOKUPs and pasting charts into slide decks.",
      whyMatters: "Skilled people get stuck doing repetitive data plumbing, and manual formatting introduces avoidable human error.",
      ifUnresolved: "Reporting bottlenecks delay leadership reviews and prevent teams from exploring higher-value improvements.",
      howWeHelp: "We automate extraction, cleansing, transformation and dashboard refresh schedules so recurring reports run reliably without manual assembly.",
      litNode: "reporting"
    }
  ],

  services: [
    {
      id: "service-rescue",
      num: "01",
      formValue: "Data Pipeline Rescue",
      title: "Data Pipeline Rescue",
      tone: "mint",
      tagline: "Turn fragile scripts and failing loads into dependable data workflows.",
      description:
        "When data pipelines become unreliable, reporting and downstream operations suffer. We help businesses understand, troubleshoot and improve their existing data workflows.",
      targetOrg: "Organisations where scheduled loads break, numbers fail to reconcile across platforms, or analysts spend hours patching CSVs by hand.",
      problem: "Broken scheduled jobs, silent schema drift, duplicate records and point-to-point scripts that only one person knows how to restart.",
      solution: "We trace end-to-end lineage, isolate failure bottlenecks, refactor transformations for idempotency and introduce automated validation gates.",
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
      technologies: ["Python", "SQL", "PySpark", "IICS", "AWS", "Azure"],
      visual: {
        stage1: "Audit & Trace",
        stage1Sub: "Failure points isolated",
        stage2: "Refactor & Validate",
        stage2Sub: "Schema + tie-out gates",
        stage3: "Automated Run",
        stage3Sub: "Monitored & documented"
      }
    },
    {
      id: "service-analytics",
      num: "02",
      formValue: "Analytics & Reporting",
      title: "Analytics & Reporting Accelerator",
      tone: "blue",
      tagline: "Replace conflicting spreadsheets with shared KPIs and decision-ready BI.",
      description:
        "Businesses need more than dashboards. They need accurate, consistent and understandable information that helps people make better decisions.",
      targetOrg: "Leadership, finance and operations teams whose departments report conflicting figures or wait days for manual management packs.",
      problem: "Metrics calculated differently inside separate spreadsheets, slow ad-hoc queries and crowded dashboards that hide what actually changed.",
      solution: "We align KPI definitions with stakeholders first, model clean warehouse tables and build automated Power BI or Tableau views on top.",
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
      technologies: ["Snowflake", "Databricks", "SQL", "Power BI", "Tableau", "DAX", "Power Query"],
      visual: {
        stage1: "Align Metrics",
        stage1Sub: "Shared KPI rules",
        stage2: "Semantic Model",
        stage2Sub: "Clean star schema",
        stage3: "Executive BI",
        stage3Sub: "Automated refresh"
      }
    },
    {
      id: "service-partner",
      num: "03",
      formValue: "Data Engineering Partnership",
      title: "Data Engineering Delivery Partner",
      tone: "blush",
      tagline: "Complementary technical engineering capacity integrated into your delivery rhythm.",
      description:
        "For businesses and technology consultancies that need additional data engineering and analytics delivery capacity, Sushil Consulting can work as a complementary delivery partner.",
      targetOrg: "Software development companies, BI and analytics consultancies, cloud implementation partners, SaaS businesses and teams with temporary delivery gaps.",
      problem: "Client commitments or product roadmaps stall when specialist ETL, cloud integration or analytics engineering workloads spike ahead of hiring.",
      solution: "We plug cleanly into your repository, sprint cadence and quality standards — owning scoped data workstreams with clear documentation and handover.",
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
      technologies: ["Python", "SQL", "PySpark", "Snowflake", "Databricks", "AWS", "Azure", "Workday", "Visier"],
      visual: {
        stage1: "Align Scope",
        stage1Sub: "Shared Git & standards",
        stage2: "Co-Deliver",
        stage2Sub: "Pipelines & BI layers",
        stage3: "Clean Handover",
        stage3Sub: "Runbooks & review"
      }
    }
  ],

  useCases: [
    {
      key: "health",
      sector: "Healthcare and life sciences",
      tone: "mint",
      examples: [
        "Integrating information from multiple operational systems",
        "Improving reporting consistency",
        "Supporting structured data workflows",
        "Building visibility into operational and research-related information"
      ],
      context: "Operations and commercial analytics teams coordinating data across clinical, CRM, field and partner systems.",
      challenge: "Records arrive in inconsistent formats from multiple sources, making reconciliation and stakeholder mapping slow and error-prone.",
      approach: "Standardised ETL/ELT ingestion with automated completeness checks, entity matching and structured analytical tables.",
      benefit: "Cleaner operational visibility, fewer manual reconciliation cycles and higher confidence in downstream reporting."
    },
    {
      key: "saas",
      sector: "SaaS and technology",
      tone: "blue",
      examples: [
        "Combining product and operational data",
        "Automating reporting workflows",
        "Creating performance dashboards",
        "Building reliable data foundations for growing applications"
      ],
      context: "Growing software teams tracking customer onboarding, subscription revenue, product usage and support activity.",
      challenge: "Product telemetry, billing data and CRM records sit separately, leaving leadership without unified retention or cohort metrics.",
      approach: "Modular cloud warehouse modelling linking account, subscription and usage events into a governed BI metric layer.",
      benefit: "Consistent leadership KPIs and automated weekly reporting without pulling product engineers away from core features."
    },
    {
      key: "proserv",
      sector: "Professional services",
      tone: "lilac",
      examples: [
        "Consolidating project and financial information",
        "Monitoring utilisation and delivery metrics",
        "Automating recurring management reports",
        "Improving operational visibility"
      ],
      context: "Advisory firms, agencies and consultancies managing billable utilisation, project margins and delivery pipelines.",
      challenge: "Time-tracking, invoicing and CRM forecasts are maintained in separate tools, turning monthly operational reviews into spreadsheet marathons.",
      approach: "Automated API/database ingestion into a dimensional project-finance model powering scheduled Power BI or Tableau views.",
      benefit: "Timely visibility into project health, capacity gaps and margin drivers before month-end."
    },
    {
      key: "education",
      sector: "Education and digital businesses",
      tone: "blush",
      examples: [
        "Tracking enrolment and learner engagement",
        "Consolidating information from different platforms",
        "Creating programme performance dashboards",
        "Improving management reporting"
      ],
      context: "Education providers and digital learning teams coordinating admissions, LMS engagement and completion records.",
      challenge: "Enrolment systems, learning platforms and finance spreadsheets use different identifiers and update schedules.",
      approach: "Unified learner-journey data model with automated quality checks for missing or mismatched student records.",
      benefit: "Clear visibility into cohort progression, programme performance and operational capacity."
    }
  ],

  techGroups: [
    {
      key: "processing",
      title: "Programming and data processing",
      tools: ["Python", "SQL", "PySpark"],
      role: "Used to extract data from APIs and databases, clean and reshape records, run automated quality checks and process larger datasets reliably without manual intervention."
    },
    {
      key: "platforms",
      title: "Cloud and data platforms",
      tools: ["AWS", "Azure", "Snowflake", "Databricks"],
      role: "Provide scalable storage, compute, workflow orchestration and governed data warehousing so growing businesses do not outgrow local files or fragile scripts."
    },
    {
      key: "bi",
      title: "Business intelligence",
      tools: ["Power BI", "Tableau", "DAX", "Power Query"],
      role: "Transform curated data models into clear KPI frameworks, interactive executive dashboards and automated recurring reports teams can explore safely."
    },
    {
      key: "enterprise",
      title: "Enterprise integration",
      tools: ["IICS", "Workday", "Visier"],
      role: "Support structured enterprise system integrations, workforce data reconciliation, role-based security reviews and access governance."
    }
  ],

  processSteps: [
    {
      num: "01",
      title: "Understand",
      subtitle: "Discovery & Context",
      summary: "Learn about the business, existing systems, stakeholders and the actual decision bottleneck.",
      details: "We begin by understanding what decisions are hard today, where information originates and who relies on the outputs — ensuring technical scope stays anchored to real operational value.",
      activities: ["Stakeholder discovery conversation", "Review of current spreadsheets & tools", "Definition of practical target outcomes"],
      output: "Shared clarity on priorities, constraints and scope boundaries."
    },
    {
      num: "02",
      title: "Assess",
      subtitle: "Technical Diagnosis & Scope",
      summary: "Identify bottlenecks, dependencies, data quality risks and agree a clear proposal.",
      details: "We inspect existing pipelines, schemas, manual handoffs and metric rules to pinpoint root causes, then agree deliverables, milestones and responsibilities in writing before building.",
      activities: ["Pipeline & query bottleneck review", "Data quality & reconciliation gap check", "Written proposal, milestones & scope sign-off"],
      output: "Prioritised technical plan and agreed scope of work."
    },
    {
      num: "03",
      title: "Build",
      subtitle: "Engineering & Modelling",
      summary: "Implement the data pipelines, cloud warehouse models or BI reporting in structured increments.",
      details: "We develop modular ETL/ELT workflows, clean dimensional tables and executive dashboards with automated validation checks and regular progress check-ins.",
      activities: ["Modular SQL, Python or PySpark engineering", "Automated schema & completeness gates", "Power BI or Tableau semantic model & views"],
      output: "Working, tested pipelines and reporting layers in your environment."
    },
    {
      num: "04",
      title: "Improve",
      subtitle: "Validation, Handover & Evolution",
      summary: "Validate outputs against baselines, document the system and support evolution as needs grow.",
      details: "We reconcile figures with business owners, deliver practical operational runbooks and walk your team through day-to-day maintenance so ownership transfers cleanly.",
      activities: ["Baseline metric tie-out & user validation", "Architecture & runbook documentation", "Team walkthrough & iterative refinement"],
      output: "Validated outputs, clear documentation and confident ownership."
    }
  ],

  engagementModels: [
    {
      num: "01",
      title: "Project-based engagement",
      tone: "lilac",
      forWho: "Clearly defined data engineering, integration or analytics requirements.",
      description: "Ideal when you have a specific goal — such as rescuing an unstable pipeline, consolidating reporting into Power BI or building a cloud warehouse layer — with agreed milestones and deliverables."
    },
    {
      num: "02",
      title: "Assessment and advisory",
      tone: "mint",
      forWho: "Organisations that need help understanding their existing data environment and identifying improvements.",
      description: "A focused diagnostic engagement to review current workflows, uncover where data quality or reporting breaks down and outline a practical, prioritised plan before committing to a larger build."
    },
    {
      num: "03",
      title: "Delivery partnership",
      tone: "blue",
      forWho: "Technology companies and consultancies that need complementary data engineering and analytics support.",
      description: "Structured collaboration alongside your existing software, BI or cloud team on scoped client workstreams — including behind-the-scenes support where arranged."
    }
  ],

  insights: [
    {
      title: "Why your business dashboard might be showing the wrong numbers.",
      category: "Business Intelligence",
      summary: "Most dashboard errors start long before the chart is built — in unvalidated joins, silent pipeline skips or mismatched metric definitions.",
      body: "When two departments see different revenue or margin figures in the same week, the problem is rarely the visualisation tool itself. Common culprits include duplicate rows created by many-to-many joins, partial refreshes after an upstream API timeout, or different filters saved in separate spreadsheets. Fixing dashboard trust starts by tracing metrics back to a single modelled table and adding automated row-count and uniqueness checks before reports refresh."
    },
    {
      title: "ETL vs ELT: What should your business actually choose?",
      category: "Data Engineering",
      summary: "Understanding when to transform data before loading versus transforming inside a cloud warehouse.",
      body: "Traditional ETL transforms data on a separate processing server before loading it into a target database — useful when sensitive records must be masked before storage or when target compute is limited. Modern ELT loads raw data into cloud platforms such as Snowflake or Databricks first and runs modular SQL or PySpark transformations inside the warehouse. For most growing businesses using cloud warehouses, ELT simplifies maintenance and preserves raw auditability, while ETL remains valuable for strict pre-load filtering or legacy system integrations."
    },
    {
      title: "Five signs your data pipeline needs attention.",
      category: "Pipeline Reliability",
      summary: "Early operational symptoms that show a data workflow is becoming fragile.",
      body: "Five practical warning signs: (1) someone has to manually re-run jobs or patch CSVs every Monday morning; (2) downstream reports silently show stale dates after an upstream change; (3) row counts or financial totals drift without explanation; (4) only one person understands how the scripts fit together; and (5) adding a new data source requires editing fragile code across multiple files."
    },
    {
      title: "Why data quality should be addressed before dashboard development.",
      category: "Data Quality",
      summary: "Polished visuals on top of inconsistent records only accelerate confusion.",
      body: "Building executive dashboards before validating source data often backfires: stakeholders quickly spot missing records or duplicate customers and lose confidence in the project. Lightweight validation gates — checking for null keys, unexpected duplicates, date gaps and schema changes — take far less effort than rebuilding trust after launch."
    },
    {
      title: "How small businesses can approach data automation.",
      category: "Automation",
      summary: "Practical first steps that avoid over-engineering.",
      body: "Small and mid-sized businesses do not need an enterprise big-data platform on day one. Start by listing the three recurring reports or exports that consume the most manual hours each week, standardising their source inputs, and automating extraction and transformation with straightforward SQL, Python or cloud connectors before layering BI dashboards on top."
    },
    {
      title: "What makes a good KPI framework?",
      category: "Analytics",
      summary: "Moving from dozens of vanity metrics to clear, decision-linked measures.",
      body: "A practical KPI framework pairs every number with three things: an unambiguous calculation formula, an operational owner, and the decision it informs. Rather than crowding 30 charts onto one screen, organise metrics into a small executive summary supported by clear operational drill-downs."
    },
    {
      title: "Snowflake vs Databricks: Understanding their different roles.",
      category: "Cloud Platforms",
      summary: "How two leading platforms differ in day-to-day data work.",
      body: "Snowflake excels as a managed cloud data warehouse optimised for SQL analytics, business intelligence models and structured data sharing with minimal infrastructure tuning. Databricks is built around Apache Spark and Lakehouse architecture, making it especially strong for heavy Python/PySpark engineering, unstructured or streaming data, and machine learning workloads. Many organisations use either — or combine them — depending on whether their bottleneck is SQL reporting or large-scale engineering."
    },
    {
      title: "Why disconnected business systems create reporting problems.",
      category: "Data Architecture",
      summary: "How isolated tools produce conflicting definitions across teams.",
      body: "Every SaaS tool defines concepts like 'active customer', 'order date' or 'gross revenue' in its own way. When finance pulls from billing, sales pulls from CRM and operations pulls from fulfilment logs without a shared integration layer, each team gets a slightly different answer. Connecting those sources into one documented model reconciles the definitions once for everyone."
    }
  ],

  faqs: [
    {
      q: "What kind of businesses do you work with?",
      a: "We work with small and medium-sized businesses, healthcare and life sciences teams, SaaS and technology companies, education businesses, and software or BI consultancies across the US, UK and Europe that need dependable data engineering or analytics."
    },
    {
      q: "Do you work with small and medium-sized businesses?",
      a: "Yes. Small and medium-sized businesses are a core focus. We design right-sized data foundations and reporting systems without enterprise bloat or unnecessary software licences."
    },
    {
      q: "Can you improve an existing data pipeline?",
      a: "Yes. Through Data Pipeline Rescue, we audit existing ETL/ELT workflows, identify why jobs fail or run slowly, add data quality checks and stabilise integrations without forcing an unnecessary rebuild."
    },
    {
      q: "Can you work with our current technology stack?",
      a: "In most cases, yes. We regularly work across Python, SQL, PySpark, Snowflake, Databricks, AWS, Azure, Power BI, Tableau, IICS, Workday and Visier, adapting to the tools your team already owns where they fit the problem."
    },
    {
      q: "Do we need to migrate our data to a new platform?",
      a: "Not necessarily. If your existing database, cloud storage or BI tool can support the workload cleanly, we improve what you have first and only recommend a new platform when clear technical constraints justify it."
    },
    {
      q: "Can you help us build Power BI or Tableau dashboards?",
      a: "Yes. We handle both the underlying data modelling (SQL, Power Query, DAX) and the interactive dashboard design in Power BI or Tableau so visuals are backed by accurate, reconciled metrics."
    },
    {
      q: "Do you provide project-based engagement?",
      a: "Yes. Most engagements are structured around clearly defined project milestones and deliverables, or a short initial assessment before a build."
    },
    {
      q: "Can you work alongside our existing development team?",
      a: "Yes. Through our Data Engineering Delivery Partner model, we collaborate directly with internal product engineers, software agencies and BI consultancies using shared repositories and agreed code standards."
    },
    {
      q: "How does the initial consultation work?",
      a: "It is an exploratory conversation with founder Tarun Tiwari to understand your business challenge, current systems and desired outcome, and to confirm whether Sushil Consulting is a practical fit."
    },
    {
      q: "How is a project scoped and priced?",
      a: "Scope, deliverables, timelines and commercial pricing are agreed after the discovery and assessment conversation based on the actual complexity and requirements — rather than arbitrary fixed packages."
    },
    {
      q: "Do you work remotely with international clients?",
      a: "Yes. Sushil Consulting operates remotely and primarily supports clients and delivery partners in the United States, United Kingdom and Europe."
    },
    {
      q: "What information should we prepare before contacting you?",
      a: "A short summary of the problem you want to solve, the main systems or spreadsheets involved, what a useful outcome looks like and any target timelines. There is no need to share sensitive data or credentials during an initial enquiry."
    }
  ]
};
