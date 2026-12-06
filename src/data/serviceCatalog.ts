/**
 * Unified service catalogue: one shape for every service detail page.
 * Engineering services reuse the reviewed copy in profile.ts and
 * serviceInsights.ts; migration and maintenance come from the consulting
 * set; creative services come from the creative work packages.
 */
import { services as engineering } from "./profile";
import { serviceInsights } from "./serviceInsights";
import { consultingServices, consultingProcess } from "./consultingServices";
import { creativeWorkPackages } from "./pageGuides";

export interface CatalogService {
  slug: string;
  category: ServiceCategory;
  title: string;
  icon: string;
  summary: string;
  overview: string[];
  usefulWhen: string[];
  scope: string[];
  deliverables: string[];
  approach: { title: string; description: string }[];
  acceptance: string[];
  handover: string[];
  evidence: { title: string; href: string; relevance?: string }[];
  tools?: string;
}

export const serviceCategories = [
  {
    key: "architecture",
    title: "Cloud & Architecture",
    description:
      "Platform decisions, migration paths and governance designed before they become expensive to reverse.",
  },
  {
    key: "engineering",
    title: "Software & Data Engineering",
    description:
      "Backend systems, data platforms, integrations and AI-enabled applications built and delivered hands-on.",
  },
  {
    key: "operations",
    title: "Platform & Operations",
    description:
      "Infrastructure automation, cost control and ongoing care for environments that are already running.",
  },
  {
    key: "creative",
    title: "Creative & Digital",
    description:
      "Video, image and brand work produced from a clear brief, with structured review and handover.",
  },
] as const;
export type ServiceCategory = (typeof serviceCategories)[number]["key"];

const engineeringCategory: Record<string, ServiceCategory> = {
  "cloud-architecture-design": "architecture",
  "multi-cloud-platform-advisory": "architecture",
  "architecture-delivery-review": "architecture",
  "cloud-data-security-and-governance": "architecture",
  "backend-api-engineering": "engineering",
  "software-product-engineering": "engineering",
  "data-engineering-warehousing": "engineering",
  "real-time-data-processing": "engineering",
  "applied-ai-data-applications": "engineering",
  "cloud-infrastructure-automation": "operations",
  "cloud-cost-optimization": "operations",
};

const fromEngineering: CatalogService[] = engineering.map((s) => {
  const insight = serviceInsights[s.slug];
  if (!insight) throw new Error(`Missing service insight: ${s.slug}`);
  const category = engineeringCategory[s.slug];
  if (!category) throw new Error(`Missing service category: ${s.slug}`);
  return {
    slug: s.slug,
    category,
    title: s.title,
    icon: s.icon,
    summary: insight.lead,
    overview: s.paragraphs,
    usefulWhen: insight.usefulWhen,
    scope: s.items,
    deliverables: s.deliverables,
    approach: insight.approach,
    acceptance: insight.acceptance,
    handover: insight.handover,
    evidence: insight.relatedWork,
  };
});

const genericApproach = consultingProcess.map((step) => ({
  title: step.title,
  description: step.text,
}));

const fromConsulting: CatalogService[] = consultingServices
  .filter((s) => s.key === "cloud-migration" || s.key === "cloud-maintenance")
  .map((s) => ({
    slug: s.key,
    category: s.key === "cloud-migration" ? "architecture" : "operations",
    title: s.title,
    icon: s.icon,
    summary: s.description,
    overview: [s.problem, s.description],
    usefulWhen: [s.problem],
    scope: s.offers,
    deliverables: s.deliverables,
    approach: genericApproach,
    acceptance: s.deliverables.map(
      (item) => `${item} reviewed and accepted with your team.`,
    ),
    handover: [
      "Documentation, decisions and open risks handed over in writing",
      "Walkthrough with the people who will own the result",
    ],
    evidence: s.evidence,
  }));

const creativeSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const fromCreative: CatalogService[] = creativeWorkPackages.map((s) => ({
  slug: creativeSlug(s.title),
  category: "creative",
  title: s.title,
  icon: s.icon === "camera" ? "video" : s.icon,
  summary: s.need,
  overview: [s.need, s.outputs],
  usefulWhen: [s.need],
  scope: s.scope,
  deliverables: [s.outputs],
  approach: [
    {
      title: "Brief",
      description:
        "Agree the goal, audience, platform, formats, source material and review contact.",
    },
    {
      title: "First version",
      description:
        "Produce a complete first version against the brief, ready for consolidated feedback.",
    },
    {
      title: "Refine",
      description:
        "Apply the agreed revision rounds and check every format against the platform requirements.",
    },
    {
      title: "Deliver",
      description:
        "Hand over final exports and, where agreed, organised working files.",
    },
  ],
  acceptance: [
    "Final files match the agreed formats, dimensions and platform requirements.",
    "Feedback from each agreed review round is reflected in the delivered version.",
  ],
  handover: [
    "Final exports organised by platform and format",
    "Working files where they were part of the agreed scope",
  ],
  evidence: [{ title: "Creative practice overview", href: "/services/#creative" }],
  tools: s.tools,
}));

export const serviceCatalog: CatalogService[] = [
  ...fromEngineering,
  ...fromConsulting,
  ...fromCreative,
];
