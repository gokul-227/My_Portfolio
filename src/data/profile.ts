import projectData from "./projects.json";
import experienceData from "./experience.json";
import type { Project, Experience } from "../types/content";
export const projects = projectData as Project[];
export const experience = experienceData as Experience[];
export const services = [
  {
    slug: "cloud-architecture-design",
    title: "AWS Solution Architecture & Cloud Modernization",
    icon: "cloud",
    paragraphs: [
      "Translate business and delivery requirements into a practical AWS architecture. I help teams evaluate service boundaries, data flows, security, integration and operational requirements before committing to implementation.",
      "Engagements can cover a new platform, a legacy-system migration or an architecture review of an existing estate. The emphasis is on decisions that balance reliability, cost, maintainability and the team’s ability to operate the solution.",
    ],
    items: [
      "Requirements discovery and current-state assessment",
      "Architecture options, tradeoffs and decision records",
      "Serverless, containerized and event-driven application design",
      "Data architecture, API integration and identity boundaries",
      "Availability, recovery, observability and cost considerations",
    ],
    deliverables: [
      "Architecture diagrams and technical decision records",
      "Prioritized implementation or migration plan",
      "Security and operational-readiness recommendations",
    ],
  },
  {
    slug: "cloud-cost-optimization",
    title: "Cloud Cost & Performance Optimization",
    icon: "chart",
    paragraphs: [
      "Review cloud usage and workload behavior to identify avoidable cost, inefficient processing and operational bottlenecks. Recommendations connect engineering decisions with service-level needs and delivery constraints.",
      "The work begins with a baseline and a clear measurement plan. Changes are prioritized by impact, effort and risk, then verified against the workload baseline.",
    ],
    items: [
      "Compute, storage and database usage review",
      "Data-pipeline partitioning, query and job optimization",
      "Retention, archival and lifecycle-policy design",
      "Monitoring, budgets and ongoing cost visibility",
      "Capacity, resilience and performance tradeoff analysis",
    ],
    deliverables: [
      "Prioritized optimization backlog",
      "Workload-specific measurement and validation plan",
      "Documented implementation recommendations",
    ],
  },
  {
    slug: "cloud-data-security-and-governance",
    title: "Data Security, Access & Governance",
    icon: "shield",
    paragraphs: [
      "Build clear controls around who can access data, how it moves and how it is retained. I help teams integrate governance into platform architecture and delivery workflows instead of treating it as a separate documentation exercise.",
      "The scope includes identity, encryption, data ownership, retention and auditability, with technical controls designed around the organization’s requirements.",
    ],
    items: [
      "Identity, role-based access and least-privilege design",
      "Encryption, secrets and service-to-service boundaries",
      "Data validation, lineage and audit requirements",
      "Archival, retention and controlled lifecycle workflows",
      "Multi-account and environment-separation considerations",
    ],
    deliverables: [
      "Access and data-flow model",
      "Technical governance-control recommendations",
      "Operational and auditability documentation",
    ],
  },
  {
    slug: "cloud-infrastructure-automation",
    title: "Platform Engineering, DevOps & Infrastructure Automation",
    icon: "terminal",
    paragraphs: [
      "Create repeatable ways to provision, deploy and operate application infrastructure. I work across infrastructure as code, CI/CD, containerized services and deployment controls to reduce configuration drift and improve delivery confidence.",
      "The goal is a platform that developers can use and operations teams can understand. Automation is paired with clear ownership, environment boundaries, failure visibility and a practical recovery path.",
    ],
    items: [
      "Terraform and CloudFormation infrastructure definitions",
      "Git-based CI/CD and environment-specific deployment workflows",
      "Containerization and service-runtime configuration",
      "Workload identity, secrets and release-permission boundaries",
      "Monitoring, rollout checks, migration gates and rollback planning",
    ],
    deliverables: [
      "Versioned infrastructure and delivery configuration",
      "Deployment and recovery runbooks",
      "Operational-readiness and handover checklist",
    ],
  },
  {
    slug: "data-engineering-warehousing",
    title: "Data Engineering, Lakehouses & Analytics Platforms",
    icon: "database",
    paragraphs: [
      "Design and implement data systems that connect source applications with reliable analytical and operational datasets. My work spans ingestion, transformation, orchestration, modeling, validation and lifecycle management.",
      "AWS, Python, PySpark and SQL are central to my delivery experience. Platform choices follow workload requirements, with attention to schema evolution, incremental processing, observability and the people who consume the data.",
    ],
    items: [
      "Batch and incremental ETL/ELT pipelines",
      "Data lakes, governed lakehouses and warehouse integration",
      "PySpark, SQL and reusable transformation components",
      "Airflow and workflow orchestration",
      "Data modeling, reconciliation, validation and pipeline monitoring",
    ],
    deliverables: [
      "Data architecture and pipeline implementation",
      "Source-to-target and data-quality specifications",
      "Operating documentation and validation evidence",
    ],
  },
  {
    slug: "real-time-data-processing",
    title: "Event-Driven Integration & Data Processing",
    icon: "layers",
    paragraphs: [
      "Connect applications and data workflows through events, APIs and orchestrated processing. I help teams choose appropriate patterns for timely data movement while keeping reliability and recovery behavior explicit.",
      "The design distinguishes near-real-time business needs from unnecessary infrastructure complexity. Retry behavior, idempotency, validation and monitoring are treated as first-class concerns.",
    ],
    items: [
      "Event-driven ingestion and service integration",
      "API-triggered processing and workflow orchestration",
      "Messaging and streaming architecture considerations",
      "Retry, failure handling and operational visibility",
      "Batch-versus-streaming design decisions",
    ],
    deliverables: [
      "Integration and event-flow design",
      "Processing and validation implementation",
      "Failure-handling and monitoring documentation",
    ],
  },
  {
    slug: "software-product-engineering",
    title: "Software Product & Full-Stack Engineering",
    icon: "code",
    paragraphs: [
      "Turn a product idea or workflow into a coherent application architecture and delivery plan. I connect frontend experiences, backend services, persistent data, authentication and deployment into a maintainable product.",
      "Independent products such as Remote AI Platform and FollowersOnly demonstrate my interest in complete application delivery. An engagement can start with an existing codebase, a focused feature or a new product foundation.",
    ],
    items: [
      "Product requirements and technical architecture",
      "Web interfaces and connected backend workflows",
      "Authentication, authorization and account boundaries",
      "Database design and versioned changes",
      "Automated testing, deployment and production-readiness review",
    ],
    deliverables: [
      "Scoped product and architecture plan",
      "Implemented application features and integrations",
      "Tests, delivery configuration and maintainable documentation",
    ],
  },
  {
    slug: "backend-api-engineering",
    title: "Backend Systems, APIs & Enterprise Integration",
    icon: "layers",
    paragraphs: [
      "Build backend capabilities that expose clear contracts and integrate reliably with surrounding systems. My experience combines Python services, serverless APIs, data access and enterprise-system integration.",
      "I focus on understandable service boundaries, validation, authorization and predictable error behavior. APIs should be useful to their consumers and observable to the teams responsible for operating them.",
    ],
    items: [
      "REST APIs and backend application services",
      "FastAPI, Flask and AWS Lambda-based workloads",
      "Enterprise API and SOAP integration",
      "Authentication, authorization and input validation",
      "Database access, integration testing and service observability",
    ],
    deliverables: [
      "API contracts and service implementation",
      "Integration and error-handling documentation",
      "Automated verification and operating guidance",
    ],
  },
  {
    slug: "applied-ai-data-applications",
    title: "Applied AI & Data-Driven Applications",
    icon: "spark",
    paragraphs: [
      "Integrate AI and analytical capabilities into useful application workflows. My project work includes retrieval-augmented knowledge assistants, conversational analytics and anomaly-detection applications.",
      "The emphasis is on a defined use case, appropriate data access, observable behavior and evaluation. Retrieval relevance, source attribution, access boundaries and human review guide the evaluation of each application.",
    ],
    items: [
      "Document retrieval, semantic search and RAG workflows",
      "Natural-language interfaces to analytical data",
      "Statistical and machine-learning-based anomaly detection",
      "AI-provider integration and application-level controls",
      "Evaluation, source attribution and human-review considerations",
    ],
    deliverables: [
      "Use-case and integration design",
      "Scoped application implementation or prototype",
      "Evaluation approach and documented operational limits",
    ],
  },
  {
    slug: "multi-cloud-platform-advisory",
    title: "Multi-Cloud Platform & Migration Advisory",
    icon: "cloud",
    paragraphs: [
      "Evaluate platform options across AWS, Google Cloud and Azure using workload needs and team constraints. AWS is the deepest foundation in my career; Google Cloud and additional platform experience broaden the architecture choices I can assess.",
      "Advisory work makes differences in identity, managed services, deployment models, data movement and operating practices explicit. A multi-cloud design is considered where it adds value, rather than introduced as a goal in itself.",
    ],
    items: [
      "Current-state and target-platform assessment",
      "AWS, Google Cloud and Azure service-option mapping",
      "Containerized versus serverless runtime decisions",
      "Data migration, integration and dependency planning",
      "Environment isolation, governance and delivery considerations",
    ],
    deliverables: [
      "Options and tradeoff assessment",
      "Migration sequencing and dependency plan",
      "Architecture and delivery recommendations",
    ],
  },
  {
    slug: "architecture-delivery-review",
    title: "Architecture Review & Technical Delivery Support",
    icon: "briefcase",
    paragraphs: [
      "Provide an independent technical view on an existing application, data platform or delivery plan. I help clarify risks, ownership and priorities so the next engineering steps are concrete and reviewable.",
      "The engagement can include architecture and code walkthroughs, technical documentation, implementation planning and collaboration with engineering and business stakeholders.",
    ],
    items: [
      "Architecture and service-boundary reviews",
      "Data-flow, integration and operational-risk assessment",
      "Technical planning and prioritized engineering backlogs",
      "Code-review and testing-strategy input",
      "Documentation, knowledge transfer and team collaboration",
    ],
    deliverables: [
      "Evidence-based technical review",
      "Prioritized recommendations and acceptance criteria",
      "Delivery plan and handover documentation",
    ],
  },
];
export const profile = {
  name: "Gokul Raja",
  initials: "GR",
  positioning: "Senior Cloud & Software Architect",
  headline:
    "Senior Cloud & Software Engineer | AWS Solution Architect | Data Platform & Backend Engineering",
  location: "Berlin, Germany",
  email: "contact@gokul-raja.com",
  phone: "+49 152 58450297",
  linkedin: "https://www.linkedin.com/in/gokul-07/",
  github: "https://github.com/gokul-227",
  upwork:
    "https://www.upwork.com/freelancers/~01581c84c6480f2fbd?mp_source=share",
  fiverr: "https://www.fiverr.com/s/gD7G4a9",
  booking:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0pIiHOGC-vTIy67QTeH71-SnaigieUkq32RI7SM2dOy5DcLRhO_m0Mq0ezhh77dtovt8HN7K2X",
  resume: "/resume/Gokul-Raja-Resume.pdf",
  summary:
    "Berlin-based Senior Cloud & Software Engineer and AWS Solution Architect with experience since 2018. I take engineering from business constraints and system design through implementation, cloud infrastructure, validation and production operations across data platforms, backend integration and software products.",
  about: [
    "I connect architectural intent to systems teams can build, secure and operate. That means making service boundaries, data ownership, access models and failure behavior explicit, then carrying those decisions through implementation, validation, release and operational handover. My experience since 2018 spans banking, insurance, healthcare, retail and engineering software.",
    "I work across the delivery lifecycle, from understanding the business workflow to designing service boundaries, building pipelines and APIs, validating data and automating infrastructure. I connect Python, PySpark and SQL implementation with access controls, orchestration and operating documentation so a solution remains understandable after the first release.",
    "AWS is the primary foundation of my cloud experience, including serverless systems, governed data lakes, archival platforms and ETL/ELT workflows. My broader platform work includes Google Cloud and additional Azure technologies, with choices guided by workload requirements rather than a one-size-fits-all stack.",
    "Since 1 July 2026, I’ve worked at neoBIM as a Senior Data Platform Engineer & Senior Cloud Solution Architect. The role connects cloud and data-platform concerns with the application, modeling and integration needs of neoBIM and PLIERA.",
    "I independently develop Remote AI Platform and Meet-Date-Party, connecting product requirements with frontend workflows, backend services, account boundaries and delivery automation. Their technical dossiers distinguish repository implementation, observed public behavior and work that still needs production acceptance.",
    "My contribution is continuity between architectural intent and a reviewable result. I work with engineers, QA and business stakeholders to make requirements testable, explain trade-offs, validate the implementation and leave clear operating guidance. For a hiring team or consulting client, that means technical decisions connected to delivery rather than a handoff between disconnected disciplines.",
  ],
  languages: ["English · Fluent", "German · B1, actively learning"],
  education: {
    degree: "Bachelor of Technology",
    field: "Information Technology",
    institution: "Adhiyamaan College of Engineering",
    university: "Anna University, Chennai, India",
    location: "Hosur, Tamil Nadu, India",
    dates: "July 2015 – April 2019",
  },
};
export const skills = [
  {
    name: "AWS solution architecture & cloud services",
    icon: "cloud",
    description:
      "Primary cloud delivery experience across data platforms, backend services, integration and operational controls.",
    items: [
      "Amazon S3 / S3 Glacier",
      "AWS Glue / Glue DataBrew",
      "Lambda",
      "Athena",
      "Redshift",
      "RDS / Aurora",
      "DynamoDB / DocumentDB",
      "API Gateway",
      "Step Functions",
      "EventBridge",
      "EMR",
      "Kinesis / Kafka MSK",
      "ECS / Fargate",
      "ECR",
      "EBS / EFS",
      "CloudFront",
      "Route 53",
      "SNS / SQS / SES",
    ],
  },
  {
    name: "AWS security, migration & developer platform",
    icon: "shield",
    description:
      "Supporting services used to govern, integrate, deploy and operate AWS workloads.",
    items: [
      "IAM / IAM Identity Center",
      "Lake Formation",
      "KMS",
      "Cognito",
      "Secrets Manager",
      "Systems Manager / Parameter Store",
      "CloudWatch / CloudTrail",
      "WAF / Shield",
      "Certificate Manager",
      "DMS",
      "DataSync",
      "Direct Connect",
      "Storage Gateway",
      "Transfer Family",
      "CodeArtifact / CodeBuild / CodeCommit / CodeDeploy / CodePipeline",
      "Amazon Q",
      "SageMaker",
      "Billing & Cost Management",
      "AWS Health Dashboard",
      "AWS Marketplace",
      "Cloud9",
    ],
  },
  {
    name: "Google Cloud & platform engineering",
    icon: "cloud",
    description:
      "Platform architecture and project context around containerized services, managed data and cloud delivery.",
    items: [
      "Cloud Run",
      "Cloud SQL / PostgreSQL",
      "Cloud Storage",
      "BigQuery",
      "Pub/Sub",
      "Cloud Functions",
      "Cloud Build",
      "Cloud Logging / Monitoring",
      "IAM",
      "Workload Identity Federation",
      "Terraform",
      "Service accounts and environment isolation",
    ],
  },
  {
    name: "Azure technologies",
    icon: "cloud",
    description:
      "Additional platform knowledge and experience supporting cloud-service evaluation and integration discussions.",
    items: [
      "Azure Data Factory",
      "Azure Synapse Analytics",
      "Azure Functions",
      "Azure Blob Storage",
      "Azure SQL",
      "Azure API Management",
      "Azure Service Bus",
      "Azure Key Vault",
      "Azure Monitor",
    ],
  },
  {
    name: "Programming & scripting",
    icon: "code",
    description:
      "Languages and libraries used across data processing, application services and delivery automation.",
    items: [
      "Python",
      "SQL",
      "PySpark",
      "Scala",
      "JavaScript",
      "TypeScript",
      "Bash / shell scripting",
      "Linux",
      "Pandas",
      "NumPy",
    ],
  },
  {
    name: "Data engineering & orchestration",
    icon: "database",
    description:
      "Design and implementation of repeatable, observable data-processing workflows.",
    items: [
      "ETL / ELT",
      "Apache Spark",
      "Batch and incremental processing",
      "Data integration",
      "Data transformation",
      "Airflow / MWAA",
      "dbt",
      "Databricks",
      "Workflow dependencies and scheduling",
      "Retry and failure handling",
      "Data quality / validation / reconciliation",
      "Informatica ILM / IDMC / IICS",
      "Syncsort DMExpress",
    ],
  },
  {
    name: "Data architecture, modeling & storage",
    icon: "database",
    description:
      "Data structures and storage patterns that support reliable processing, retention and consumption.",
    items: [
      "Data lakes / lakehouses",
      "Data warehousing",
      "Apache Iceberg",
      "Parquet",
      "Dimensional modeling",
      "Star schema",
      "Data Vault",
      "Schema design and evolution",
      "Metadata management",
      "Retention and archival lifecycle",
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Oracle",
      "MongoDB",
      "Snowflake",
    ],
  },
  {
    name: "Backend development & integration",
    icon: "layers",
    description:
      "Application services and contracts connecting user experiences, databases and enterprise systems.",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "SOAP integration",
      "Microservices",
      "Serverless applications",
      "Authentication and authorization",
      "API contracts",
      "Input validation and error handling",
      "Database integration",
      "Enterprise-system integration",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
  {
    name: "Software products & frontend integration",
    icon: "code",
    description:
      "Project-based full-stack implementation through independent products and connected application workflows.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Responsive interfaces",
      "Accessible navigation and forms",
      "Frontend/API integration",
      "Account and role-based experiences",
      "Content and project workflows",
      "Astro static generation",
      "Application state and routing",
      "Product requirements and technical planning",
    ],
  },
  {
    name: "Applied AI, analytics & visualization",
    icon: "spark",
    description:
      "Applied project work in retrieval, semantic search, analytical techniques and data visualization.",
    items: [
      "Retrieval-augmented generation",
      "Semantic search",
      "Document chunking and embeddings",
      "FAISS",
      "Natural-language analytical interfaces",
      "Anomaly detection",
      "Scikit-learn",
      "Statistical analysis",
      "Machine-learning integration",
      "Matplotlib",
      "Seaborn",
      "QuickSight",
      "Tableau",
      "Power BI",
      "JReport",
      "KPI dashboards",
    ],
  },
  {
    name: "DevOps, infrastructure & reliability",
    icon: "terminal",
    description:
      "Repeatable infrastructure and delivery controls paired with operational visibility.",
    items: [
      "Terraform",
      "CloudFormation",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "Jenkins",
      "Git / GitHub / GitLab / Bitbucket",
      "Workload identity",
      "Secrets management",
      "Environment configuration",
      "Monitoring and logging",
      "Release verification",
      "Rollback planning",
      "Backup and recovery considerations",
    ],
  },
  {
    name: "Testing & quality engineering",
    icon: "check",
    description:
      "Verification practices spanning application behavior, integration contracts and data correctness.",
    items: [
      "Unit testing",
      "Integration testing",
      "System and regression testing",
      "API testing",
      "End-to-end browser testing",
      "ETL testing",
      "Data validation and reconciliation",
      "Test-case design",
      "UAT support",
      "Debugging and issue analysis",
      "Performance testing considerations",
      "Accessibility and responsive verification",
    ],
  },
  {
    name: "Solution architecture & engineering practices",
    icon: "layers",
    description:
      "Structured decisions across application boundaries, data flows and operational requirements.",
    items: [
      "System design",
      "Distributed systems",
      "Cloud-native architecture",
      "Serverless and event-driven patterns",
      "Scalability and availability",
      "Fault tolerance",
      "Cloud migration and modernization",
      "Security and governance",
      "Multi-account architecture",
      "Disaster recovery",
      "Cost and performance tradeoffs",
      "Architecture decision records",
    ],
  },
  {
    name: "Technical leadership, delivery & collaboration",
    icon: "briefcase",
    description:
      "Practical ownership and communication across engineering work, stakeholders and handover.",
    items: [
      "Architecture reviews",
      "Code reviews",
      "Technical planning",
      "Agile / Scrum",
      "Stakeholder collaboration",
      "Requirements analysis",
      "Team mentoring",
      "Technical documentation",
      "Client walkthroughs",
      "Knowledge transfer",
      "Jira",
      "Confluence",
      "Postman",
      "WinSCP",
    ],
  },
];
export const clientContext = [
  "Blue Cross Blue Shield (BCBS)",
  "Chubb",
  "Nike",
  "Lilly",
  "Cox",
  "NatWest",
  "Worley",
  "neoBIM",
];
export const capabilityAreas = [
  {
    title: "Cloud and Solution Architecture",
    icon: "cloud",
    description:
      "Choose service boundaries, runtimes and data flows around security, reliability, cost and the team’s operating requirements.",
  },
  {
    title: "Data Engineering and Data Platforms",
    icon: "database",
    description:
      "Build the path from source ingestion to validated datasets: PySpark processing, lakehouse tables, orchestration and controlled archival.",
  },
  {
    title: "Backend and Application Engineering",
    icon: "layers",
    description:
      "Connect products and enterprise systems through Python services, clear API contracts, validation and observable failure handling.",
  },
  {
    title: "Independent SaaS and Product Engineering",
    icon: "code",
    description:
      "Connected web applications, knowledge retrieval, analytical interfaces and use-case-driven AI integration.",
  },
  {
    title: "DevOps and Platform Engineering",
    icon: "terminal",
    description:
      "Make infrastructure and releases repeatable with Terraform, CloudFormation, CI/CD, monitoring and documented recovery paths.",
  },
  {
    title: "Software Architecture and System Design",
    icon: "briefcase",
    description:
      "Translate stakeholder requirements into implementation plans, reviewable changes, validation evidence and a usable operational handover.",
  },
];
export const careerHighlights = [
  {
    title: "Enterprise data modernization",
    text: "Enterprise work connects legacy data movement with validation, access controls and recoverable cloud processing. The healthcare modernization case explains its documented delivery scope.",
    href: "/projects/healthcare-application-modernization-on-aws/",
  },
  {
    title: "Enterprise AWS architecture & data delivery",
    text: "Designed and built governed data workflows for banking and healthcare. NatWest archival pipelines process 2–3 TB daily, with reported engagement outcomes of ~35% lower annual license cost, ~40% faster queries and ~60% fewer manual operations.",
    href: "/experience/#natwest",
  },
  {
    title: "Architecture across a software platform",
    text: "At neoBIM, I connect cloud architecture, data-platform engineering and application delivery across modeling services, APIs, identity, persistence and controlled releases.",
    href: "/projects/neobim-cloud-platform/",
  },
  {
    title: "Independent product engineering",
    text: "I carry product concepts into working applications: user journeys, account boundaries, backend workflows, data models and deployment. The product dossiers distinguish implemented behavior from planned work.",
    href: "/projects/",
  },
];
export const serviceEngagements = [
  {
    title: "Architecture & technical review",
    text: "Assess the current system, evaluate options and produce a prioritized plan with explicit tradeoffs.",
  },
  {
    title: "Focused implementation",
    text: "Deliver a defined integration, application feature, pipeline or infrastructure improvement with agreed acceptance criteria.",
  },
  {
    title: "Product & platform development",
    text: "Work across requirements, architecture, implementation, testing and deployment as a coherent delivery effort.",
  },
  {
    title: "Ongoing engineering collaboration",
    text: "Support iterative development, optimization, documentation and knowledge transfer within a team’s workflow.",
  },
];
export const academicProjects = [
  {
    title: "Weather prediction",
    context: "Academic data and prediction project",
    description:
      "Explored how historical weather information can support a prediction-oriented application. The project provided a practical setting for organizing data, defining an application workflow and discussing the limits of predictive output.",
  },
  {
    title: "Farmers’ Market Price Discovery App",
    context: "Academic software project",
    description:
      "A project around agricultural market-price information and farmer-facing decision support. The focus connected a real-world information need with application requirements, structured data and a usable presentation of market information.",
  },
  {
    title: "Election prediction",
    context: "Academic analytical exploration",
    description:
      "Explored a prediction problem using election-related information as an educational exercise in data preparation, analytical reasoning and result interpretation. The emphasis was data preparation, analytical reasoning and interpreting the limits of predictive output.",
  },
];
export const curriculumAreas = [
  {
    title: "Computer science foundations",
    items: [
      "Programming fundamentals and problem solving",
      "Data structures and algorithms",
      "Database-management concepts and SQL",
      "Operating systems and computer networks",
    ],
  },
  {
    title: "Software engineering & development",
    items: [
      "Requirements analysis and software design",
      "Application development and system integration",
      "Software development lifecycle",
      "Testing, debugging and technical documentation",
    ],
  },
  {
    title: "Data & information systems",
    items: [
      "Data organization and database design",
      "Data warehousing and analytical concepts",
      "Information-system workflows",
      "Academic experimentation with data-driven applications",
    ],
  },
  {
    title: "Project practice",
    items: [
      "Breaking a problem into implementable components",
      "Collaborative project work and review",
      "Presenting technical decisions and results",
      "Iterating on feedback and documenting limitations",
    ],
  },
];
export const featuredSlugs = [
  "neobim-cloud-platform",
  "pliera-platform",
  "remote-ai-platform",
  "followers-only",
];
export const featuredProjects = featuredSlugs.map((slug) =>
  projects.find((p) => p.slug === slug)!,
);
export const creative = {
  summary:
    "Video editing, visual design, branding and digital content support, combining a structured creative process with attention to platform, audience and delivery requirements.",
  services: [
    {
      title: "Video editing",
      description:
        "Editing for YouTube, reels, short-form content, advertisements and corporate videos.",
    },
    {
      title: "Graphic design",
      description:
        "Marketing creatives, thumbnails, infographics, illustrations and social media visuals.",
    },
    {
      title: "Brand identity",
      description:
        "Logo design, visual systems, color palettes, typography and brand guidelines.",
    },
    {
      title: "Social media content",
      description:
        "Content planning, platform-specific formats, scheduling and visual consistency.",
    },
    {
      title: "Creative direction",
      description:
        "Visual direction for campaigns, marketing materials and media projects.",
    },
    {
      title: "Visual storytelling",
      description:
        "Connecting narrative, editing and design to communicate an idea clearly.",
    },
  ],
  tools: [
    "Adobe Premiere Pro",
    "After Effects",
    "Final Cut Pro",
    "CapCut",
    "DaVinci Resolve",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Canva Pro",
  ],
  process: [
    "Understand the brand, goals and intended audience.",
    "Define a visual direction and content plan.",
    "Design, edit and refine with attention to detail.",
    "Deliver platform-ready assets and iterate on feedback.",
  ],
};
