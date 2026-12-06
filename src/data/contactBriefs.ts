/** Enable only after the deployed runtime reports contact-v1 and an authorized self-test succeeds. */
export const contactFormsEnabled = true;
export const contactBriefs = [
  {
    journey: "hiring",
    title: "Hiring teams",
    fields: [
      { name: "company", label: "Company", max: 300 },
      { name: "position", label: "Position", max: 300 },
      {
        name: "employmentType",
        label: "Employment type",
        options: [
          ["permanent", "Permanent employment"],
          ["contract", "Contract engagement"],
          ["other", "Other / discuss"],
        ],
      },
      { name: "location", label: "Role location", max: 300 },
      {
        name: "arrangement",
        label: "Remote arrangement",
        options: [
          ["onsite", "On-site"],
          ["hybrid", "Hybrid"],
          ["remote", "Remote"],
          ["discuss", "To discuss"],
        ],
      },
      {
        name: "teamContext",
        label: "Technical team context",
        max: 1800,
        multiline: true,
      },
      {
        name: "jobDescription",
        label: "Job description or link",
        max: 1800,
        multiline: true,
      },
    ],
  },
  {
    journey: "consulting",
    title: "Consulting clients",
    fields: [
      { name: "company", label: "Company or startup", max: 300 },
      {
        name: "problem",
        label: "Business problem",
        max: 1800,
        multiline: true,
      },
      { name: "stack", label: "Existing technology stack", max: 300 },
      {
        name: "service",
        label: "Required service",
        options: [
          ["aws-architecture", "AWS solution architecture"],
          ["cloud-migration", "Cloud migration & modernization"],
          ["backend", "Backend engineering"],
          ["data-engineering", "Data engineering"],
          ["devops", "DevOps & platform engineering"],
          ["system-design", "System design consulting"],
          ["saas", "SaaS product development"],
          ["maintenance", "Cloud Maintenance & Optimization"],
          ["ai", "AI Integration"],
        ],
      },
      { name: "scope", label: "Project scope", max: 1800, multiline: true },
      { name: "timeline", label: "Timeline", max: 300 },
      {
        name: "budget",
        label: "Budget range (optional)",
        max: 300,
        optional: true,
      },
    ],
  },
  {
    journey: "founder",
    title: "Product & founder collaboration",
    fields: [
      {
        name: "productIdea",
        label: "Product idea",
        max: 1800,
        multiline: true,
      },
      {
        name: "technicalChallenge",
        label: "Technical challenge",
        max: 1800,
        multiline: true,
      },
      {
        name: "objective",
        label: "Collaboration objective",
        max: 1800,
        multiline: true,
      },
    ],
  },
] as const;

/**
 * Product enquiries reuse the deployed "founder" journey and its fixed fields
 * (productIdea, technicalChallenge, objective). The product + request choice is
 * the productIdea value, so the form works without JavaScript and without a
 * backend change.
 */
const productRequests = {
  demo: "demo request",
  invest: "investment enquiry",
  partner: "partnership enquiry",
  feedback: "feedback",
} as const;
type ProductRequest = keyof typeof productRequests;
const productBrief = (
  slug: string,
  name: string,
  requests: readonly ProductRequest[],
) => ({
  journey: "founder" as const,
  slug,
  title: name,
  requests,
  fields: [
    {
      name: "productIdea",
      label: "Request type",
      options: requests.map(
        (r) => [`${name} — ${productRequests[r]}`, requestLabels[r]] as const,
      ),
    },
    {
      name: "technicalChallenge",
      label: "Your company & use case",
      max: 1800,
      multiline: true,
    },
    { name: "objective", label: "Message", max: 1800, multiline: true },
  ],
});
export const requestLabels: Record<ProductRequest, string> = {
  demo: "Request a demo",
  invest: "Investment enquiry",
  partner: "Partnership enquiry",
  feedback: "Share feedback or ideas",
};
export const productEnquiries = [
  {
    ...productBrief("agentic-cloud-factory", "Agentic Cloud Factory", [
      "demo",
      "partner",
      "invest",
    ]),
    tone: "tone-violet",
    icon: "cloud",
    pitch:
      "B2B product and cloud-architecture review. Request a demo for your team or discuss a pilot.",
  },
  {
    ...productBrief("remote-ai-platform", "Remote AI Platform", [
      "invest",
      "partner",
      "feedback",
    ]),
    tone: "tone-blue",
    icon: "briefcase",
    pitch:
      "Remote work discovery and collaboration. Talk about investment, partnerships or product ideas.",
  },
  {
    ...productBrief("meet-date-party", "Meet-Date-Party", [
      "invest",
      "partner",
      "feedback",
    ]),
    tone: "tone-pink",
    icon: "users",
    pitch:
      "Social discovery for places, events and shared plans. Talk about investment, partnerships or feedback.",
  },
];
