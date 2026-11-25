export interface ProjectInsight {
  discipline: string;
  decision: string;
  review: string;
  flow: string[];
}
export const projectInsights: Record<string, ProjectInsight> = {
  "neobim-cloud-platform": {
    discipline: "Cloud platform engineering",
    decision: "Preserve runtime compatibility while modernizing delivery",
    review:
      "Review which services can move independently, which artifacts must remain compatible and where a migration needs a coordinated release gate.",
    flow: [
      "Application entry",
      "Identity context",
      "Modeling services",
      "Project artifacts",
    ],
  },
  "pliera-platform": {
    discipline: "Platform architecture",
    decision: "Keep domain boundaries visible across a connected product",
    review:
      "Trace one import or export from permission check through the job lifecycle and durable result; inspect what happens if deployment occurs during processing.",
    flow: [
      "Project context",
      "Authorized API",
      "Domain data",
      "Background jobs",
    ],
  },
  "remote-ai-platform": {
    discipline: "Product & backend engineering",
    decision: "Connect public discovery to protected workspace behavior",
    review:
      "Walk through a public job, authenticated application and staff action; compare their authorization and persistence requirements.",
    flow: [
      "Public discovery",
      "Authenticated action",
      "Domain permissions",
      "Durable workspace",
    ],
  },
  "followers-only": {
    discipline: "Product security",
    decision: "Treat paid access as an entitlement lifecycle",
    review:
      "Review duplicate or delayed sandbox events, revoked membership and a direct request for a private media object.",
    flow: [
      "Opaque session",
      "Content policy",
      "Entitlement check",
      "Private media",
    ],
  },
  "inhouse-cloud-archival-solution": {
    discipline: "Governed data platforms",
    decision: "Separate successful extraction from safe source removal",
    review:
      "Follow one table from discovery through reconciliation and identify the evidence that permits or prevents the next lifecycle stage.",
    flow: [
      "Source discovery",
      "Iceberg archive",
      "Reconciliation",
      "Lifecycle decision",
    ],
  },
  "api-system-integration": {
    discipline: "API integration",
    decision: "Centralize integration rules without hiding downstream failures",
    review:
      "Inspect an invalid parameter, an unauthorized operation and a downstream timeout; explain what the caller and operator each need to see.",
    flow: [
      "Eightfold request",
      "Middleware rules",
      "HCM / Taleo",
      "Execution result",
    ],
  },
  "data-extract-report-migration": {
    discipline: "Data orchestration",
    decision: "Make report transfer traceable across a file boundary",
    review:
      "Trace a failed transfer after successful extraction and explain how execution metadata distinguishes re-extraction from delivery recovery.",
    flow: ["Report schedule", "HCM extraction", "Staged transfer", "Taleo SMB"],
  },
  "csv-to-api-migration": {
    discipline: "Data integration",
    decision: "Validate before crossing an irreversible business boundary",
    review:
      "Review a missing required field and a failure between Worker and Salary operations; identify what reconciliation evidence an operator needs.",
    flow: ["Taleo CSV", "Pre-validation", "Payload mapping", "HCM APIs"],
  },
  "ciam-data-ingestion": {
    discipline: "Analytical data engineering",
    decision: "Balance incremental history with explicit retention",
    review:
      "Compare a newly arrived event with an expiring historical record and trace both through the analytical tables and reporting layer.",
    flow: [
      "Source extracts",
      "Conformed model",
      "Retention window",
      "Athena / Tableau",
    ],
  },
  "healthscore-card": {
    discipline: "Reporting modernization",
    decision: "Turn spreadsheet logic into reviewable transformations",
    review:
      "Select a representative business calculation and compare source inputs, transformation logic and the corresponding Tableau result.",
    flow: [
      "Period inputs",
      "PySpark rules",
      "Reporting model",
      "Tableau output",
    ],
  },
  "healthcare-application-modernization-on-aws": {
    discipline: "Application modernization",
    decision: "Use ingestion status to connect files and application state",
    review:
      "Trace an invalid spreadsheet and a successful upload through EventBridge, processing status and the transaction/search interfaces.",
    flow: [
      "File arrival",
      "Event orchestration",
      "Validated database",
      "Application APIs",
    ],
  },
  "lrl-data-ingestion": {
    discipline: "Data platform integration",
    decision: "Expose a conformed model instead of source-specific formats",
    review:
      "Choose one field that changes meaning between source and conformed layers; explain the rule and its downstream effect.",
    flow: [
      "Raw learning data",
      "Refined structures",
      "Conformed model",
      "Consumer APIs",
    ],
  },
  "database-archival-solution": {
    discipline: "Data lifecycle engineering",
    decision: "Design archival and restoration as related workflows",
    review:
      "Review how an operator selects archival scope and later establishes that restored data matches the intended dataset.",
    flow: [
      "Scoped request",
      "Cloud archive",
      "Validation gate",
      "Restore / purge",
    ],
  },
  "history-data-migration": {
    discipline: "Legacy modernization",
    decision: "Preserve meaning across legacy data representations",
    review:
      "Walk through a copybook field, its mapped output and a reconciliation check; explain how a format-correct result could still be semantically wrong.",
    flow: [
      "Legacy layouts",
      "Mapped conversion",
      "S3 datasets",
      "Athena / UAT",
    ],
  },
  "aws-rdbms-archival-governance-lakehouse": {
    discipline: "Governed data platforms",
    decision: "Keep archival and validation independently inspectable",
    review:
      "Inspect schema, row-count and checksum disagreement; identify how a failed validation should appear in job metadata and the PDF report.",
    flow: [
      "Archive request",
      "Glue archival",
      "Independent validation",
      "Execution report",
    ],
  },
  "aws-flat-file-archival-lakehouse": {
    discipline: "Lakehouse ingestion",
    decision: "Reject ambiguous files before expensive transformation",
    review:
      "Compare an invalid upload, a valid transformation and an Athena query; explain which stage owns each failure.",
    flow: [
      "Validated upload",
      "S3 ingestion",
      "Iceberg processing",
      "Athena query",
    ],
  },
  "aws-multidb-archival-governance-lakehouse": {
    discipline: "Multi-source data architecture",
    decision: "Separate source configuration from execution evidence",
    review:
      "Choose two source schemas and identify which mappings can be shared and which must stay source-specific; inspect the resulting reconciliation records.",
    flow: [
      "Source configuration",
      "Table selection",
      "Archive / validate",
      "Query / job history",
    ],
  },
  "aws-lakehouse-conversational-analytics": {
    discipline: "Applied analytics",
    decision: "Make constrained natural-language queries inspectable",
    review:
      "Try a supported question and an ambiguous one; assess whether the schema mapping, SQL and result explain the behavior clearly.",
    flow: [
      "Uploaded dataset",
      "Schema-aware rules",
      "Athena SQL",
      "Visible result",
    ],
  },
  "aws-engineering-knowledge-chatbot": {
    discipline: "Applied AI retrieval",
    decision: "Favor source-grounded retrieval over unsupported answers",
    review:
      "Ask a question with a clear source passage and one absent from the corpus; inspect chunk relevance, overlap and citation usefulness.",
    flow: [
      "Document chunks",
      "Vector index",
      "Relevant passages",
      "Extractive answer",
    ],
  },
  "aws-data-anamoly-intelligence-platform": {
    discipline: "Analytical decision support",
    decision: "Treat an anomaly as a review signal rather than a verdict",
    review:
      "Compare detector outputs on the same series and inspect the effect of sensitivity; discuss seasonality, missing data and false positives.",
    flow: [
      "Time-series input",
      "Profile / configure",
      "Detect observations",
      "Explain / visualize",
    ],
  },
};
