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
      looksLike: "Sales data sits in a CRM, billing lives in accounting software, operations run in spreadsheets, and customer activity sits in another tool. Teams spend hours exporting CSVs and matching names or IDs by hand.",
      whyMatters: "When systems do not share a common structure, every report requires manual assembly and no single view reflects the whole business.",
      ifUnresolved: "Time lost to reconciliation grows as transaction volume rises, and teams make decisions from partial or out-of-date snapshots.",
      howWeHelp: "We design reliable ingestion and integration workflows that bring key operational systems into one structured, consistent data foundation."
    },
    {
      key: "unreliable",
      num: "02",
      title: "Unreliable data pipelines",
      short: "Manual processes, failed integrations and inconsistent transformations affect accuracy.",
      looksLike: "Scheduled jobs fail quietly overnight, duplicate rows creep into summary tables, or minor changes in a source system break downstream spreadsheets without warning.",
      whyMatters: "Once business leaders spot incorrect figures in a weekly report, confidence in the entire analytics setup drops quickly.",
      ifUnresolved: "Technical and finance teams end up firefighting broken loads every week instead of improving operations or answering strategic questions.",
      howWeHelp: "We diagnose bottlenecks, refactor brittle transformations and add automated data quality and schema checks so issues are caught early."
    },
    {
      key: "visibility",
      num: "03",
      title: "Limited visibility",
      short: "Leaders receive reports but struggle to spot patterns or decide what to do next.",
      looksLike: "Teams receive dense tables or dozens of disconnected charts each month, yet still cannot answer basic questions about margin by segment, fulfilment delays or retention.",
      whyMatters: "Reporting is only valuable when it clarifies what changed, why it changed and where attention is needed.",
      ifUnresolved: "Decisions rely on gut feel or late hindsight rather than timely, shared operational evidence.",
      howWeHelp: "We align KPI definitions with decision-makers first, then build structured data models and clear dashboards focused on actionable measures."
    },
    {
      key: "complexity",
      num: "04",
      title: "Growing data complexity",
      short: "As businesses grow, existing setups become harder to maintain, scale and govern.",
      looksLike: "Early scripts and one-off spreadsheets worked when the company was smaller, but new products, regions or enterprise tools have turned the setup into a maze only one person understands.",
      whyMatters: "Undocumented, tightly coupled workflows slow down new initiatives and create operational risk around data access and security.",
      ifUnresolved: "Every new reporting request takes longer to deliver, and onboarding new team members or tools becomes fragile.",
      howWeHelp: "We introduce modular cloud data architecture, clear naming conventions, role-based access practices and clean documentation."
    },
    {
      key: "manual",
      num: "05",
      title: "Manual reporting processes",
      short: "Teams repeatedly extract, clean and consolidate data instead of analysing it.",
      looksLike: "Skilled analysts or operations managers spend Monday mornings or month-end copying files, fixing date formats, running VLOOKUPs and pasting charts into slide decks.",
      whyMatters: "Skilled people get stuck doing repetitive data plumbing, and manual formatting introduces avoidable human error.",
      ifUnresolved: "Reporting bottlenecks delay leadership reviews and prevent teams from exploring higher-value improvements.",
      howWeHelp: "We automate extraction, cleansing, transformation and dashboard refresh schedules so recurring reports run reliably without manual assembly."
    }
  ],

  services: [
    {
      id: "service-rescue",
      num: "01",
      formValue: "Data Pipeline Rescue",
      title: "Data Pipeline Rescue",
      tone: "mint",
      description:
        "When data pipelines become unreliable, reporting and downstream operations suffer. We help businesses understand, troubleshoot and improve their existing data workflows.",
      capabilities: [
        "ETL and ELT pipeline assessment",
        "Data integration troubleshooting",
        "Data transformation improvements",
        "Data quality checks and validation",
        "Pipeline monitoring and reliability improvements",
        "Workflow automation",
        "Documentation and maintainability improvements",
        "Cloud data integration support"
      ],
      situations: [
        "A scheduled pipeline regularly fails",
        "Data from multiple systems does not reconcile",
        "Teams depend on manual spreadsheet processes",
        "Existing integrations have become difficult to maintain",
        "Reporting teams do not trust the underlying data"
      ],
      deliverables: [
        "Pipeline and workflow assessment",
        "Identified bottlenecks and issues",
        "Recommended remediation plan",
        "Improved pipeline implementation, where agreed",
        "Validation and documentation"
      ]
    },
    {
      id: "service-analytics",
      num: "02",
      formValue: "Analytics & Reporting",
      title: "Analytics & Reporting Accelerator",
      tone: "blue",
      description:
        "Businesses need more than dashboards. They need accurate, consistent and understandable information that helps people make better decisions.",
      capabilities: [
        "Business intelligence dashboard development",
        "KPI design and reporting frameworks",
        "Data modelling",
        "Power BI and Tableau development",
        "SQL-based analysis",
        "DAX and Power Query",
        "Reporting automation",
        "Data consolidation and visualisation",
        "Existing dashboard improvement"
      ],
      situations: [
        "Management reports take hours or days to prepare",
        "Different departments report different numbers",
        "Leadership lacks a consolidated view of performance",
        "Dashboards contain too much information but too little insight",
        "Business metrics are not consistently defined"
      ],
      deliverables: [
        "Reporting requirements assessment",
        "KPI and metric definitions",
        "Data model and dashboard design",
        "Interactive reporting dashboards",
        "Documentation and handover"
      ]
    },
    {
      id: "service-partner",
      num: "03",
      formValue: "Data Engineering Partnership",
      title: "Data Engineering Delivery Partner",
      tone: "blush",
      description:
        "For businesses and technology consultancies that need additional data engineering and analytics delivery capacity, Sushil Consulting can work as a complementary delivery partner.",
      capabilities: [
        "ETL and ELT development",
        "Data transformation",
        "Cloud data integration",
        "Python and SQL development",
        "Databricks and Snowflake workflows",
        "AWS and Azure data services",
        "Analytics engineering",
        "Reporting and dashboard delivery",
        "Technical documentation"
      ],
      situationsTitle: "Who This Is For",
      situations: [
        "Software development companies",
        "BI and analytics consultancies",
        "Cloud implementation partners",
        "SaaS businesses",
        "Businesses with temporary delivery capacity gaps"
      ],
      deliverablesTitle: "Collaboration Structures",
      deliverables: [
        "Defined project-based delivery",
        "Scoped implementation support",
        "Additional engineering capacity",
        "White-label or behind-the-scenes delivery, subject to an agreed arrangement"
      ]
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
      title: "Discovery",
      summary: "Understand the business context, existing systems, stakeholders and objectives.",
      details: "We start with a focused conversation around what decisions are currently difficult, where data originates and who relies on the outputs.",
      output: "Shared clarity on business priorities and problem boundaries."
    },
    {
      num: "02",
      title: "Assessment",
      summary: "Review the current environment, identify technical constraints and establish priorities.",
      details: "We inspect existing pipelines, spreadsheets, data quality pain points and platform capabilities to pinpoint root causes rather than symptoms.",
      output: "Clear technical diagnosis and prioritised options for moving forward."
    },
    {
      num: "03",
      title: "Proposal and scope",
      summary: "Agree on deliverables, responsibilities, milestones and the scope of work.",
      details: "Before implementation begins, both sides align on what will be built, how success will be checked, realistic timelines and commercial terms.",
      output: "Written scope with clear deliverables and milestones."
    },
    {
      num: "04",
      title: "Implementation",
      summary: "Build, improve or integrate the required data solution.",
      details: "We develop modular pipelines, data models or dashboards in structured increments with regular check-ins so there are no late surprises.",
      output: "Working pipelines, models or reporting components in your environment."
    },
    {
      num: "05",
      title: "Validation and handover",
      summary: "Test the solution, validate outputs, document the work and hand over agreed deliverables.",
      details: "We reconcile figures against agreed baselines, write practical runbooks and walk your team through day-to-day operation and maintenance.",
      output: "Validated outputs, clear documentation and confident internal handover."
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
