/**
 * Broad, role-based skills catalogue.
 *
 * Every skill is classified automatically:
 *  - "core":    the skill (or an alias) appears in verified evidence — the
 *               resume's Core Skills section, profile.ts skill groups,
 *               experience.json or projects.json technologies.
 *  - "working": broader role coverage without that production evidence.
 */
import { skills as profileSkills, experience, projects } from "./profile";

export type SkillLevel = "core" | "working";
export type Track =
  | "aws-architect"
  | "aws-developer"
  | "data-engineer"
  | "data-analyst"
  | "backend"
  | "devops"
  | "gcp"
  | "azure"
  | "ai";

export const tracks: { key: Track; label: string }[] = [
  { key: "aws-architect", label: "AWS Architect" },
  { key: "aws-developer", label: "AWS Developer" },
  { key: "data-engineer", label: "Data Engineer" },
  { key: "data-analyst", label: "Data Analyst" },
  { key: "backend", label: "Backend" },
  { key: "devops", label: "DevOps" },
  { key: "gcp", label: "Google Cloud" },
  { key: "azure", label: "Azure" },
  { key: "ai", label: "AI & ML" },
];

/** Core Skills section of the approved resume (Resume_Gokul.docx). */
const resumeEvidence = `
AWS: Airflow, Amazon Q, API Gateway, Athena, Aurora, Cloud9, CloudFormation, CloudFront, CloudTrail, CloudWatch, Cognito, CodeBuild, CodeCommit, CodeDeploy, CodePipeline, DMS, Direct Connect, DocumentDB, DynamoDB, EBS, ECR, ECS, EFS, EMR, EventBridge, Fargate, Glue, IAM, Kinesis, Kafka, Lake Formation, Lambda, QuickSight, RDS, Redshift, Route53, SageMaker, S3, SES, SNS, SQS, Step Functions, Secrets Manager, KMS.
AZURE: Azure Data Factory, Synapse Analytics, Azure Functions, Azure Blob Storage, Azure SQL, API Management, Service Bus, Key Vault, Azure Monitor.
GCP: BigQuery, Cloud Storage, Pub/Sub, Cloud Functions, Cloud Run, API Gateway, Cloud Build, Cloud Logging, IAM.
PROGRAMMING: Python, PySpark, Scala, SQL, Bash, Shell Scripting, Linux.
DATABASES: MySQL, PostgreSQL, SQL Server, Oracle, MongoDB, Snowflake.
BACKEND: REST API, SOAP API, FastAPI, Flask, Microservices, API Development & Integration, Serverless Applications, Authentication, Event-Driven Services, Postman.
DATA ENGINEERING: ETL / ELT, Data Lakes, Lakehouse, Apache Iceberg, Star Schema, Dimensional Modeling, Data Vault, Metadata Management, Schema Design, Data Quality, DBT, Databricks.
TESTING: Unit, Integration, System, Regression, ETL Testing, Data Validation, Data Quality.
DEVOPS: Terraform, Jenkins, Git, GitHub, GitLab, Bitbucket, Docker, Kubernetes, CI/CD, Infrastructure as Code, Cloud Monitoring, Logging, Release Automation, Jira, Confluence, Agile / Scrum.
OTHERS: Solution Architecture, System Design, Distributed Systems, Cloud Migration, High Availability, Disaster Recovery, Security, Governance, Scalability, Performance Optimization, Cost Optimization, Technical Leadership, Team Mentoring, Stakeholder Management, Client Management, Architecture Reviews, Code Reviews, UAT, Technical Documentation.
`;

const evidenceCorpus = [
  resumeEvidence,
  ...profileSkills.flatMap((g) => g.items),
  ...experience.flatMap((r) => r.technologies),
  ...projects.flatMap((p) => p.technologies),
]
  .join(" | ")
  .toLowerCase();

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const mentioned = (term: string, haystack: string) =>
  new RegExp(`(^|[^a-z0-9])${escape(term.toLowerCase())}($|[^a-z0-9])`).test(
    haystack,
  );

interface SkillInput {
  name: string;
  /** Alternative spellings used to find evidence. */
  aka?: string[];
}
type S = string | SkillInput;

export interface Skill {
  name: string;
  level: SkillLevel;
  usedIn: { title: string; href: string }[];
}
export interface SkillGroup {
  title: string;
  tracks: Track[];
  skills: Skill[];
}
export interface SkillArea {
  key: string;
  title: string;
  lead: string;
  icon: string;
  tone: string;
  groups: SkillGroup[];
}

function build(input: S): Skill {
  const { name, aka = [] } = typeof input === "string" ? { name: input } : input;
  const terms = [name, ...aka];
  const level: SkillLevel = terms.some((t) => mentioned(t, evidenceCorpus))
    ? "core"
    : "working";
  const usedIn = projects
    .filter((p) =>
      terms.some((t) => mentioned(t, p.technologies.join(" | ").toLowerCase())),
    )
    .slice(0, 2)
    .map((p) => ({ title: p.title.split(" — ")[0], href: `/portfolio/${p.slug}/` }));
  return { name, level, usedIn };
}
const group = (title: string, tracks: Track[], items: S[]): SkillGroup => ({
  title,
  tracks,
  skills: items.map(build),
});

export const skillAreas: SkillArea[] = [
  {
    key: "aws",
    title: "Amazon Web Services",
    lead: "My primary cloud platform: architecture, development and data engineering across the AWS service catalogue.",
    icon: "cloud",
    tone: "orange",
    groups: [
      group("Compute & containers", ["aws-architect", "aws-developer"], [
        { name: "Lambda", aka: ["AWS Lambda"] },
        { name: "EC2", aka: ["Amazon EC2"] },
        "ECS",
        "Fargate",
        "EKS",
        "ECR",
        "Elastic Beanstalk",
        "Auto Scaling",
        "Batch",
        "App Runner",
      ]),
      group("Storage", ["aws-architect", "data-engineer"], [
        { name: "S3", aka: ["Amazon S3"] },
        { name: "S3 Glacier", aka: ["Glacier"] },
        "EBS",
        "EFS",
        "FSx",
        "Storage Gateway",
        "AWS Backup",
        "Transfer Family",
      ]),
      group("Databases", ["aws-architect", "aws-developer", "backend"], [
        { name: "RDS", aka: ["Amazon RDS"] },
        "Aurora",
        "DynamoDB",
        "DocumentDB",
        "ElastiCache",
        "Neptune",
        "Keyspaces",
        "Timestream",
      ]),
      group("Networking & content delivery", ["aws-architect"], [
        "VPC",
        { name: "Route 53", aka: ["Route53"] },
        "CloudFront",
        "API Gateway",
        "Direct Connect",
        "Transit Gateway",
        "Elastic Load Balancing",
        "PrivateLink",
        "Global Accelerator",
      ]),
      group("Security, identity & compliance", ["aws-architect", "aws-developer"], [
        { name: "IAM", aka: ["IAM / IAM Identity Center"] },
        "IAM Identity Center",
        "KMS",
        "Cognito",
        "Secrets Manager",
        { name: "WAF", aka: ["WAF / Shield"] },
        "Shield",
        "GuardDuty",
        "Security Hub",
        "Macie",
        "Certificate Manager",
        "AWS Organizations",
        "Control Tower",
      ]),
      group("Application integration", ["aws-architect", "aws-developer", "backend"], [
        "SQS",
        "SNS",
        "SES",
        "EventBridge",
        "Step Functions",
        "AppSync",
        { name: "Amazon MQ" },
        { name: "MSK", aka: ["Kafka MSK", "Kafka"] },
      ]),
      group("Analytics & data", ["aws-architect", "data-engineer", "data-analyst"], [
        { name: "Glue", aka: ["AWS Glue"] },
        "Glue DataBrew",
        "Athena",
        "Redshift",
        "EMR",
        "Kinesis",
        "Lake Formation",
        "QuickSight",
        "OpenSearch",
        "DMS",
        "DataSync",
        { name: "MWAA", aka: ["Airflow / MWAA"] },
      ]),
      group("Machine learning & AI", ["ai", "aws-architect"], [
        "SageMaker",
        "Bedrock",
        "Amazon Q",
        "Comprehend",
        "Textract",
        "Rekognition",
        "Kendra",
      ]),
      group("Management & governance", ["aws-architect", "devops"], [
        "CloudWatch",
        "CloudTrail",
        "AWS Config",
        "Systems Manager",
        "Trusted Advisor",
        { name: "Cost Explorer", aka: ["Billing & Cost Management"] },
        "Well-Architected Tool",
      ]),
      group("Developer tools & IaC", ["aws-developer", "devops"], [
        "CloudFormation",
        "AWS CDK",
        "AWS SAM",
        "CodeCommit",
        "CodeBuild",
        "CodeDeploy",
        "CodePipeline",
        "CodeArtifact",
        "Cloud9",
        "X-Ray",
      ]),
    ],
  },
  {
    key: "gcp",
    title: "Google Cloud",
    lead: "Platform and data services for containerised workloads, analytics and event-driven systems.",
    icon: "cloud",
    tone: "blue",
    groups: [
      group("Compute & serverless", ["gcp"], [
        "Cloud Run",
        "Cloud Functions",
        "Compute Engine",
        { name: "GKE", aka: ["Google Kubernetes Engine"] },
        "App Engine",
      ]),
      group("Data & analytics", ["gcp", "data-engineer", "data-analyst"], [
        "BigQuery",
        { name: "Pub/Sub", aka: ["Pub/Sub"] },
        "Dataflow",
        "Dataproc",
        "Cloud Composer",
        "Looker Studio",
      ]),
      group("Storage & databases", ["gcp"], [
        "Cloud Storage",
        { name: "Cloud SQL", aka: ["Cloud SQL / PostgreSQL"] },
        "Firestore",
        "Spanner",
        "Bigtable",
      ]),
      group("Operations & security", ["gcp", "devops"], [
        "Cloud Build",
        { name: "Cloud Logging", aka: ["Cloud Logging / Monitoring"] },
        "Cloud Monitoring",
        "IAM",
        "Workload Identity Federation",
        "Secret Manager",
        "Artifact Registry",
      ]),
      group("AI", ["gcp", "ai"], ["Vertex AI", "Gemini API"]),
    ],
  },
  {
    key: "azure",
    title: "Microsoft Azure",
    lead: "Data integration, serverless and platform services, backed by Azure certifications.",
    icon: "cloud",
    tone: "cyan",
    groups: [
      group("Compute & integration", ["azure", "backend"], [
        "Azure Functions",
        "App Service",
        { name: "AKS", aka: ["Azure Kubernetes Service"] },
        "Azure API Management",
        "Azure Service Bus",
        "Event Grid",
        "Logic Apps",
      ]),
      group("Data & analytics", ["azure", "data-engineer", "data-analyst"], [
        "Azure Data Factory",
        { name: "Azure Synapse Analytics", aka: ["Synapse Analytics"] },
        "Azure Databricks",
        { name: "Azure Blob Storage", aka: ["Blob Storage"] },
        "Azure Data Lake Storage",
        "Azure SQL",
        "Cosmos DB",
        "Power BI",
      ]),
      group("Security & operations", ["azure", "devops"], [
        "Azure Key Vault",
        "Azure Monitor",
        "Microsoft Entra ID",
        "Azure DevOps",
        "Bicep",
      ]),
      group("AI", ["azure", "ai"], [
        "Azure AI Services",
        "Azure OpenAI",
        "Azure Machine Learning",
      ]),
    ],
  },
  {
    key: "data",
    title: "Data engineering & analytics",
    lead: "From ingestion to governed, queryable data: pipelines, lakehouses, modelling, quality and reporting.",
    icon: "database",
    tone: "teal",
    groups: [
      group("Processing & orchestration", ["data-engineer"], [
        "PySpark",
        { name: "Apache Spark", aka: ["Spark"] },
        { name: "Apache Airflow", aka: ["Airflow"] },
        { name: "dbt", aka: ["DBT"] },
        "Databricks",
        { name: "ETL / ELT", aka: ["ETL", "ELT"] },
        { name: "Kafka", aka: ["Kafka MSK"] },
        "Batch and incremental processing",
        "Change data capture",
        "Informatica",
      ]),
      group("Storage, lakehouse & modelling", ["data-engineer", "data-analyst"], [
        { name: "Apache Iceberg", aka: ["Iceberg"] },
        { name: "Data lakes", aka: ["Data Lakes", "data lake"] },
        "Lakehouse",
        "Delta Lake",
        "Parquet",
        { name: "Star schema", aka: ["Star Schema"] },
        { name: "Dimensional modelling", aka: ["Dimensional Modeling", "Dimensional modeling"] },
        { name: "Data Vault" },
        "Snowflake",
        { name: "Metadata management", aka: ["Metadata Management"] },
      ]),
      group("Data quality & governance", ["data-engineer"], [
        { name: "Data quality", aka: ["Data Quality"] },
        { name: "Data validation", aka: ["Data Validation"] },
        "Reconciliation",
        "Data lineage",
        "Retention & archival",
        "Great Expectations",
      ]),
      group("Analysis & BI", ["data-analyst"], [
        "SQL",
        { name: "Pandas" },
        "NumPy",
        "Excel",
        { name: "Tableau" },
        { name: "Power BI" },
        "QuickSight",
        { name: "Looker Studio" },
        { name: "KPI dashboards", aka: ["dashboards"] },
        "Statistical analysis",
        "A/B testing",
        "Data storytelling",
      ]),
    ],
  },
  {
    key: "backend",
    title: "Backend & software engineering",
    lead: "Services, APIs and integrations designed for correctness, security and change.",
    icon: "code",
    tone: "violet",
    groups: [
      group("Languages", ["backend", "aws-developer", "data-engineer"], [
        "Python",
        "SQL",
        "PySpark",
        "Scala",
        "JavaScript",
        "TypeScript",
        { name: "Bash", aka: ["Shell Scripting"] },
        "Java",
        "Go",
      ]),
      group("Frameworks & APIs", ["backend", "aws-developer"], [
        "FastAPI",
        "Flask",
        "Django",
        "Node.js",
        { name: "REST APIs", aka: ["REST API"] },
        { name: "SOAP APIs", aka: ["SOAP API", "SOAP integration"] },
        "GraphQL",
        "gRPC",
        { name: "OpenAPI", aka: ["Swagger / OpenAPI"] },
        "Postman",
      ]),
      group("Architecture patterns", ["backend", "aws-architect"], [
        "Microservices",
        { name: "Event-driven services", aka: ["Event-Driven Services", "Event-driven systems"] },
        { name: "Serverless applications", aka: ["Serverless Applications", "Serverless"] },
        "Modular monoliths",
        "Domain-driven design",
        "CQRS",
        "Idempotency & retries",
      ]),
      group("Identity & security", ["backend"], [
        { name: "Authentication", aka: ["Authentication and authorization"] },
        "OAuth 2.0",
        "OpenID Connect",
        "JWT",
        "RBAC",
        "Encryption",
      ]),
      group("Databases", ["backend", "data-engineer"], [
        "PostgreSQL",
        "MySQL",
        "SQL Server",
        "Oracle",
        "MongoDB",
        "Redis",
        "PostGIS",
      ]),
      group("Front end & product", ["backend"], [
        "React",
        "Next.js",
        "Astro",
        { name: "Responsive interfaces" },
      ]),
    ],
  },
  {
    key: "devops",
    title: "DevOps & platform engineering",
    lead: "Repeatable infrastructure, safe releases and systems you can observe and recover.",
    icon: "terminal",
    tone: "green",
    groups: [
      group("Infrastructure as code", ["devops", "aws-architect"], [
        "Terraform",
        "CloudFormation",
        "AWS CDK",
        "Pulumi",
        "Ansible",
      ]),
      group("Containers & orchestration", ["devops", "backend"], [
        "Docker",
        "Kubernetes",
        "Helm",
        "Docker Compose",
      ]),
      group("CI/CD & source control", ["devops"], [
        "Jenkins",
        "GitHub Actions",
        "GitLab CI",
        { name: "Git", aka: ["Git / GitHub / GitLab / Bitbucket"] },
        "GitHub",
        "GitLab",
        "Bitbucket",
        { name: "CI/CD" },
        { name: "Release automation", aka: ["Release Automation"] },
      ]),
      group("Observability & reliability", ["devops", "aws-architect"], [
        "CloudWatch",
        "Prometheus",
        "Grafana",
        "OpenTelemetry",
        { name: "Logging", aka: ["Monitoring and logging"] },
        "SLOs & alerting",
        { name: "Disaster recovery", aka: ["Disaster Recovery"] },
        { name: "High availability", aka: ["High Availability"] },
      ]),
      group("Systems", ["devops"], [
        "Linux",
        "Nginx",
        "Cloudflare",
        "Firebase Hosting",
      ]),
    ],
  },
  {
    key: "ai",
    title: "AI & machine learning",
    lead: "Applied AI on top of governed data: retrieval, assistants, analytics and anomaly detection.",
    icon: "spark",
    tone: "pink",
    groups: [
      group("LLM applications", ["ai"], [
        { name: "Retrieval-augmented generation", aka: ["RAG"] },
        { name: "Semantic search" },
        { name: "Embeddings", aka: ["Document chunking and embeddings"] },
        "Prompt engineering",
        "Agentic workflows",
        "LangChain",
        "FAISS",
      ]),
      group("Machine learning", ["ai", "data-analyst"], [
        { name: "Scikit-learn" },
        { name: "Anomaly detection" },
        { name: "Machine-learning integration" },
        "Statistical analysis",
        { name: "Matplotlib" },
        { name: "Seaborn" },
      ]),
    ],
  },
  {
    key: "architecture",
    title: "Architecture, quality & leadership",
    lead: "The practices that turn designs into delivered, maintainable systems.",
    icon: "layers",
    tone: "indigo",
    groups: [
      group("Architecture", ["aws-architect"], [
        { name: "Solution architecture", aka: ["Solution Architecture"] },
        { name: "System design", aka: ["System Design"] },
        { name: "Distributed systems", aka: ["Distributed Systems"] },
        { name: "Cloud migration", aka: ["Cloud Migration"] },
        { name: "Scalability", aka: ["Scalability and availability"] },
        { name: "Cost optimisation", aka: ["Cost Optimization"] },
        { name: "Performance optimisation", aka: ["Performance Optimization"] },
        { name: "Security & governance", aka: ["Security and governance", "Governance"] },
        { name: "Architecture decision records" },
        "Well-Architected reviews",
        "Multi-account architecture",
      ]),
      group("Testing & quality", ["backend", "data-engineer"], [
        { name: "Unit testing", aka: ["Unit"] },
        { name: "Integration testing", aka: ["Integration"] },
        { name: "Regression testing", aka: ["Regression"] },
        { name: "ETL testing", aka: ["ETL Testing"] },
        { name: "End-to-end testing", aka: ["End-to-end browser tests"] },
        "Playwright",
        "pytest",
        { name: "UAT" },
      ]),
      group("Leadership & delivery", ["aws-architect", "backend", "devops"], [
        { name: "Technical leadership", aka: ["Technical Leadership"] },
        { name: "Team mentoring", aka: ["Team Mentoring", "Team mentoring"] },
        { name: "Stakeholder management", aka: ["Stakeholder Management"] },
        { name: "Client management", aka: ["Client Management"] },
        { name: "Architecture reviews", aka: ["Architecture Reviews"] },
        { name: "Code reviews", aka: ["Code Reviews"] },
        { name: "Technical documentation", aka: ["Technical Documentation"] },
        { name: "Agile / Scrum", aka: ["Agile"] },
        "Jira",
        "Confluence",
      ]),
    ],
  },
];

export const allSkills = skillAreas.flatMap((a) =>
  a.groups.flatMap((g) => g.skills),
);
export const skillStats = {
  total: allSkills.length,
  core: allSkills.filter((s) => s.level === "core").length,
  areas: skillAreas.length,
  groups: skillAreas.reduce((n, a) => n + a.groups.length, 0),
};
