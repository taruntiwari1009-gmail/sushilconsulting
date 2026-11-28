/**
 * Central Configuration — The Data Brief by Sushil Consulting
 * Configure the official Substack publication URL in this single file (or via SUBSTACK_URL env var).
 * Leave empty ("") until the Substack publication has been created.
 */

const RAW_PUBLICATION_URL = (process.env.SUBSTACK_URL || "https://tarunwhy.substack.com").trim().replace(/\/+$/, "");

function isValidHttpsUrl(value) {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export const PUBLICATION = {
  name: "The Data Brief by Sushil Consulting",
  shortName: "The Data Brief",
  headline: "Better perspectives. Better decisions.",
  supportingText:
    "Practical perspectives on data engineering, analytics, cybersecurity, cloud technology and the systems shaping modern businesses.",
  introText:
    "Technology moves quickly. Good decisions require more than keeping up with trends. The Data Brief explores the practical side of data, analytics, security and technology, helping business leaders and technology professionals understand what matters and why.",
  purpose:
    "Practical perspectives on data engineering, analytics, cybersecurity, cloud technology and the systems shaping modern businesses.",
  publicationUrl: isValidHttpsUrl(RAW_PUBLICATION_URL) ? RAW_PUBLICATION_URL : "",
  get rssUrl() {
    return this.publicationUrl ? `${this.publicationUrl}/feed` : "";
  },
  get subscribeUrl() {
    return this.publicationUrl ? `${this.publicationUrl}/subscribe` : "";
  },
  subscriptionTitle: "Ideas worth keeping up with.",
  subscriptionCopy:
    "Practical perspectives on data engineering, analytics, security and digital systems — delivered straight from The Data Brief on Substack.",
  categories: [
    {
      key: "data-engineering-platforms",
      label: "Data Engineering & Platforms",
      tone: "lilac",
      topics: [
        "Data engineering",
        "SQL and Python",
        "ETL and ELT",
        "Snowflake",
        "Databricks",
        "Cloud data platforms",
        "Data integration",
        "Data architecture"
      ]
    },
    {
      key: "analytics-intelligence",
      label: "Analytics & Intelligence",
      tone: "blue",
      topics: [
        "Business intelligence",
        "Power BI and Tableau",
        "Data modelling",
        "Reporting automation",
        "KPI frameworks",
        "Decision intelligence"
      ]
    },
    {
      key: "security-trust",
      label: "Security & Trust",
      tone: "blush",
      topics: [
        "Application security",
        "Penetration testing concepts",
        "Network security",
        "Cybersecurity awareness",
        "Data protection",
        "Governance and compliance"
      ]
    },
    {
      key: "building-better-systems",
      label: "Building Better Systems",
      tone: "mint",
      topics: [
        "Technology strategy",
        "Automation",
        "Digital transformation",
        "System architecture",
        "Practical technology decisions",
        "Business and technology alignment"
      ]
    }
  ],
  plannedTopics: [
    {
      num: "01",
      title: "Why Your Business Dashboard Might Be Showing the Wrong Numbers.",
      category: "analytics-intelligence",
      categoryLabel: "Analytics & Intelligence",
      summary:
        "Tracing dashboard discrepancies back to unvalidated joins, partial loads and conflicting metric definitions across spreadsheets.",
      outline:
        "Most reporting errors happen long before a chart is designed. This upcoming brief explores common failure points — duplicate keys from joins, silent upstream skips and unaligned business rules — and practical checks that prevent them."
    },
    {
      num: "02",
      title: "ETL vs ELT: What Should Your Business Actually Choose?",
      category: "data-engineering-platforms",
      categoryLabel: "Data Engineering & Platforms",
      summary:
        "Comparing pre-load transformation and in-warehouse transformation for growing cloud teams.",
      outline:
        "When should data be reshaped before entering your warehouse versus inside Snowflake or Databricks? A plain-English breakdown covering cost, governance, raw auditability and team skillsets."
    },
    {
      num: "03",
      title: "Five Signs Your Data Pipeline Needs Attention.",
      category: "data-engineering-platforms",
      categoryLabel: "Data Engineering & Platforms",
      summary:
        "Early operational symptoms that show a data workflow is becoming fragile or overly dependent on manual intervention.",
      outline:
        "Covers Monday-morning manual re-runs, silent schema drift, unexplained row-count shifts, single-person script knowledge and brittle cross-file dependencies."
    },
    {
      num: "04",
      title: "Why Data Quality Should Come Before Dashboard Development.",
      category: "analytics-intelligence",
      categoryLabel: "Analytics & Intelligence",
      summary:
        "Why polished visuals built over unvalidated inputs quickly erode stakeholder trust.",
      outline:
        "Explains how lightweight upstream checks — completeness, uniqueness and reconciliation — save teams from rebuilding credibility after a dashboard launch."
    },
    {
      num: "05",
      title: "How Small Businesses Can Approach Data Automation.",
      category: "building-better-systems",
      categoryLabel: "Building Better Systems",
      summary:
        "Practical automation steps for small and mid-sized organisations without over-engineering.",
      outline:
        "A pragmatic path starting with high-friction recurring spreadsheets, standardising source extracts and automating core refreshes before adopting heavier platforms."
    },
    {
      num: "06",
      title: "What Makes a Good KPI Framework?",
      category: "analytics-intelligence",
      categoryLabel: "Analytics & Intelligence",
      summary:
        "Connecting metrics to explicit ownership, shared definitions and operational decisions.",
      outline:
        "Shows how to move from crowded metric walls to a focused set of unambiguously defined KPIs linked directly to leadership actions."
    },
    {
      num: "07",
      title: "Snowflake vs Databricks: Understanding Their Different Roles.",
      category: "data-engineering-platforms",
      categoryLabel: "Data Engineering & Platforms",
      summary:
        "How cloud data warehousing and lakehouse engineering platforms differ in everyday practice.",
      outline:
        "Separates marketing hype from practical workload fit across SQL analytics, Python/PySpark engineering and team maintainability."
    },
    {
      num: "08",
      title: "Understanding the OWASP Top 10: What Business Owners Should Know.",
      category: "security-trust",
      categoryLabel: "Security & Trust",
      summary:
        "A non-jargon introduction to the most common web and application security risks.",
      outline:
        "Translates core application risks — broken access control, injection, misconfiguration and authentication gaps — into business-risk language for founders and product leaders."
    },
    {
      num: "09",
      title: "Why Application Security Should Be Part of Software Development.",
      category: "security-trust",
      categoryLabel: "Security & Trust",
      summary:
        "Building security thinking into architecture and engineering workflows rather than bolting it on at launch.",
      outline:
        "Explores why early threat modelling, dependency hygiene and secure defaults cost far less than remediating issues in production."
    },
    {
      num: "10",
      title: "What Businesses Should Understand About Network Security.",
      category: "security-trust",
      categoryLabel: "Security & Trust",
      summary:
        "Practical fundamentals around segmentation, access boundaries and protecting connected business systems.",
      outline:
        "Covers least-privilege network boundaries, encrypted transit, credential separation and everyday hygiene for modern cloud-connected teams."
    }
  ]
};
