export const EXPERIENCE_DATA = {
  eyebrow: "The Data Experience · Interactive Showcase",
  heroHeadline: "See the story",
  heroAccent: "behind the data.",
  heroDescription:
    "Explore real, openly licensed public datasets through interactive demonstrations showing how data engineering, analytics engineering and BI turn raw records into business intelligence.",
  attributionNotice:
    "These demonstrations use openly licensed public datasets for illustrative capability showcases — they are not client engagements or proprietary Sushil Consulting data.",

  demonstrations: [
    {
      slug: "ecommerce-intelligence",
      status: "live",
      statusLabel: "Live · Interactive Dashboard",
      licenceLabel: "CC BY 4.0 · Verified",
      title: "E-commerce & Supply Chain Intelligence",
      datasetTitle: "DataCo Smart Supply Chain Dataset (Mendeley Data)",
      summary:
        "180,519 order items across 65,752 unique orders (Jan 2015 – Jan 2018) spanning 5 global markets, 50 product categories and 4 shipping modes.",
      questions: [
        "How do monthly realised sales, order volumes and AOV move over time?",
        "Which product categories and global markets drive revenue concentration?",
        "Why do express shipping modes miss scheduled delivery SLAs?",
        "How does delivery lateness compare against profit per order?"
      ],
      capabilities: ["Data Engineering", "Order-Grain Modelling", "Executive BI", "Operational SLA Analytics"],
      ctaLabel: "Launch E-commerce Dashboard",
      href: "./ecommerce-intelligence/index.html"
    },
    {
      slug: "global-energy-analytics",
      status: "planned",
      statusLabel: "Planned · Architecture Ready",
      licenceLabel: "OWID CC BY 4.0",
      title: "Global Energy Analytics",
      datasetTitle: "Our World in Data — Energy Dataset (owid/energy-data)",
      summary:
        "Planned comparative exploration of primary energy consumption, renewable transition curves and electricity generation mixes across countries.",
      questions: [
        "How has renewable share of electricity generation shifted by region?",
        "Which economies decouple consumption growth from fossil fuel share?",
        "How do per-capita generation profiles compare across decades?"
      ],
      capabilities: ["Time-Series Normalisation", "Cross-Country Benchmarking", "Third-Party Provenance Audit"],
      ctaLabel: "In Governance Review",
      href: null
    },
    {
      slug: "customer-intelligence-ml",
      status: "planned",
      statusLabel: "Planned · Architecture Ready",
      licenceLabel: "UCI CC BY 4.0",
      title: "Customer Intelligence & Machine Learning",
      datasetTitle: "Online Retail Transactional Dataset (UCI ID 352)",
      summary:
        "Planned RFM segmentation and explainable repeat-purchase modelling complete with documented leakage controls, feature importance and baseline metrics.",
      questions: [
        "Which RFM customer cohorts account for recurring purchase stability?",
        "What temporal features best separate one-time vs repeat buyers?",
        "Where do baseline logistic and tree models misclassify?"
      ],
      capabilities: ["Feature Engineering", "RFM Clustering", "Explainable Classification", "Leakage Auditing"],
      ctaLabel: "In Pipeline Design",
      href: null
    }
  ],

  architectureStages: [
    {
      num: "01",
      title: "Source Acquisition & Licence Gate",
      summary: "Verify commercial, redistribution and attribution terms before ingestion.",
      detail:
        "Public datasets are audited at source. For example, Olist Kaggle data (CC BY-NC-SA 4.0) was excluded due to NonCommercial terms and substituted with DataCo (Mendeley Data, CC BY 4.0)."
    },
    {
      num: "02",
      title: "Privacy Stripping & Validation",
      summary: "Drop direct/masked identifiers and enforce schema and uniqueness checks.",
      detail:
        "Emails, names, passwords, street addresses and image URLs are dropped immediately in Python before asserting unique Order Item IDs and valid dates."
    },
    {
      num: "03",
      title: "Order-Grain Modelling",
      summary: "Deduplicate multi-item orders to eliminate inflated KPIs and averages.",
      detail:
        "Because one order can span up to 5 categories across multiple line items, order-level metrics (orders, AOV, delivery days) are deduplicated at Order Id grain."
    },
    {
      num: "04",
      title: "Precomputed Cube Aggregation",
      summary: "Compress 95 MB raw CSV into a 324 KB filterable analytical payload.",
      detail:
        "Instead of shipping millions of raw cells to the browser, Pandas aggregates exact fact cubes across months, markets, categories and shipping modes."
    },
    {
      num: "05",
      title: "Consistent Interactive UI",
      summary: "Every KPI card and chart recalculates from the same filtered slice.",
      detail:
        "Lazy-loaded visualisations react instantaneously in the browser with clear formula definitions, data limitations and evidence-backed insights."
    }
  ],

  demonstratedCapabilities: [
    { name: "Data Engineering", desc: "Reproducible Python ingestion, PII stripping and schema gates." },
    { name: "Analytics Engineering", desc: "Grain-safe deduplication separating line-item and order KPIs." },
    { name: "Business Intelligence", desc: "Multi-dimensional KPIs, time-series and category drill-downs." },
    { name: "Data Science", desc: "Operational correlation checks that distinguish association from causation." },
    { name: "Machine Learning", desc: "Governed feature/leakage documentation ready for segmentation & scoring." },
    { name: "Data Visualisation", desc: "Accessible interactive charts built for non-technical decision-makers." }
  ],

  businessRelevance: [
    "Spot operational bottlenecks — such as unrealistic express shipping SLAs — obscured by headline averages.",
    "Track revenue concentration and margin dispersion across lines without spreadsheet reconciliation.",
    "Align executives and operators on consistent KPI formulas and grain definitions.",
    "Replace slow manual month-end exports with automated pipelines feeding clear reporting views."
  ]
};
