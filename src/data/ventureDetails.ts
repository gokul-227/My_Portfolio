/**
 * Founder-level venture detail, sourced from each product's repository
 * (README, docs, PRD, roadmap, phase reports, preservation matrix) on
 * 6 December 2026. Nothing here claims users, revenue, customers or funding.
 */
export interface VentureDetail {
  tone: "indigo" | "pink" | "teal";
  icon: string;
  category: string;
  stage: string;
  audience: string[];
  problem: string;
  solution: string;
  featureGroups: { title: string; items: string[] }[];
  journeys: { title: string; steps: string[] }[];
  stackGroups: { title: string; items: string[] }[];
  dataSecurity: string[];
  ai: string[];
  roadmap: string[];
  businessModel?: string;
  founderRole: string[];
  ctas: { label: string; href: string; primary?: boolean }[];
}

export const ventureDetails: Record<string, VentureDetail> = {
  "remote-ai-platform": {
    tone: "indigo",
    icon: "globe",
    category: "Remote work & collaboration platform",
    stage: "Live in production",
    audience: [
      "Remote professionals looking for jobs or freelance work",
      "Companies and individuals hiring remote talent",
      "Distributed teams that want hiring and delivery in one place",
    ],
    problem:
      "Remote professionals jump between job boards, profile sites, chat tools and separate project tools. Context gets lost between finding work and doing it.",
    solution:
      "One member account that covers the whole loop: find or post work, build a profile (optionally from a resume, with AI help), get matched with explainable scores, talk to people, and run the project in the same product.",
    featureGroups: [
      {
        title: "Find and hire",
        items: [
          "Jobs and freelance work in one marketplace",
          "Server-rendered public job pages with canonical URLs and sitemap",
          "Explainable match scores between people and opportunities",
          "Profiles built from a resume with AI assistance",
        ],
      },
      {
        title: "Connect",
        items: [
          "Direct messages, channels and communities",
          "Meetings and calls",
          "Professional network",
        ],
      },
      {
        title: "Deliver",
        items: [
          "Project boards and sprints",
          "Documents, spreadsheets and presentations",
          "GitHub connection and an in-app browser for demos",
        ],
      },
      {
        title: "Operate",
        items: [
          "Separate staff console: users, trust & safety, marketplace, support, AI & automation, configuration, compliance & audit",
          "Background jobs for imports, digests, retention and alerts",
        ],
      },
    ],
    journeys: [
      {
        title: "Professional",
        steps: [
          "Create one account",
          "Import a resume into a profile",
          "Review matched jobs and apply",
          "Collaborate on the project after hiring",
        ],
      },
      {
        title: "Hiring company",
        steps: [
          "Post a job or freelance brief",
          "Review explainable matches",
          "Message and meet candidates",
          "Plan the work on boards and sprints",
        ],
      },
    ],
    stackGroups: [
      { title: "Frontend", items: ["Next.js 16", "React 19", "TypeScript"] },
      { title: "Backend", items: ["FastAPI modular monolith", "Python", "SQLAlchemy 2", "Alembic"] },
      { title: "Data & jobs", items: ["PostgreSQL", "Redis", "Celery worker and Beat"] },
      { title: "Operations", items: ["Docker", "Caddy", "Infisical secrets", "Encrypted, self-verifying backups"] },
      { title: "Delivery", items: ["GitHub Actions CI", "CodeQL", "Generated architecture diagrams and OpenAPI", "Postman sync"] },
    ],
    dataSecurity: [
      "The API enforces the administrator role on every staff endpoint; the staff hostname is not treated as a security boundary.",
      "Resume uploads are validated by file signature and bounded document expansion.",
      "Secrets are held in Infisical and rendered onto the server, never committed.",
      "Marketplace payments are switched off: the platform does not charge or hold money.",
    ],
    ai: [
      "An AI assistant with a typed tool registry that can act across the product only after the member confirms.",
      "AI help when building a profile from a resume.",
      "Explainable match scores rather than opaque rankings.",
    ],
    roadmap: [
      "Validate full signed-in journeys for applications, collaboration and documents on the deployed version.",
      "Exercise backup restoration and failure recovery independently of routine health checks.",
      "Keep AI providers, realtime transport and any future payment flow behind explicit acceptance gates.",
    ],
    founderRole: [
      "Product definition and the single-account model",
      "Architecture of the web app, staff console and FastAPI backend",
      "Infrastructure, CI/CD, secrets handling and backups",
      "AI assistant design with confirmation-gated actions",
    ],
    ctas: [
      { label: "Invest or partner", href: "/contact/?product=remote-ai-platform&request=invest#product-enquiry", primary: true },
      { label: "Share feedback", href: "/contact/?product=remote-ai-platform&request=feedback#product-enquiry" },
    ],
  },
  "meet-date-party": {
    tone: "pink",
    icon: "users",
    category: "Social, creator & dating platform",
    stage: "Live in production",
    audience: [
      "People looking to meet others for dating and social plans",
      "Creators who publish content and run subscriptions",
      "Members who want social and dating features under one account",
    ],
    problem:
      "Social discovery, creator communities and dating usually live in separate apps with separate accounts, separate trust rules and separate inboxes.",
    solution:
      "One application and one account that combines a social feed, creator subscriptions and a privacy-conscious dating section, with dating kept in its own service and database.",
    featureGroups: [
      {
        title: "Social & content",
        items: [
          "Feed, posts, likes, comments and bookmarks",
          "Creator discovery, search and profiles",
          "Direct messaging with read state",
        ],
      },
      {
        title: "Creators",
        items: [
          "Creator dashboard, publishing and drafts",
          "Subscribers, earnings and analytics views",
          "Creator subscriptions (sandbox lifecycle)",
        ],
      },
      {
        title: "Dating",
        items: [
          "Adult-only enrollment with explicit date of birth",
          "Discovery filtered by reciprocal preferences, age and distance",
          "Likes, mutual matches, unmatch and blocking",
          "Real-time messages between active matches only",
        ],
      },
      {
        title: "Trust & administration",
        items: [
          "Block and report, privacy and location preferences",
          "Moderation and photo review",
          "Role-based administration with audit",
        ],
      },
    ],
    journeys: [
      {
        title: "Member",
        steps: [
          "Sign up once",
          "Follow creators and use the feed",
          "Opt in to dating with adult verification",
          "Match and message",
        ],
      },
      {
        title: "Creator",
        steps: [
          "Set up a creator profile",
          "Publish posts and media",
          "Offer subscriptions",
          "Track subscribers and analytics",
        ],
      },
    ],
    stackGroups: [
      { title: "Frontend", items: ["Next.js", "React", "TypeScript"] },
      { title: "Services", items: ["Next.js API", "Fastify dating service"] },
      { title: "Data", items: ["PostgreSQL", "PostGIS", "Prisma"] },
      { title: "Operations", items: ["Docker", "Sentry", "Playwright and Vitest"] },
    ],
    dataSecurity: [
      "Dating data lives in a separate database behind same-origin APIs, isolated from creator content and payment records.",
      "Accounts are never merged automatically on matching email; linking requires verified credentials.",
      "Private media is gated, and location is used only with consent.",
      "Creator subscriptions and dating memberships keep separate records and provider lifecycles.",
    ],
    ai: [],
    roadmap: [
      "Validate passwordless sign-in, profile completion and the joined social and dating journeys on the released version.",
      "Complete provider and operational acceptance for private media, moderation and any real-money lifecycle.",
      "Exercise backup restoration across both data domains.",
    ],
    businessModel:
      "Designed for creator subscriptions and Plus/Premium dating memberships. Payment lifecycles currently run in sandbox; no live charging is claimed here.",
    founderRole: [
      "Merged two existing products into one account and one brand",
      "Designed the service and database boundaries between social and dating",
      "Built the frontend, trust and safety rules and test suites",
      "Deployment, monitoring and verification",
    ],
    ctas: [
      { label: "Invest or partner", href: "/contact/?product=meet-date-party&request=invest#product-enquiry", primary: true },
      { label: "Share feedback", href: "/contact/?product=meet-date-party&request=feedback#product-enquiry" },
    ],
  },
  "agentic-cloud-factory": {
    tone: "teal",
    icon: "cloud",
    category: "B2B cloud modernization platform",
    stage: "Working demo · B2B early access",
    audience: [
      "CTOs and heads of engineering planning modernization",
      "Cloud and software architects comparing target architectures",
      "Platform, DevOps, data and security engineers",
      "Consultancies running modernization engagements for clients",
    ],
    problem:
      "Companies modernizing software and cloud estates buy separate tools for assessment, migration, coding agents, FinOps and feedback triage. None share context, so findings end up in slides instead of shipped changes.",
    solution:
      "One platform that reads requirements, code and configuration without executing them, reviews the product across nine areas, extracts the current architecture and proposes target architectures on AWS, Azure and Google Cloud, then pushes findings into the team’s tools.",
    featureGroups: [
      {
        title: "Product review",
        items: [
          "Scores across nine areas: requirements, architecture, cloud, features, bugs, security, code quality, performance and cost",
          "Findings with severity, file-and-line evidence and recommendations",
          "Security flow rules with CWE and OWASP categories; secrets always hidden",
          "Unanalysed areas shown as “—” instead of guessed",
        ],
      },
      {
        title: "Architecture",
        items: [
          "Static architecture extraction from Compose, Kubernetes, Helm, Terraform, CloudFormation/SAM, Bicep/ARM and Pulumi",
          "Three target designs on AWS, Azure and Google Cloud with a recommendation",
          "Component-to-service mapping with evidence",
        ],
      },
      {
        title: "Integrations",
        items: [
          "GitHub App with a pull-request review bot",
          "Jira (multi-site) and Linear tickets from findings",
          "Slack bot with account linking",
          "MCP server so AI assistants can list projects, start reviews and update findings",
        ],
      },
      {
        title: "Platform",
        items: [
          "Organizations, workspaces, projects and roles",
          "Read-only AWS connector; Azure and Google Cloud connectors in preview",
          "Tenant isolation with PostgreSQL row-level security",
        ],
      },
    ],
    journeys: [
      {
        title: "Modernization review",
        steps: [
          "Add requirements, a code archive or a repository",
          "Run a review (code is read, never executed)",
          "Compare AWS, Azure and Google Cloud designs",
          "Turn findings into tickets and PR comments",
        ],
      },
    ],
    stackGroups: [
      { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
      { title: "Control plane", items: ["FastAPI", "Python", "SQLAlchemy"] },
      { title: "Data", items: ["PostgreSQL", "pgvector", "Redis"] },
      { title: "AI", items: ["Model gateway with rate-limit pacing and fallback", "Hallucination guard on cloud claims"] },
      { title: "Operations", items: ["Docker", "Caddy", "Infisical", "WorkOS sign-in"] },
    ],
    dataSecurity: [
      "Customer code is read for analysis and never executed.",
      "Tenant isolation at the application layer and with PostgreSQL row-level security.",
      "GitHub installation tokens are requested per call and never stored; webhooks are HMAC-verified.",
      "Secrets come from Infisical, never from git.",
    ],
    ai: [
      "AI options per cloud with strengths, trade-offs and relative cost, alongside a deterministic service mapping shown without AI.",
      "AI-generated content is labelled in reports.",
      "Reviews finish with automatic checks first if the AI service is busy, then fill in AI sections later.",
    ],
    roadmap: [
      "Repository intelligence: symbol and dependency graph, wiki and Q&A (planned)",
      "Agent platform with event-sourced, resumable runs (planned)",
      "Sandboxed secure execution before any untrusted code runs (planned)",
      "Software factory: task → plan → change → test → reviewed draft PR (planned)",
      "Migration factory with waves, dry-runs and approvals (planned)",
    ],
    founderRole: [
      "Product requirements, personas and phased roadmap",
      "Architecture of the FastAPI control plane and Next.js app",
      "Review engine, security rules and multi-cloud mapping",
      "Integrations, tenant isolation and demo deployment",
    ],
    ctas: [
      { label: "Request a demo", href: "/contact/?product=agentic-cloud-factory&request=demo#product-enquiry", primary: true },
      { label: "Partner or invest", href: "/contact/?product=agentic-cloud-factory&request=invest#product-enquiry" },
    ],
  },
};
