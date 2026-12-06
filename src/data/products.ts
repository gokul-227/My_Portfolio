/** Product facts verified against source and public endpoints on 4 December 2026. */
export interface ProductDossier {
  slug: string;
  name: string;
  website: string;
  /** True when `website` is a temporary preview tunnel, not a stable domain. */
  previewTemporary?: boolean;
  repository: string;
  repositoryVisibility: "public" | "private";
  image: string;
  pitch: string;
  summary: string;
  stack: string[];
  live: string;
  boundary: string;
  legacy: string | null;
  imageCaption?: string;
  architecture: {
    nodes: { label: string; detail: string }[];
    diagram: string;
    boundary: string;
  };
  sections: { title: string; paragraphs: string[]; items: string[] }[];
}
export const products: ProductDossier[] = [
  {
    slug: "remote-ai-platform",
    name: "Remote AI Platform",
    website: "https://remoteaiplatform.com",
    repository: "https://github.com/gokul-227/remote-ai-platform",
    repositoryVisibility: "public",
    image: "/images/products/remote-ai-platform.webp",
    pitch:
      "A connected workspace for finding remote work and getting work done.",
    summary:
      "An independent product combining job discovery, professional profiles and collaboration with projects, documents and an AI assistant. The engineering challenge is a coherent account and permission model across those workflows.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "Redis",
      "Celery",
      "Docker",
    ],
    live: "Public job discovery and the production readiness endpoint were checked on 4 December 2026. Database, cache, worker and scheduler reported healthy.",
    boundary:
      "Repository implementation is broader than the anonymous public journey checked here. Authenticated collaboration, provider integrations and recovery acceptance require their own end-to-end checks.",
    legacy: null,
    architecture: {
      nodes: [
        { label: "Browser application", detail: "Next.js · React" },
        { label: "Application API", detail: "FastAPI" },
        { label: "Domain services", detail: "Python · SQLAlchemy" },
        {
          label: "Private data and background work",
          detail: "PostgreSQL · Redis · Celery",
        },
      ],
      boundary:
        "The diagram summarizes system boundaries; it is not a claim that every optional integration or realtime transport is active.",
      diagram: `flowchart LR
  Web[Next.js and React] --> API[FastAPI]
  Admin[Staff console] --> API
  API --> DB[(PostgreSQL)]
  API --> Cache[(Redis)]
  Worker[Celery worker and scheduler] --> DB
  Worker --> Cache`,
    },
    sections: [
      {
        title: "Product vision and user problem",
        paragraphs: [
          "Remote professionals often move between job boards, profile sites, messaging and separate delivery tools. Remote AI Platform brings opportunity discovery and the working context into one product: find a role or freelance engagement, connect with people and organize the work that follows.",
        ],
        items: [
          "The product uses one member account rather than requiring separate identities for hiring and looking for work.",
        ],
      },
      {
        title: "Founder role and technical ownership",
        paragraphs: [
          "I develop the product as an independent engineering venture, connecting product scope, interfaces, backend capabilities and deployment. The portfolio presents that ownership through the actual boundaries of the system, rather than treating a collection of screens as a completed service.",
        ],
        items: [],
      },
      {
        title: "Product and application architecture",
        paragraphs: [
          "The public application is a Next.js and React shell around the main workspace. A separate staff console supports administration. FastAPI provides a modular backend with domains for profiles, companies, jobs, applications, matching, messaging, groups, projects and moderation.",
        ],
        items: [
          "The staff hostname is a navigation boundary; backend administrator authorization remains the security boundary.",
        ],
      },
      {
        title: "Data model and API contracts",
        paragraphs: [
          "PostgreSQL stores the relationships between members, organizations, opportunities and working resources. SQLAlchemy models and Alembic migrations manage schema changes. FastAPI routers expose domain contracts, while generated OpenAPI and architecture inventories connect documentation to implementation.",
        ],
        items: [
          "Public job pages use server rendering, canonical URLs and structured job metadata; application workflows also use authenticated API endpoints.",
        ],
      },
      {
        title: "Authentication, access and trust",
        paragraphs: [
          "Identity verification and current-user dependencies sit ahead of protected API operations. Resource access and staff-role checks belong on the server. Resume upload validation checks file signatures and bounds DOCX expansion, while private object naming separates uploaded resumes from public assets.",
        ],
        items: [],
      },
      {
        title: "AI capabilities and action safety",
        paragraphs: [
          "The assistant has a typed tool registry. Read and draft operations can execute in the member context; write operations become pending actions requiring confirmation within a bounded window. The design separates a model suggestion from permission to change application state.",
        ],
        items: [
          "AI availability depends on configured providers, quotas and the particular workflow; it is not an unlimited autonomous operator.",
        ],
      },
      {
        title: "Infrastructure and operational design",
        paragraphs: [
          "The inspected production configuration runs API, PostgreSQL, Redis, a Celery worker and scheduler on a private Docker network behind a Caddy edge. Background tasks cover imports and scheduled operations. Readiness reports distinguish database, cache, worker and scheduler health.",
        ],
        items: [
          "The VM topology is a single-host design. A healthy endpoint does not establish high availability or a tested disaster-recovery objective.",
        ],
      },
      {
        title: "Delivery, verification and operating challenges",
        paragraphs: [
          "Deployment tooling builds versioned application images, transfers them to the host and applies health-gated rollout and rollback steps. Backup tooling includes encrypted database and storage recovery paths. The newer rap-v2 checkout tracks the same product repository and contains later integration work; historical README infrastructure descriptions therefore need comparison with current code.",
        ],
        items: [],
      },
      {
        title: "Current maturity and commercial boundaries",
        paragraphs: [
          "Public discovery is live. Broader workspace capabilities are implemented in the repository, with feature-level acceptance remaining distinct from a landing-page check. Marketplace payments are disabled at the API boundary: the platform does not charge, hold or release money through that workflow.",
        ],
        items: [
          "WebSocket features are disabled by default in the inspected configuration; their presence in source is not evidence that production realtime transport is enabled.",
        ],
      },
      {
        title: "Roadmap and next validation gates",
        paragraphs: [],
        items: [
          "Validate complete signed-in journeys for applications, collaboration and document workflows against the deployed version.",
          "Exercise backup restoration and failure recovery independently of routine deployment health checks.",
          "Keep provider-dependent AI, realtime transport and any future payment lifecycle behind explicit acceptance gates.",
        ],
      },
    ],
  },
  {
    slug: "meet-date-party",
    name: "Meet-Date-Party",
    website: "https://meet-date-party.com",
    repository: "https://github.com/gokul-227/Meet-Date-Party",
    repositoryVisibility: "private",
    image: "/images/products/meet-date-party.webp",
    pitch: "Social discovery built around places, events and shared plans.",
    summary:
      "A product that evolved from a creator-community application into a connected discovery platform for events, venues, communities, outings and dating, while preserving the original creator domain.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "PostGIS",
      "Fastify",
      "Docker",
    ],
    live: "The public discovery landing and readiness endpoint were checked on 4 December 2026. The site returned HTTP 200 and readiness reported an available PostGIS-backed service.",
    boundary:
      "Public availability does not establish every authenticated feature, payment provider or moderation operation as production-accepted. The inspected local source can be newer than the deployed application.",
    legacy: "/projects/followers-only/",
    architecture: {
      nodes: [
        { label: "Browser application", detail: "Next.js · React" },
        { label: "Application API", detail: "Next.js · Fastify" },
        { label: "Domain services", detail: "TypeScript · Prisma" },
        {
          label: "Private data and background work",
          detail: "PostgreSQL · PostGIS",
        },
      ],
      boundary:
        "The diagram summarizes system boundaries; it is not a claim that every optional payment or moderation provider is active.",
      diagram: `flowchart LR
  Web[Next.js and React] --> Discovery[Discovery API handlers]
  Web --> Dating[Private Fastify dating service]
  Discovery --> Geo[(PostgreSQL and PostGIS)]
  Dating --> DatingDB[(Dating PostgreSQL)]
  Discovery --> Media[Private media routes]`,
    },
    sections: [
      {
        title: "Product vision and user problem",
        paragraphs: [
          "The product connects discovering an activity with finding people to share it. Events, venues, nightlife and communities provide context for social interaction, while outings and dating features support the next step from browsing toward making a plan.",
        ],
        items: [],
      },
      {
        title: "Founder role and product evolution",
        paragraphs: [
          "I develop Meet-Date-Party as an independent product spanning discovery, social workflows and backend integration. Its history matters: the repository began as FollowersOnly, then merged the creator application with a dating module before adding the broader discovery platform.",
        ],
        items: [
          "FollowersOnly is the legacy creator-community context within this evolving product, not an unrelated product presented under a new name.",
        ],
      },
      {
        title: "Application and domain architecture",
        paragraphs: [
          "Next.js and React serve the public application and same-origin APIs. A modular discovery dispatcher routes events, venues, outings, communities, social, search and creator requests to dedicated handlers. The dating domain remains a private Fastify service behind the public application.",
        ],
        items: [],
      },
      {
        title: "Data model and geographic discovery",
        paragraphs: [
          "Prisma models cover users, profiles, events, venues, RSVPs, outings, communities and creator records. PostgreSQL and PostGIS support the location-aware discovery domain. The preserved dating service has its own data domain and migrations, so shared identity does not collapse distinct business records into one table set.",
        ],
        items: [],
      },
      {
        title: "Authentication and account boundaries",
        paragraphs: [
          "The latest inspected source implements one-time six-digit email codes with a ten-minute lifetime, five-attempt limit, resend cooldown and address-bound hashes. Successful consumption is atomic. New accounts still need to complete profile and age-related setup; authentication is not itself proof of identity or age.",
        ],
        items: [
          "Shared social and dating sessions preserve separate profiles and entitlements. Legacy account linking requires explicit credential verification rather than automatic merging by matching email.",
        ],
      },
      {
        title: "Media, messaging and safety",
        paragraphs: [
          "Media is retrieved through authorization-checked server routes rather than public storage keys. Upload handling checks actual file signatures, formats, size and ownership. Social and discovery handlers include blocks, reports and administrative moderation paths; operating those controls remains a separate responsibility from implementing their screens.",
        ],
        items: [],
      },
      {
        title: "Payments and commercial scope",
        paragraphs: [
          "Creator subscriptions, pay-per-view purchases and tips use a sandbox provider. Signed events, timestamp windows, replay protection and transactional status transitions guard those records. The provider explicitly refuses production billing; these workflows are not evidence of real charges or creator payouts.",
        ],
        items: [
          "Dating entitlements and creator financial records remain distinct. Any live payment rollout requires provider-specific acceptance and operational review.",
        ],
      },
      {
        title: "Infrastructure and delivery",
        paragraphs: [
          "The deployment scripts package the public application and private dating service, apply both migration paths and use readiness checks for rollout and rollback. Production topology includes PostgreSQL/PostGIS, worker processes and a TLS edge. Private object storage and actual mail transport are configuration-dependent integrations.",
        ],
        items: [],
      },
      {
        title: "Verification and current maturity",
        paragraphs: [
          "The public discovery surface is live. The repository contains implemented creator, dating and discovery workflows, with historical local unit, browser and accessibility verification reports. Those reports describe their tested revision; they do not prove that the latest source or every external service is accepted in production.",
        ],
        items: [
          "No general-purpose AI capability is claimed for this product. Its demonstrated scope is discovery, social interaction and integrated application workflows.",
        ],
      },
      {
        title: "Roadmap and next validation gates",
        paragraphs: [],
        items: [
          "Validate passwordless sign-in, profile completion and joined social/dating journeys against the released revision.",
          "Complete provider and operational acceptance for private media, moderation and any future real-money lifecycle.",
          "Exercise backup restoration across both data domains and verify discovery-source freshness and provenance.",
        ],
      },
    ],
  },
  {
    slug: "agentic-cloud-modernization",
    name: "Agentic Cloud Modernization",
    website:
      "https://metropolitan-suit-coating-hero.trycloudflare.com",
    previewTemporary: true,
    repository:
      "https://github.com/gokul-227/agentic-cloud-modernization",
    repositoryVisibility: "public",
    image: "/images/products/agentic-cloud-modernization.webp",
    pitch:
      "A product and cloud-architecture review platform that reads requirements and code without running it.",
    summary:
      "Agentic Cloud Factory — the working product name — reviews a product across requirements, architecture, cloud, features, bugs, security, code quality, performance and cost, then proposes AWS, Azure or Google Cloud target architectures. The engineering challenge is producing useful modernization guidance from static evidence without executing customer code or inventing service claims.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Docker",
      "Caddy",
      "Cloudflare",
    ],
    live: "A temporary Cloudflare quick-tunnel demo returned HTTP 200 and a ready health check on 6 December 2026. The URL changes whenever the tunnel restarts, so it is a preview rather than a stable public product domain.",
    boundary:
      "This is a Phase 2B implementation. Provider integrations are implemented but their GitHub, Slack, Jira and Linear apps are not registered yet; WorkOS production sign-in and the Azure/GCP connectors remain unverified. Reviews run in the API process, and a queue-based worker is still a design decision. No customer, revenue, compliance or production-readiness claim is made.",
    legacy: null,
    imageCaption:
      "Temporary preview captured on 6 December 2026. This is the real product surface, not a mockup.",
    architecture: {
      nodes: [
        { label: "Static web application", detail: "Next.js · React · Tailwind" },
        { label: "Control plane API", detail: "FastAPI · Python 3.14" },
        { label: "Static review analyzers", detail: "Requirements · code · IaC" },
        {
          label: "Data and rate limiting",
          detail: "PostgreSQL 16 · pgvector · Redis",
        },
      ],
      boundary:
        "The diagram shows the demo topology. Provider integrations are configurable and their marketplace apps are not registered; no customer code is built, installed or executed.",
      diagram: `flowchart LR
  Web[Next.js static web app] --> API[FastAPI control plane]
  API --> DB[(PostgreSQL 16 with RLS)]
  API --> Cache[(Redis)]
  API --> Analyze[Static review analyzers]
  Analyze --> Sources[Requirements, code and IaC]
  API --> Integrations[GitHub, Slack, Jira, Linear and MCP]`,
    },
    sections: [
      {
        title: "Product vision and user problem",
        paragraphs: [
          "Assessment, migration planning, coding assistants, cloud cost review and feedback triage are usually separate tools. Findings become slides or tickets, and each tool has to be re-taught the same context. Agentic Cloud Modernization aims to keep the product review connected to the architecture, the modernization options and the follow-up work.",
          "The target users are engineering leaders, cloud and software architects, platform and security engineers, and consultants who need a comparable view of a product before a modernization commitment.",
        ],
        items: [],
      },
      {
        title: "Working name, status and public surface",
        paragraphs: [
          "The repository calls the product Agentic Cloud Factory while the final name and domain are still undecided. The inspected revision is Phase 2B: integrations, multi-cloud options and architecture extraction are complete, and repository intelligence is the next phase.",
          "The public preview runs on a shared Oracle VM behind Caddy with a Cloudflare quick tunnel. That URL is temporary and rotates when the tunnel restarts, so it should not be treated as a stable product address.",
        ],
        items: [
          "Authentication supports development tokens, a demo passcode and WorkOS AuthKit; the demo deployment uses the passcode mode.",
          "The product name is configurable, so the portfolio uses the repository name and distinguishes it from a final brand.",
        ],
      },
      {
        title: "Review workflow and boundaries",
        paragraphs: [
          "A review can start from requirements text, a repository URL or an uploaded archive. The system maps the current architecture from compose files, Kubernetes manifests, Dockerfiles, Terraform, CloudFormation, Bicep/ARM, Pulumi and application signals, then proposes target architectures for AWS, Azure and Google Cloud with migration sequencing and relative cost options.",
          "Customer code is read statically. It is not built, installed or executed, and environment-variable values are never stored. This is a deliberate safety boundary for a shared demo environment, not a general-purpose build service.",
        ],
        items: [
          "Nine review areas: requirements, architecture, cloud, features, bugs, security, code quality, performance and cost.",
          "Architecture extraction is deterministic; AI-generated findings are checked against those facts before they appear.",
          "Scanning live cloud accounts is a secondary, read-only capability rather than the primary review path.",
        ],
      },
      {
        title: "Verified application architecture",
        paragraphs: [
          "The control plane is a FastAPI modular monolith with SQLAlchemy and Alembic migrations over PostgreSQL 16 with row-level security. Redis is used for rate limiting. The web application is a Next.js static export, served by Caddy on the demo host, with the API and MCP endpoint behind the same edge.",
          "The demo topology is a single host. The database schema already models organizations, memberships, workspaces, projects, reviews, findings, integrations and audit events; a queue-based background worker is documented but not yet deployed.",
        ],
        items: [
          "Twenty tables across eleven migrations, with organization-scoped tenancy and forced row-level security.",
          "Versioned REST API with cursor pagination, idempotency keys, problem-details errors and request identifiers.",
          "Report export to Markdown, HTML and JSON, plus revocable read-only share links.",
        ],
      },
      {
        title: "Deterministic validation of AI output",
        paragraphs: [
          "The useful part of an AI review is not a longer narrative. Model output is validated against deterministic facts: unsupported service or certification claims are removed, findings that contradict the extracted architecture are dropped or downgraded, and the remaining text is traceable to evidence.",
          "This keeps the review honest when the source is incomplete. Areas that were not analysed are shown as unanalysed rather than receiving invented scores.",
        ],
        items: [
          "A finding must connect to a source location, configuration or requirement.",
          "Cloud recommendations map components to managed services with relative cost options rather than invented prices.",
        ],
      },
      {
        title: "Integrations and action safety",
        paragraphs: [
          "Findings can be delivered into the tools a team already uses: GitHub pull-request comments, Slack, Jira, Linear and an MCP server for AI assistants. The design keeps provider access and finding status explicit instead of hiding a write behind a chat response.",
          "The integration code is present, but the provider applications are not registered yet. The portfolio therefore presents the capability as implemented and configurable, not as an accepted production integration.",
        ],
        items: [
          "MCP exposes six tools for projects, reviews, findings and finding status.",
          "GitHub review comments are opt-in and limited to new issues in changed files.",
        ],
      },
      {
        title: "Security, privacy and operational model",
        paragraphs: [
          "Secrets are supplied through Infisical for the interim deployment; the database stores references rather than raw credentials. Integration tokens are encrypted at rest, and the demo auth mode refuses to start without a non-default signing secret.",
          "The shared VM deliberately disables untrusted execution. No compliance certification is claimed, and the public demo is not a production service with a service-level agreement.",
        ],
        items: [
          "No customer credentials, prompts or code are written to logs.",
          "The temporary tunnel adds an operational dependency outside the application's control.",
        ],
      },
      {
        title: "Current maturity and limitations",
        paragraphs: [
          "Phase 2B is a substantial implementation, but several production concerns remain open. Reviews run inside the API process; the worker and queue are design-only. WorkOS sign-in and the Azure and Google Cloud connectors need provider acceptance. There is no Terraform deployment for AWS, and the marketplace apps are unregistered.",
          "The honest maturity statement is therefore: an inspectable, working modernization-review product with clear engineering boundaries, not a finished commercial platform.",
        ],
        items: [],
      },
      {
        title: "Roadmap and next validation gates",
        paragraphs: [],
        items: [
          "Complete Phase 3 repository intelligence and move reviews onto a durable background worker.",
          "Register and exercise the GitHub, Slack, Jira and Linear applications against real provider accounts.",
          "Validate WorkOS sign-in, Azure and Google Cloud connectors, and restore behavior on the deployed revision.",
          "Choose the product name and a stable domain before any commercial positioning.",
        ],
      },
    ],
  },
];
