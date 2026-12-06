/** Consulting offers for growing businesses. Evidence links stay on real dossiers. */
export interface ConsultingOffer {
  key: string;
  title: string;
  icon: string;
  problem: string;
  description: string;
  offers: string[];
  deliverables: string[];
  evidence: { title: string; href: string }[];
  ctaTopic: string;
  dossier: string;
}

export const consultingServices: ConsultingOffer[] = [
  {
    key: "aws-architecture",
    title: "AWS Solutions Architecture",
    icon: "cloud",
    problem:
      "A platform decision made without clear boundaries, security and operating requirements becomes expensive to reverse.",
    description:
      "I translate business and delivery requirements into an AWS architecture the team can implement, secure and operate. The work connects service placement, data flow, identity, resilience and cost before implementation commits.",
    offers: [
      "Current-state and architecture assessment",
      "AWS landing-zone, network, identity and access design",
      "Serverless, container and managed-service selection",
      "Reliability, recovery and cost-aware architecture review",
    ],
    deliverables: [
      "Target architecture and data-flow diagrams",
      "Decision records with alternatives and trade-offs",
      "Prioritized implementation roadmap",
    ],
    evidence: [
      {
        title: "Enterprise cloud archival platform",
        href: "/portfolio/inhouse-cloud-archival-solution/",
      },
      {
        title: "Multi-account landing-zone design",
        href: "/architecture/multi-account-landing-zone/",
      },
    ],
    ctaTopic: "aws-architecture",
    dossier: "cloud-architecture-design",
  },
  {
    key: "cloud-migration",
    title: "Cloud Migration",
    icon: "cloud",
    problem:
      "Migrations fail when dependencies, data reconciliation, cutover and recovery are discovered during the move rather than planned before it.",
    description:
      "I plan and support workload transitions with an executable sequence: dependency mapping, target design, data movement, validation, cutover and rollback. The plan is sized to the actual system rather than a generic migration template.",
    offers: [
      "Cloud readiness and dependency assessment",
      "Migration strategy and target architecture",
      "Data migration, reconciliation and validation design",
      "Cutover, rollback and operational handover planning",
    ],
    deliverables: [
      "Migration phases with explicit entry and exit criteria",
      "Reconciliation and validation evidence plan",
      "Risk register and rollback decision points",
    ],
    evidence: [
      {
        title: "Healthcare application modernization",
        href: "/portfolio/healthcare-application-modernization-on-aws/",
      },
      {
        title: "Mainframe historical data migration",
        href: "/portfolio/history-data-migration/",
      },
    ],
    ctaTopic: "cloud-migration",
    dossier: "multi-cloud-platform-advisory",
  },
  {
    key: "backend-engineering",
    title: "Backend Engineering",
    icon: "code",
    problem:
      "A frontend, partner or internal service needs a dependable API contract, not an integration that only works on the happy path.",
    description:
      "I build backend services and integrations with explicit contracts, validation, authorization and observable failure handling. Python and FastAPI are the primary implementation stack, connected to the data and infrastructure around them.",
    offers: [
      "REST API design and implementation",
      "Service-to-service and enterprise integration",
      "Authentication, authorization and access boundaries",
      "Background processing, retries and operational handling",
    ],
    deliverables: [
      "Versioned API contracts and implementation",
      "Validation, error and authorization behavior",
      "Automated tests and operating guidance",
    ],
    evidence: [
      {
        title: "Enterprise API integration",
        href: "/portfolio/api-system-integration/",
      },
      {
        title: "Integration boundary architecture",
        href: "/architecture/enterprise-api-integration/",
      },
    ],
    ctaTopic: "backend",
    dossier: "backend-api-engineering",
  },
  {
    key: "data-engineering",
    title: "Data Engineering",
    icon: "database",
    problem:
      "Data arrives from multiple applications and files, and nobody can explain which version is complete, current or safe to use.",
    description:
      "I design and implement the path from source data to useful datasets: ingestion, transformation, orchestration, quality checks and governed storage. The engineering includes the controls that let a team trust and operate the platform.",
    offers: [
      "Data platform and lakehouse architecture",
      "Batch and incremental ingestion pipelines",
      "Data quality, reconciliation and lineage controls",
      "Orchestration, retention and access governance",
    ],
    deliverables: [
      "Pipeline architecture and implementation",
      "Source-to-target and quality specifications",
      "Operating documentation and validation evidence",
    ],
    evidence: [
      {
        title: "Customer identity analytics platform",
        href: "/portfolio/ciam-data-ingestion/",
      },
      {
        title: "Governed archival architecture",
        href: "/architecture/enterprise-archival-platform/",
      },
    ],
    ctaTopic: "data-engineering",
    dossier: "data-engineering-warehousing",
  },
  {
    key: "devops-platform",
    title: "DevOps & Platform Engineering",
    icon: "terminal",
    problem:
      "Deployment knowledge lives in individual machines and people, so releases depend on manual steps and recovery is untested.",
    description:
      "I make infrastructure and delivery repeatable with infrastructure as code, environment separation, CI/CD and operational verification. The platform should be understandable to the engineers who build on it and the people who operate it.",
    offers: [
      "Terraform and CloudFormation infrastructure",
      "CI/CD pipelines and release controls",
      "Containerized delivery and environment isolation",
      "Monitoring, secrets, recovery and runbooks",
    ],
    deliverables: [
      "Versioned infrastructure and delivery configuration",
      "Deployment, verification and recovery runbooks",
      "Operational-readiness and handover checklist",
    ],
    evidence: [
      {
        title: "neoBIM cloud platform engineering",
        href: "/portfolio/neobim-cloud-platform/",
      },
      {
        title: "Controlled AWS foundation",
        href: "/architecture/multi-account-landing-zone/",
      },
    ],
    ctaTopic: "devops",
    dossier: "cloud-infrastructure-automation",
  },
  {
    key: "saas-development",
    title: "SaaS Development",
    icon: "layers",
    problem:
      "A product idea needs a technical scope and an architecture that can grow from a first usable release into a multi-tenant service.",
    description:
      "I take a bounded product requirement through backend, interfaces, deployment and validation. The work separates account and tenant boundaries, core workflows and delivery concerns so the first release does not create structural debt.",
    offers: [
      "MVP scope and product architecture",
      "Multi-tenant data and authorization model",
      "Backend services and application workflows",
      "Cloud deployment and release automation",
    ],
    deliverables: [
      "Scoped product and architecture plan",
      "Implemented application features and integrations",
      "Tests, delivery configuration and maintainable documentation",
    ],
    evidence: [
      {
        title: "Remote AI Platform",
        href: "/ventures/remote-ai-platform/",
      },
      {
        title: "Meet-Date-Party",
        href: "/ventures/meet-date-party/",
      },
    ],
    ctaTopic: "saas",
    dossier: "software-product-engineering",
  },
  {
    key: "cloud-maintenance",
    title: "Cloud Maintenance",
    icon: "chart",
    problem:
      "An existing cloud environment keeps growing while ownership, cost and reliability responsibilities remain unclear.",
    description:
      "I review an operating environment, prioritize fixes and define explicit support boundaries. The engagement can cover maintenance, cost and performance reviews, controlled upgrades and reliability improvements with agreed response expectations.",
    offers: [
      "Environment, monitoring and recovery review",
      "Backlog of prioritized fixes and improvements",
      "Cloud cost and performance optimization",
      "Agreed ongoing support and operational follow-up",
    ],
    deliverables: [
      "Prioritized maintenance and optimization backlog",
      "Measurement and verification plan",
      "Support boundaries, ownership and escalation map",
    ],
    evidence: [
      {
        title: "Enterprise archival platform",
        href: "/portfolio/inhouse-cloud-archival-solution/",
      },
      {
        title: "Platform engineering context",
        href: "/portfolio/neobim-cloud-platform/",
      },
    ],
    ctaTopic: "maintenance",
    dossier: "cloud-cost-optimization",
  },
];

export const consultingEngagements = [
  {
    title: "Architecture consultation",
    text: "A focused working session or review to resolve a decision, compare options or prepare a technical direction.",
  },
  {
    title: "Fixed-scope engineering project",
    text: "A defined feature, integration, pipeline or infrastructure change with agreed inputs, acceptance criteria and handover.",
  },
  {
    title: "Hourly consulting",
    text: "Agreed technical time for a specific investigation, review or implementation question, recorded against a clear objective.",
  },
  {
    title: "Monthly retainer",
    text: "Recurring engineering capacity for maintenance, improvements and operational follow-up within an agreed scope.",
  },
  {
    title: "Long-term technical partnership",
    text: "A continuing architecture and delivery contribution around reviews, decisions and implementation alignment.",
  },
  {
    title: "Architecture mentoring",
    text: "Structured technical guidance for engineers and teams who need to build architecture judgment and delivery discipline.",
  },
];

export const consultingClients = [
  "Startups and product teams",
  "Small and medium-sized businesses",
  "SaaS and platform companies",
  "Teams modernizing legacy applications",
  "Companies migrating workloads to AWS",
  "Businesses needing ongoing cloud maintenance",
];

export const consultingProcess = [
  {
    title: "Clarify the problem",
    text: "Understand the objective, current system, constraints and what a useful outcome must enable.",
  },
  {
    title: "Agree the scope",
    text: "Define deliverables, assumptions, access, review points and acceptance criteria before implementation.",
  },
  {
    title: "Design and decide",
    text: "Compare implementable options, record trade-offs and connect the architecture to delivery.",
  },
  {
    title: "Implement and validate",
    text: "Build the agreed work, verify behavior and failure paths, and keep the result reviewable.",
  },
  {
    title: "Hand over",
    text: "Provide the documentation, tests, ownership and operating guidance the team needs to continue.",
  },
];
