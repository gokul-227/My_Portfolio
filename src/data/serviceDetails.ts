/**
 * Extended, per-service detail copy for the service pages.
 * Evidence slugs must exist in projects.json; nothing here states
 * client outcomes, prices or testimonials.
 */
export interface ServiceDetail {
  tone: string;
  problems: string[];
  audience: string[];
  technologies: string[];
  risks: string[];
  faq: { q: string; a: string }[];
  portfolio: string[];
}

export const serviceTones: Record<string, string> = {
  architecture: "blue",
  engineering: "violet",
  operations: "teal",
  creative: "pink",
};

export const servicePhases: Record<string, { title: string; text: string }[]> =
  {
    architecture: [
      { title: "Discovery", text: "Workloads, constraints, dependencies and the decisions that matter most." },
      { title: "Options", text: "Implementable alternatives compared on security, reliability, cost and operability." },
      { title: "Decision", text: "A recommended target with recorded trade-offs and a sequenced plan." },
      { title: "Enablement", text: "Walkthroughs and support while your team starts delivery." },
    ],
    engineering: [
      { title: "Scope", text: "Requirements, interfaces and acceptance criteria agreed up front." },
      { title: "Design", text: "Data model, service boundaries and failure behaviour made explicit." },
      { title: "Build", text: "Incremental, reviewable delivery with tests alongside the code." },
      { title: "Release", text: "Deployment, validation in the target environment and handover." },
    ],
    operations: [
      { title: "Baseline", text: "Current cost, reliability, monitoring and ownership measured first." },
      { title: "Prioritise", text: "A backlog ranked by impact, effort and risk." },
      { title: "Improve", text: "Controlled changes with rollback paths and verification against the baseline." },
      { title: "Sustain", text: "Runbooks, alerts and an agreed support rhythm." },
    ],
    creative: [
      { title: "Brief", text: "Goal, audience, platforms, formats and source material." },
      { title: "First cut", text: "A complete first version for consolidated feedback." },
      { title: "Refine", text: "Agreed revision rounds against the brief." },
      { title: "Deliver", text: "Final exports per platform and organised files." },
    ],
  };

const cloudFaq = [
  {
    q: "Do you only work with AWS?",
    a: "AWS is my primary platform. I also work with Google Cloud and Azure, and recommend whichever fits the workload and your team.",
  },
  {
    q: "Can you also implement what you design?",
    a: "Yes. I build the infrastructure, pipelines and services myself, or work alongside your engineers through delivery.",
  },
];
const engFaq = [
  {
    q: "Do you join an existing team or deliver independently?",
    a: "Both. I can own a defined piece end to end or embed with your engineers and follow your workflow and review process.",
  },
  {
    q: "What do we own at the end?",
    a: "All code, infrastructure definitions, tests and documentation are yours, in your repositories.",
  },
];
const opsFaq = [
  {
    q: "Do you need production access?",
    a: "Only the access the agreed scope requires, granted and revoked through your own identity controls.",
  },
  {
    q: "Is ongoing support possible?",
    a: "Yes, as a monthly retainer with an agreed scope and response expectations.",
  },
];
const creativeFaq = [
  {
    q: "How many revision rounds are included?",
    a: "The number is agreed in the brief before work starts, so expectations are clear on both sides.",
  },
  {
    q: "Do I receive the working files?",
    a: "Final exports are always included; working files are delivered when they are part of the agreed scope.",
  },
];

export const serviceDetails: Record<string, ServiceDetail> = {
  "cloud-architecture-design": {
    tone: "blue",
    problems: [
      "A new product needs a cloud foundation that will not have to be rebuilt in a year.",
      "An existing AWS estate grew organically and nobody can explain its boundaries.",
      "Security, reliability and cost requirements are known but not yet designed for.",
    ],
    audience: ["Startups choosing their first production architecture", "Scale-ups outgrowing an early design", "Enterprises planning a modernization"],
    technologies: ["AWS Well-Architected", "VPC / IAM", "Lambda", "ECS / Fargate", "S3", "RDS / Aurora", "DynamoDB", "API Gateway", "EventBridge", "Terraform"],
    risks: ["Expensive re-platforming after launch", "Security boundaries added as an afterthought", "Designs the team cannot operate"],
    faq: cloudFaq,
    portfolio: ["inhouse-cloud-archival-solution", "neobim-cloud-platform", "healthcare-application-modernization-on-aws"],
  },
  "multi-cloud-platform-advisory": {
    tone: "indigo",
    problems: [
      "You must choose between AWS, Google Cloud and Azure for a new workload.",
      "Workloads span several providers without a coherent identity or network model.",
      "A provider migration is being considered but its true scope is unclear.",
    ],
    audience: ["Teams with workloads on more than one cloud", "Companies evaluating a provider change", "Product teams with customer-driven cloud requirements"],
    technologies: ["AWS", "Google Cloud (Cloud Run, Cloud SQL, BigQuery)", "Azure", "Terraform", "Workload identity federation", "Containers"],
    risks: ["Duplicated tooling and skills across providers", "Identity and data-residency gaps", "Migration plans that ignore data gravity"],
    faq: cloudFaq,
    portfolio: ["pliera-platform", "neobim-cloud-platform"],
  },
  "architecture-delivery-review": {
    tone: "cyan",
    problems: [
      "A design is ready for build but nobody independent has challenged it.",
      "Delivery is slipping and the cause seems architectural.",
      "Leadership needs a clear view of technical risk before committing budget.",
    ],
    audience: ["CTOs and engineering leads", "Founders before a major build", "Teams preparing an investment or audit review"],
    technologies: ["Architecture decision records", "C4 / system diagrams", "Threat modelling", "Load and failure analysis", "CI/CD review"],
    risks: ["Hidden single points of failure", "Unowned integrations", "Decisions nobody can explain later"],
    faq: cloudFaq,
    portfolio: ["neobim-cloud-platform", "pliera-platform", "api-system-integration"],
  },
  "cloud-data-security-and-governance": {
    tone: "rose",
    problems: [
      "Sensitive data is spread across accounts with unclear access rules.",
      "Auditors ask for lineage, retention and encryption evidence.",
      "Least-privilege access exists on paper, not in IAM.",
    ],
    audience: ["Regulated industries: banking, insurance, healthcare", "Data platform teams", "Companies preparing for compliance reviews"],
    technologies: ["IAM", "Lake Formation", "KMS", "Secrets Manager", "CloudTrail", "Macie", "S3 Object Lock", "Glue Data Catalog"],
    risks: ["Over-privileged roles", "Unencrypted or unclassified data", "Retention that cannot be proven"],
    faq: cloudFaq,
    portfolio: ["inhouse-cloud-archival-solution", "aws-rdbms-archival-governance-lakehouse", "aws-multidb-archival-governance-lakehouse"],
  },
  "cloud-migration": {
    tone: "orange",
    problems: [
      "On-premise or legacy workloads must move to the cloud without business disruption.",
      "Historical data must be migrated and reconciled, not just copied.",
      "Previous migration attempts stalled on unknown dependencies.",
    ],
    audience: ["Companies leaving data centres", "Teams modernising legacy applications", "Businesses consolidating cloud accounts"],
    technologies: ["AWS DMS", "AWS DataSync", "Glue", "S3", "RDS / Aurora", "Step Functions", "Terraform", "CloudFormation"],
    risks: ["Data loss or silent truncation", "Cutovers without rollback", "Lift-and-shift that raises cost"],
    faq: cloudFaq,
    portfolio: ["history-data-migration", "healthcare-application-modernization-on-aws", "data-extract-report-migration"],
  },
  "backend-api-engineering": {
    tone: "violet",
    problems: [
      "Systems need reliable APIs and integrations between them.",
      "An existing backend is hard to change and harder to test.",
      "Partner or enterprise integrations fail silently.",
    ],
    audience: ["Product companies building their platform", "Enterprises integrating HR, CRM or finance systems", "Teams replacing file-based integrations"],
    technologies: ["Python", "FastAPI / Flask", "REST / OpenAPI", "API Gateway", "Lambda", "PostgreSQL", "DynamoDB", "SQS / SNS"],
    risks: ["Breaking contract changes", "Retries that duplicate data", "Integrations without observability"],
    faq: engFaq,
    portfolio: ["api-system-integration", "csv-to-api-migration", "pliera-platform"],
  },
  "software-product-engineering": {
    tone: "pink",
    problems: [
      "A product idea needs to become a working, deployable application.",
      "An MVP needs a foundation that survives real users.",
      "Frontend, backend and deployment are owned by nobody end to end.",
    ],
    audience: ["Founders building an MVP", "SaaS teams adding major features", "Companies needing a full-stack engineer who also architects"],
    technologies: ["TypeScript", "React / Next.js", "Astro", "Python", "PostgreSQL", "Docker", "CI/CD", "Cloud hosting"],
    risks: ["MVPs that must be rewritten", "Unclear account and permission models", "No path from prototype to production"],
    faq: engFaq,
    portfolio: ["remote-ai-platform", "followers-only", "pliera-platform"],
  },
  "data-engineering-warehousing": {
    tone: "teal",
    problems: [
      "Data sits in many sources and nobody trusts the reports.",
      "Pipelines are manual, slow or fail without anyone noticing.",
      "A lakehouse or warehouse is needed for analytics or archival.",
    ],
    audience: ["Analytics and BI teams", "Companies replacing legacy ETL tools", "Organisations with archival or retention requirements"],
    technologies: ["PySpark", "AWS Glue", "Athena", "Apache Iceberg", "Redshift", "Airflow / MWAA", "dbt", "S3"],
    risks: ["Pipelines without validation", "Unbounded storage cost", "Schemas that cannot evolve"],
    faq: engFaq,
    portfolio: ["inhouse-cloud-archival-solution", "ciam-data-ingestion", "lrl-data-ingestion"],
  },
  "real-time-data-processing": {
    tone: "amber",
    problems: [
      "Business events must be processed as they happen, not overnight.",
      "Systems need to react to each other without tight coupling.",
      "Batch jobs no longer meet freshness requirements.",
    ],
    audience: ["Platforms with event-driven workflows", "Teams moving from batch to streaming", "Integration-heavy enterprises"],
    technologies: ["EventBridge", "Kinesis", "Kafka / MSK", "SQS / SNS", "Lambda", "Step Functions", "DynamoDB Streams"],
    risks: ["Lost or duplicated events", "Unbounded retries", "No replay or recovery path"],
    faq: engFaq,
    portfolio: ["api-system-integration", "aws-data-anamoly-intelligence-platform", "ciam-data-ingestion"],
  },
  "applied-ai-data-applications": {
    tone: "indigo",
    problems: [
      "Teams want AI features grounded in their own data.",
      "Knowledge is locked in documents nobody can search.",
      "Analytics users need natural-language access to governed data.",
    ],
    audience: ["Product teams adding AI features", "Enterprises with large internal knowledge bases", "Data teams exploring conversational analytics"],
    technologies: ["Amazon Bedrock", "Retrieval-augmented generation", "Embeddings / vector search", "Python", "Athena", "QuickSight"],
    risks: ["Answers without sources", "Sensitive data exposed to models", "Demos that never reach production"],
    faq: engFaq,
    portfolio: ["aws-engineering-knowledge-chatbot", "aws-lakehouse-conversational-analytics", "aws-data-anamoly-intelligence-platform"],
  },
  "cloud-infrastructure-automation": {
    tone: "green",
    problems: [
      "Environments are created by hand and drift apart.",
      "Releases depend on one person and a checklist.",
      "Nobody can rebuild production from code.",
    ],
    audience: ["Teams without a dedicated platform engineer", "Companies standardising environments", "Products preparing for scale"],
    technologies: ["Terraform", "CloudFormation", "GitHub Actions", "GitLab CI", "Docker", "Kubernetes", "CloudWatch"],
    risks: ["Configuration drift", "Manual, unrepeatable releases", "No disaster-recovery path"],
    faq: opsFaq,
    portfolio: ["neobim-cloud-platform", "pliera-platform", "inhouse-cloud-archival-solution"],
  },
  "cloud-cost-optimization": {
    tone: "amber",
    problems: [
      "The cloud bill keeps rising without matching growth.",
      "Data storage and processing costs are not understood.",
      "Licences for legacy tools could be replaced by managed services.",
    ],
    audience: ["Finance-conscious startups", "Data-heavy platforms", "Enterprises reviewing licence spend"],
    technologies: ["AWS Cost Explorer", "Budgets", "S3 lifecycle / Glacier", "Partitioning", "Right-sizing", "Savings Plans"],
    risks: ["Savings that harm reliability", "Unmeasured optimisation", "Data deleted that must be retained"],
    faq: opsFaq,
    portfolio: ["inhouse-cloud-archival-solution", "database-archival-solution", "aws-flat-file-archival-lakehouse"],
  },
  "cloud-maintenance": {
    tone: "cyan",
    problems: [
      "A running environment has no clear owner.",
      "Alerts are noisy or missing.",
      "Upgrades and patches keep getting postponed.",
    ],
    audience: ["Small and medium-sized businesses", "Startups after their first launch", "Teams whose original engineer has left"],
    technologies: ["CloudWatch", "AWS Config", "Systems Manager", "Backup", "Terraform", "Runbooks"],
    risks: ["Silent failures", "Unpatched services", "Undocumented recovery"],
    faq: opsFaq,
    portfolio: ["inhouse-cloud-archival-solution", "neobim-cloud-platform"],
  },
  "video-editing-and-post-production": {
    tone: "rose",
    problems: ["Raw footage needs to become a clear, platform-ready story.", "Brand videos look inconsistent across channels."],
    audience: ["Founders and small teams", "Personal brands", "Product launches"],
    technologies: ["Premiere Pro", "After Effects", "Final Cut Pro", "DaVinci Resolve", "CapCut"],
    risks: ["Edits that miss the audience", "Wrong formats per platform"],
    faq: creativeFaq,
    portfolio: [],
  },
  "photo-editing-and-image-preparation": {
    tone: "orange",
    problems: ["Images need consistent colour, crop and quality.", "Product or profile photos are not web-ready."],
    audience: ["E-commerce and product teams", "Professionals and personal brands", "Event organisers"],
    technologies: ["Lightroom", "Photoshop", "Export presets per platform"],
    risks: ["Inconsistent look across a set", "Oversized or low-quality web images"],
    faq: creativeFaq,
    portfolio: [],
  },
  "graphic-design-and-marketing-assets": {
    tone: "violet",
    problems: ["Marketing needs assets faster than an agency can deliver.", "Materials look different across channels."],
    audience: ["Startups and small businesses", "Product launches", "Event and social campaigns"],
    technologies: ["Photoshop", "Illustrator", "Canva", "Figma"],
    risks: ["Off-brand materials", "Assets in the wrong sizes"],
    faq: creativeFaq,
    portfolio: [],
  },
  "brand-identity-and-visual-consistency": {
    tone: "blue",
    problems: ["A young brand needs a consistent visual language.", "Existing assets drift from the brand over time."],
    audience: ["New ventures", "Rebranding small businesses", "Personal brands"],
    technologies: ["Illustrator", "Figma", "Brand guideline documents"],
    risks: ["Inconsistent identity", "Guidelines nobody can apply"],
    faq: creativeFaq,
    portfolio: [],
  },
  "social-content-and-platform-adaptation": {
    tone: "teal",
    problems: ["One piece of content must work on every platform.", "Posting is irregular and formats are inconsistent."],
    audience: ["Founders building an audience", "Small marketing teams", "Product and event launches"],
    technologies: ["CapCut", "Premiere Pro", "Canva", "Platform-specific export formats"],
    risks: ["Cropped or unreadable content", "Mismatched aspect ratios"],
    faq: creativeFaq,
    portfolio: [],
  },
  "creative-direction-and-visual-storytelling": {
    tone: "amber",
    problems: ["A campaign needs one coherent visual story.", "Several contributors produce material without shared direction."],
    audience: ["Product launches", "Founders presenting to investors", "Brands planning a campaign"],
    technologies: ["Moodboards", "Storyboards", "Figma", "Premiere Pro"],
    risks: ["Disjointed campaigns", "Message lost in execution"],
    faq: creativeFaq,
    portfolio: [],
  },
};
