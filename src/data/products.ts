/** Product facts verified against source and public endpoints on 4 December 2026. */
export interface ProductDossier {
  slug: string;
  name: string;
  website: string;
  repository: string;
  repositoryVisibility: "public" | "private";
  image: string;
  pitch: string;
  summary: string;
  stack: string[];
  live: string;
  boundary: string;
  legacy: string | null;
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
];
