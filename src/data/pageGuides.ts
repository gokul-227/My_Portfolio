export const skillApplications = [
  {
    match: "AWS solution",
    practice:
      "Designing data and application workloads with clear identity, storage, processing and operating boundaries.",
    decision:
      "Which service model fits the workload's availability, recovery, cost and team-operating requirements?",
    work: [
      {
        title: "Enterprise archival platform",
        href: "/portfolio/inhouse-cloud-archival-solution/",
      },
    ],
  },
  {
    match: "AWS security",
    practice:
      "Connecting access, retention and operational controls to the data and service workflows they govern.",
    decision:
      "Where is access enforced, how is an action audited and who owns exceptions?",
    work: [
      {
        title: "Governed data archival",
        href: "/portfolio/inhouse-cloud-archival-solution/",
      },
    ],
  },
  {
    match: "Google Cloud",
    practice:
      "Platform work involving managed runtimes, data services, identity and infrastructure delivery.",
    decision:
      "How do runtime boundaries, service identities and environment isolation support the application?",
    work: [{ title: "PLIERA platform", href: "/portfolio/pliera-platform/" }],
  },
  {
    match: "Azure",
    practice:
      "Additional platform knowledge supporting service comparison and integration discussions.",
    decision:
      "How would data orchestration, identity and operating responsibilities map to the target platform?",
    work: [
      {
        title: "Cloud-platform advisory scope",
        href: "/services/multi-cloud-platform-advisory/",
      },
    ],
  },
  {
    match: "Programming",
    practice:
      "Implementing transformations, backend behavior, validation and repeatable delivery tasks.",
    decision:
      "How should logic be separated, tested and made understandable to the next engineer?",
    work: [
      {
        title: "Data-pipeline delivery",
        href: "/portfolio/lrl-data-ingestion/",
      },
    ],
  },
  {
    match: "Data engineering",
    practice:
      "Building ingestion and transformation flows that support refresh, rerun and failure handling.",
    decision:
      "What makes a dataset ready for consumption, and how is completeness verified?",
    work: [
      {
        title: "Multi-source ingestion",
        href: "/portfolio/lrl-data-ingestion/",
      },
      {
        title: "CIAM data integration",
        href: "/portfolio/ciam-data-ingestion/",
      },
    ],
  },
  {
    match: "Data architecture",
    practice:
      "Structuring data for lifecycle management, analytical access and maintainable change.",
    decision:
      "How do source semantics, storage formats and schema evolution affect downstream consumers?",
    work: [
      {
        title: "Archival lakehouse",
        href: "/portfolio/aws-rdbms-archival-governance-lakehouse/",
      },
    ],
  },
  {
    match: "Backend",
    practice:
      "Defining application contracts and integrating services with controlled data access.",
    decision:
      "What should the consumer expect for permissions, validation, retries and errors?",
    work: [
      {
        title: "Eightfold–HCM integration",
        href: "/portfolio/api-system-integration/",
      },
    ],
  },
  {
    match: "Software products",
    practice:
      "Connecting interfaces, accounts, APIs and persistence into complete user journeys.",
    decision:
      "Does the workflow remain coherent across loading, empty, error and unauthorized states?",
    work: [
      { title: "Remote AI Platform", href: "/portfolio/remote-ai-platform/" },
      { title: "FollowersOnly", href: "/portfolio/followers-only/" },
    ],
  },
  {
    match: "Applied AI",
    practice:
      "Project-based retrieval, analytical interfaces and anomaly-detection workflows.",
    decision:
      "How are useful outputs evaluated, source access controlled and human review supported?",
    work: [
      {
        title: "Engineering knowledge chatbot",
        href: "/portfolio/aws-engineering-knowledge-chatbot/",
      },
      {
        title: "SignalWatch AI",
        href: "/portfolio/aws-data-anamoly-intelligence-platform/",
      },
    ],
  },
  {
    match: "DevOps",
    practice:
      "Making infrastructure and releases repeatable, visible and recoverable.",
    decision:
      "What identifies a deployed version, prevents an unsafe release and supports recovery?",
    work: [
      {
        title: "PLIERA platform engineering",
        href: "/portfolio/pliera-platform/",
      },
    ],
  },
  {
    match: "Testing",
    practice:
      "Verifying behavior at application, integration and data boundaries.",
    decision:
      "Which positive, negative and recovery scenarios prove that the agreed workflow behaves correctly?",
    work: [
      {
        title: "Protected membership workflows",
        href: "/portfolio/followers-only/",
      },
    ],
  },
  {
    match: "Solution architecture",
    practice:
      "Connecting business requirements with service boundaries, data flows and operating constraints.",
    decision:
      "Which tradeoffs matter now, which assumptions need validation and what should remain adaptable?",
    work: [
      {
        title: "neoBIM cloud platform",
        href: "/portfolio/neobim-cloud-platform/",
      },
    ],
  },
  {
    match: "Technical leadership",
    practice:
      "Turning technical work into clear decisions, priorities, review points and handover.",
    decision:
      "Can the team understand the rationale, assign ownership and verify the result?",
    work: [{ title: "Professional experience", href: "/experience/" }],
  },
];

export const academicWork = [
  {
    title: "Weather prediction",
    context: "Academic data-oriented project",
    purpose:
      "Explore how weather information can be organized and interpreted in a prediction-oriented application.",
    designFocus: [
      "Define the information the application should take in and present.",
      "Separate data preparation from the logic producing a result.",
      "Consider how the user should interpret a prediction and its uncertainty.",
    ],
    learning:
      "A practical setting for discussing data quality, input assumptions, application flow and the difference between a useful demonstration and a validated predictive system.",
  },
  {
    title: "Farmers’ Market Price Discovery App",
    context: "Academic software and information-system project",
    purpose:
      "Connect agricultural market-price information with an application concept supporting farmers and market participants.",
    designFocus: [
      "Identify what market information the user needs and how it should be organized.",
      "Think through the relationship between products, markets, prices and the time of the information.",
      "Design a clear path from finding information to comparing and understanding it.",
    ],
    learning:
      "Experience in translating a real-world information problem into requirements, structured data and a user-facing workflow.",
  },
  {
    title: "Election prediction",
    context: "Academic analytical exploration",
    purpose:
      "Use an election-related prediction problem as a setting for analytical reasoning and application design.",
    designFocus: [
      "Clarify the question and the information a prediction would depend on.",
      "Distinguish input preparation, analytical output and result presentation.",
      "Discuss how assumptions and incomplete data affect interpretation.",
    ],
    learning:
      "An opportunity to connect problem framing, data handling and responsible interpretation of analytical results. This is academic project context rather than a claimed election-forecasting service.",
  },
];

export const creativeWorkPackages = [
  {
    title: "Video editing & post-production",
    icon: "camera",
    need: "Turn source footage into an organized, audience-aware edit for a defined platform or communication goal.",
    scope: [
      "Narrative structure, pacing and edit refinement",
      "Titles, transitions, motion elements and visual consistency",
      "Color correction and delivery-format considerations",
    ],
    outputs:
      "An agreed edit and platform-ready exports, with review versions organized around consolidated feedback.",
    tools:
      "Premiere Pro · After Effects · Final Cut Pro · DaVinci Resolve · CapCut",
  },
  {
    title: "Photo editing & image preparation",
    icon: "palette",
    need: "Prepare images that communicate clearly and remain consistent across a set of assets.",
    scope: [
      "Selection, crop and composition refinement",
      "Color, tonal and retouching adjustments",
      "Image sizing and export for the intended channel",
    ],
    outputs:
      "An agreed set of edited images and exports suited to their planned use.",
    tools: "Photoshop · Illustrator · Canva Pro",
  },
  {
    title: "Graphic design & marketing assets",
    icon: "palette",
    need: "Translate a message or campaign brief into clear, coherent visual materials.",
    scope: [
      "Social graphics, thumbnails and presentation-oriented visuals",
      "Typography, composition and information hierarchy",
      "Consistent variants for different formats or channels",
    ],
    outputs:
      "A defined set of final graphics and agreed editable/source deliverables.",
    tools: "Photoshop · Illustrator · Canva Pro",
  },
  {
    title: "Brand identity & visual consistency",
    icon: "palette",
    need: "Establish or refine the visual system connecting a brand's materials.",
    scope: [
      "Logo and visual-direction exploration",
      "Color, typography and reusable visual treatments",
      "Practical guidance for consistent use across assets",
    ],
    outputs: "The agreed identity assets and a concise visual-use guide.",
    tools: "Illustrator · Photoshop · Canva Pro",
  },
  {
    title: "Social content & platform adaptation",
    icon: "chart",
    need: "Create an organized set of visual content shaped around audience, format and publishing context.",
    scope: [
      "Content themes, visual direction and production planning",
      "Short-form video and social-graphic adaptation",
      "Reusable treatments that support a consistent publishing workflow",
    ],
    outputs:
      "A scoped content pack with the agreed formats, variants and handover notes.",
    tools: "Premiere Pro · CapCut · Canva Pro · Photoshop",
  },
  {
    title: "Creative direction & visual storytelling",
    icon: "camera",
    need: "Connect the intended message with a practical visual approach before production expands.",
    scope: [
      "Audience, tone and narrative clarification",
      "Reference review and visual-direction proposals",
      "Review checkpoints across the agreed creative assets",
    ],
    outputs:
      "A direction brief and review guidance supporting the chosen production scope.",
    tools: "A brief-led mix of design, video and presentation tools",
  },
];
