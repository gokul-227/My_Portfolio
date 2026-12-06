/** About-page narrative. Every statement traces to profile.ts, experience.json, products.ts or the resume. */
export const careerPhases = [
  {
    period: "2018 – 2019",
    title: "Engineering foundations",
    tone: "tone-cyan",
    icon: "code",
    roles: ["iprimed"],
    text: "Started as a software engineer: Python, SQL and automation, testing and debugging, and learning how production code is reviewed, released and supported.",
  },
  {
    period: "2019 – 2022",
    title: "Enterprise delivery on AWS",
    tone: "tone-blue",
    icon: "cloud",
    roles: ["ibm", "infosys"],
    text: "Moved into enterprise programmes: mainframe-to-AWS data migration for a healthcare client, archival and lifecycle pipelines, and the reconciliation discipline large organisations require.",
  },
  {
    period: "2022 – 2025",
    title: "Serverless, integration and data platforms",
    tone: "tone-violet",
    icon: "layers",
    roles: ["aligned-automation", "code-experts", "eclerx"],
    text: "Designed serverless ingestion, enterprise API integrations and healthcare and customer-identity data platforms, owning the path from source systems to validated, queryable data.",
  },
  {
    period: "2025 – 2026",
    title: "Banking-scale data architecture",
    tone: "tone-orange",
    icon: "database",
    roles: ["natwest"],
    text: "At NatWest Group, built an AWS-native archival platform replacing Informatica ILM: PySpark on Glue, Iceberg on Athena and Airflow orchestration, processing 2–3 TB a day.",
  },
  {
    period: "2026 – today",
    title: "Platform architecture in Berlin",
    tone: "tone-teal",
    icon: "spark",
    roles: ["neobim"],
    text: "At neoBIM in Berlin, connecting cloud architecture, data-platform engineering and application delivery across the neoBIM and PLIERA products.",
  },
];

export const valuePillars = [
  {
    title: "Architecture that ships",
    tone: "tone-blue",
    icon: "layers",
    text: "Designs are written to be implemented. I carry decisions through code, infrastructure and release, so nothing is lost in a handoff.",
  },
  {
    title: "Data you can trust",
    tone: "tone-teal",
    icon: "database",
    text: "Validation, reconciliation, lineage and access controls are part of the pipeline, not an afterthought.",
  },
  {
    title: "Cost and reliability by design",
    tone: "tone-orange",
    icon: "chart",
    text: "Licensing, compute and operating effort are architecture inputs. The NatWest platform cut reported annual licence cost by about 35%.",
  },
  {
    title: "Security and governance built in",
    tone: "tone-violet",
    icon: "shield",
    text: "IAM, Lake Formation, KMS, least privilege and auditability are designed with the workload, across multi-account environments.",
  },
];

export const philosophy = [
  { title: "Start with the business workflow", text: "Understand who depends on the system and what failure costs before choosing services." },
  { title: "Make boundaries explicit", text: "Service ownership, data ownership and trust boundaries are written down and reviewed." },
  { title: "Prefer boring, operable technology", text: "Managed services and proven patterns, unless a requirement justifies something new." },
  { title: "Automate the path to production", text: "Infrastructure as code, CI/CD and repeatable releases from the first increment." },
  { title: "Measure before optimising", text: "Baselines first, then changes verified against them." },
  { title: "Document for the next engineer", text: "Decision records, runbooks and diagrams the team can maintain without me." },
];

export const architecturePrinciples = [
  { title: "Fail safely", text: "Retries, idempotency, dead-letter paths and recovery are designed, not discovered.", tone: "tone-rose" },
  { title: "Least privilege", text: "Identities and data access are scoped to the job, across every account.", tone: "tone-violet" },
  { title: "Evolvable data", text: "Open table formats and schema evolution, so tomorrow’s query does not need a migration.", tone: "tone-teal" },
  { title: "Observable by default", text: "Logs, metrics and alerts that explain what happened, not just that something did.", tone: "tone-amber" },
  { title: "Cost as a constraint", text: "Every component has a cost owner and a reason to exist.", tone: "tone-orange" },
  { title: "Reversible decisions", text: "Prefer choices that can be changed cheaply; deliberate on those that cannot.", tone: "tone-blue" },
];

export const lifecycle = [
  { title: "Requirements", text: "Workflows, constraints, data and non-functional requirements made testable.", icon: "document", tone: "tone-blue" },
  { title: "Architecture", text: "Options compared, trade-offs recorded, boundaries agreed.", icon: "layers", tone: "tone-violet" },
  { title: "Build", text: "Python, PySpark, SQL, APIs and pipelines implemented hands-on.", icon: "code", tone: "tone-indigo" },
  { title: "Deploy", text: "Terraform, CloudFormation and CI/CD for repeatable releases.", icon: "rocket", tone: "tone-orange" },
  { title: "Operate", text: "Monitoring, alerting, runbooks and recovery paths.", icon: "terminal", tone: "tone-teal" },
  { title: "Improve", text: "Cost, performance and reliability reviewed against baselines.", icon: "chart", tone: "tone-green" },
];

export const industries = [
  { title: "Banking & financial services", text: "Data archival, retention and governance for NatWest Group.", icon: "briefcase", tone: "tone-blue" },
  { title: "Healthcare & life sciences", text: "Mainframe migration, health scorecards and healthcare data ingestion.", icon: "shield", tone: "tone-rose" },
  { title: "Insurance & customer identity", text: "Customer identity and access analytics on AWS.", icon: "users", tone: "tone-violet" },
  { title: "HR technology", text: "Eightfold, Oracle HCM and Taleo integrations and migrations.", icon: "plug", tone: "tone-amber" },
  { title: "Retail", text: "Enterprise data and reporting delivery.", icon: "chart", tone: "tone-orange" },
  { title: "Engineering software (BIM)", text: "Cloud and data platforms for neoBIM and PLIERA.", icon: "layers", tone: "tone-teal" },
];

export const leadership = [
  "Translate stakeholder requirements into implementation plans and acceptance criteria.",
  "Run architecture and code reviews, and record decisions with their trade-offs.",
  "Work daily with engineers, QA, product and business stakeholders.",
  "Walk clients through solutions and hand over documentation, runbooks and ownership.",
  "Mentor engineers on data-pipeline design, AWS services and delivery discipline.",
];
