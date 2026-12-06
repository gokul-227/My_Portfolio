/** Engagement-specific discovery, delivery and verification guidance. */
export interface ServiceInsight {
  lead: string;
  usefulWhen: string[];
  discoveryInputs: string[];
  approach: { title: string; description: string }[];
  acceptance: string[];
  handover: string[];
  outcomeReview: string;
  relatedWork: { title: string; href: string; relevance: string }[];
}

export const serviceInsights: Record<string, ServiceInsight> = {
  "cloud-architecture-design": {
    lead: "Make the important platform decisions before they become expensive dependencies. This engagement turns a business workflow, an existing estate or a migration objective into an architecture the delivery team can implement and operate.",
    usefulWhen: [
      "A new product needs clear boundaries between applications, services and data.",
      "A legacy workload needs a realistic modernization or migration path.",
      "Teams need to compare serverless, containerized and managed-service options against operational requirements.",
    ],
    discoveryInputs: [
      "Current diagrams, application boundaries and important integrations",
      "Availability, recovery, security and data-residency requirements",
      "Expected workload patterns, delivery constraints and team responsibilities",
    ],
    approach: [
      {
        title: "Understand the operating context",
        description:
          "Map the users, data flows, upstream and downstream dependencies, and the failure scenarios that matter to the business.",
      },
      {
        title: "Compare implementable options",
        description:
          "Evaluate service placement, storage, identity, networking and deployment choices. Record the tradeoffs rather than presenting a diagram without a decision trail.",
      },
      {
        title: "Prepare the delivery path",
        description:
          "Sequence the architecture into deployable increments, with validation points, ownership, operational requirements and a recovery approach.",
      },
    ],
    acceptance: [
      "The proposed architecture traces back to the agreed functional and operational requirements.",
      "Critical data flows, trust boundaries, failure modes and dependencies are documented.",
      "The team has a prioritized implementation plan with explicit unresolved decisions.",
    ],
    handover: [
      "Architecture and data-flow diagrams",
      "Decision records, assumptions and risk register",
      "Implementation sequence and operational-readiness checklist",
    ],
    outcomeReview:
      "Review success through decision clarity, requirement coverage and the delivery team's ability to implement and operate the design. Performance, recovery and cost objectives are defined for the specific workload before implementation.",
    relatedWork: [
      {
        title: "Enterprise cloud archival",
        href: "/portfolio/inhouse-cloud-archival-solution/",
        relevance:
          "Governed data architecture, orchestration and operational controls.",
      },
      {
        title: "neoBIM cloud platform",
        href: "/portfolio/neobim-cloud-platform/",
        relevance:
          "Application boundaries, runtime requirements and platform delivery considerations.",
      },
    ],
  },
  "cloud-cost-optimization": {
    lead: "Find the engineering causes behind cloud spend and slow workloads. The objective is a prioritized set of changes that respects reliability and business demand, supported by a baseline and a way to verify the result.",
    usefulWhen: [
      "Storage, processing or database costs are growing without clear workload ownership.",
      "ETL jobs or analytical queries take longer than the business workflow permits.",
      "A team needs to distinguish valuable optimization work from changes that merely move cost or risk elsewhere.",
    ],
    discoveryInputs: [
      "Recent usage and cost breakdowns by service or workload",
      "Job durations, query patterns, data volumes and operational targets",
      "Retention requirements, peak demand and constraints on changes",
    ],
    approach: [
      {
        title: "Establish the workload baseline",
        description:
          "Connect service usage to the application or data process producing it. Identify the relevant cost and performance measures and their normal variation.",
      },
      {
        title: "Test the highest-value changes",
        description:
          "Assess partitioning, query and job design, storage lifecycle, right-sizing and orchestration. Prefer measurable changes with a clear operational impact.",
      },
      {
        title: "Verify and sustain",
        description:
          "Compare results against the baseline, document tradeoffs and leave monitoring that makes regressions visible.",
      },
    ],
    acceptance: [
      "Optimization recommendations identify the workload, expected mechanism and verification method.",
      "Changes are evaluated against agreed performance and reliability requirements.",
      "The team can see the relevant cost or processing indicators after handover.",
    ],
    handover: [
      "Workload baseline and prioritized optimization backlog",
      "Implemented changes or an execution-ready recommendation set",
      "Measurement results, monitoring recommendations and operating notes",
    ],
    outcomeReview:
      "Compare relevant indicators such as job duration, query behavior, storage growth and cost per workload. Any improvement is reported from observed measurements; savings percentages are not promised before the workload is assessed.",
    relatedWork: [
      {
        title: "Cloud archival platform",
        href: "/portfolio/inhouse-cloud-archival-solution/",
        relevance:
          "Data lifecycle, storage and processing optimization in an enterprise setting.",
      },
      {
        title: "CIAM data integration",
        href: "/portfolio/ciam-data-ingestion/",
        relevance:
          "Incremental processing and pipeline-performance considerations.",
      },
    ],
  },
  "cloud-data-security-and-governance": {
    lead: "Make data access and lifecycle controls part of the platform itself. This work connects identity, service boundaries, validation, retention and auditability to the way data is actually produced and consumed.",
    usefulWhen: [
      "Different teams or services need controlled access to shared datasets.",
      "Archival and retention workflows need traceability and a clear approval path.",
      "A growing platform needs consistent controls across environments and data-processing stages.",
    ],
    discoveryInputs: [
      "Data classifications, access roles and system ownership",
      "Retention, audit, encryption and governance requirements",
      "Existing identity, secrets and environment-separation arrangements",
    ],
    approach: [
      {
        title: "Map the trust and data boundaries",
        description:
          "Identify who acts on each dataset, how services authenticate and where data is transformed, stored, shared or removed.",
      },
      {
        title: "Design enforceable controls",
        description:
          "Translate requirements into access policies, encryption choices, validation steps and lifecycle controls that fit the architecture.",
      },
      {
        title: "Verify operational use",
        description:
          "Test the agreed access and lifecycle scenarios, confirm visibility through audit records and document how owners manage exceptions.",
      },
    ],
    acceptance: [
      "Authorized and unauthorized access scenarios have defined expected behavior.",
      "Relevant lifecycle actions produce the agreed validation and audit evidence.",
      "Responsibilities for permissions, retention changes and exception handling are clear.",
    ],
    handover: [
      "Access and data-lifecycle model",
      "Control configuration and verification scenarios",
      "Operational ownership and auditability guidance",
    ],
    outcomeReview:
      "Assess control coverage and the clarity of evidence for agreed access, validation and lifecycle scenarios. Technical implementation supports the organization's compliance process; certification and legal approval remain separate responsibilities.",
    relatedWork: [
      {
        title: "Governed database archival",
        href: "/portfolio/inhouse-cloud-archival-solution/",
        relevance:
          "Retention, validation, encryption and role-aware data access.",
      },
      {
        title: "Multi-database archival lakehouse",
        href: "/portfolio/aws-multidb-archival-governance-lakehouse/",
        relevance:
          "A project exploration of centralized archival controls and validation.",
      },
    ],
  },
  "cloud-infrastructure-automation": {
    lead: "Replace deployment knowledge that lives in individual machines with a repeatable platform workflow. Infrastructure, delivery permissions, configuration and verification should be understandable to the people who build and operate the system.",
    usefulWhen: [
      "Environments drift or infrastructure changes depend on manual steps.",
      "Deployments need stronger checks, clearer permissions or a reliable recovery path.",
      "A team needs infrastructure as code and operational documentation that match how the application runs.",
    ],
    discoveryInputs: [
      "Repositories, environment inventory and deployment workflow",
      "Infrastructure ownership, identity and secrets requirements",
      "Release constraints, migration dependencies and recovery expectations",
    ],
    approach: [
      {
        title: "Map the deployment system",
        description:
          "Follow a change from source control through build, credentials, infrastructure, application rollout and verification.",
      },
      {
        title: "Automate the critical path",
        description:
          "Define versioned infrastructure and CI/CD steps with clear environment inputs, permission boundaries and failure gates.",
      },
      {
        title: "Prove repeatability and recovery",
        description:
          "Exercise the agreed deployment and rollback scenarios, document the operating steps and hand over ownership.",
      },
    ],
    acceptance: [
      "The agreed environment or application can be deployed from its documented source and configuration.",
      "Failed checks prevent the intended release step and expose a useful failure signal.",
      "The team can identify the deployed version and follow the documented recovery path.",
    ],
    handover: [
      "Infrastructure and CI/CD configuration in version control",
      "Environment, secrets and deployment-identity guidance",
      "Release verification, recovery and handover runbooks",
    ],
    outcomeReview:
      "Review repeatability, manual steps removed, release visibility and recovery readiness. Delivery frequency or failure-rate targets are defined from the team's existing workflow rather than assumed in advance.",
    relatedWork: [
      {
        title: "PLIERA platform",
        href: "/portfolio/pliera-platform/",
        relevance:
          "Managed services, workload identity and controlled environment delivery.",
      },
      {
        title: "neoBIM cloud platform",
        href: "/portfolio/neobim-cloud-platform/",
        relevance:
          "Infrastructure/application ownership and runtime-specific deployment concerns.",
      },
    ],
  },
  "data-engineering-warehousing": {
    lead: "Build a dependable path from source data to useful datasets. The work covers ingestion, transformation, modeling, orchestration and the checks that let teams trust and operate their analytical or operational data products.",
    usefulWhen: [
      "Data arrives from multiple applications, databases or files with inconsistent structures.",
      "Recurring processing needs incremental loading, better orchestration or clearer failure handling.",
      "Analytical users need governed datasets instead of ad hoc extracts and manual reconciliation.",
    ],
    discoveryInputs: [
      "Source-system inventory, sample schemas and data ownership",
      "Freshness, volume, retention and downstream-consumption requirements",
      "Existing transformations, reconciliation rules and orchestration constraints",
    ],
    approach: [
      {
        title: "Define the data contract",
        description:
          "Clarify source semantics, target models, incremental rules and the validations required before data is trusted by consumers.",
      },
      {
        title: "Implement a controlled pipeline",
        description:
          "Build ingestion and transformation components with appropriate storage layers, orchestration, observability and schema-evolution behavior.",
      },
      {
        title: "Validate and operationalize",
        description:
          "Check completeness and correctness, exercise reruns and failures, and document the ownership and day-to-day operation of the workflow.",
      },
    ],
    acceptance: [
      "Agreed source-to-target transformations and reconciliation rules are verified.",
      "Refresh, rerun and failure scenarios have predictable behavior and useful monitoring.",
      "Downstream consumers understand the dataset structure, freshness and ownership.",
    ],
    handover: [
      "Pipeline code, orchestration and data models",
      "Source-to-target mappings and quality rules",
      "Runbook covering refresh, rerun, alerting and schema changes",
    ],
    outcomeReview:
      "Evaluate data completeness, validation results, refresh reliability and processing behavior against the agreed source and consumer requirements. Volume and speed claims are based on measured runs for the specific system.",
    relatedWork: [
      {
        title: "Enterprise archival platform",
        href: "/portfolio/inhouse-cloud-archival-solution/",
        relevance:
          "PySpark processing, orchestration and governed lakehouse storage.",
      },
      {
        title: "LRL multi-source ingestion",
        href: "/portfolio/lrl-data-ingestion/",
        relevance:
          "Layered transformation of files and structured source data.",
      },
    ],
  },
  "real-time-data-processing": {
    lead: "Move information between systems at the speed the business actually needs. Event-driven and streaming designs should make delivery, ordering, retries and recovery behavior explicit rather than hiding them behind a technology choice.",
    usefulWhen: [
      "A file, application event or API request should trigger processing automatically.",
      "A workflow needs faster data availability without adding unnecessary streaming complexity.",
      "Duplicate events, retries or failed steps need consistent handling across integrations.",
    ],
    discoveryInputs: [
      "Event producers, consumers and expected processing sequence",
      "Latency needs, delivery semantics and duplicate-handling rules",
      "Integration contracts, failure cases and monitoring requirements",
    ],
    approach: [
      {
        title: "Choose the right interaction pattern",
        description:
          "Compare batch, scheduled, event-driven and streaming approaches using the required freshness and the consequences of missed or repeated events.",
      },
      {
        title: "Define reliable processing behavior",
        description:
          "Specify validation, idempotency, retries, routing and orchestration around the chosen service boundaries.",
      },
      {
        title: "Exercise the failure paths",
        description:
          "Verify duplicates, partial failures and reprocessing, then provide monitoring and operational guidance for the important event flows.",
      },
    ],
    acceptance: [
      "The expected producer-to-consumer workflow is verified against the agreed timing requirement.",
      "Duplicate, failed and retried processing scenarios have documented outcomes.",
      "Operators can identify where a workflow stopped and follow the agreed recovery procedure.",
    ],
    handover: [
      "Event and integration contracts",
      "Processing/orchestration implementation and test scenarios",
      "Monitoring, replay and failure-handling runbook",
    ],
    outcomeReview:
      "Review end-to-end processing delay, failed or duplicate work and recovery behavior for the agreed scenarios. A near-real-time workflow and a streaming system are evaluated against different requirements.",
    relatedWork: [
      {
        title: "Healthcare application modernization",
        href: "/portfolio/healthcare-application-modernization-on-aws/",
        relevance:
          "Serverless services, processing triggers and operational tracking.",
      },
      {
        title: "LRL ingestion workflows",
        href: "/portfolio/lrl-data-ingestion/",
        relevance: "Event-triggered ingestion and layered data transformation.",
      },
    ],
  },
  "software-product-engineering": {
    lead: "Connect a useful user experience with the application services, data and delivery practices behind it. I can contribute across a new product foundation, an existing application's next capability or a focused end-to-end workflow.",
    usefulWhen: [
      "A product idea needs a concrete technical scope and an implementable architecture.",
      "A feature crosses interface, API, account and database boundaries.",
      "An existing application needs clearer structure, automated verification or a safer route to deployment.",
    ],
    discoveryInputs: [
      "Users, core journeys and the business outcome of the product or feature",
      "Existing codebase, integration constraints and account/role requirements",
      "Release scope, acceptance criteria and operational ownership",
    ],
    approach: [
      {
        title: "Define the complete journey",
        description:
          "Map the user goal through interface states, permissions, service behavior and persistent data, including errors and recovery.",
      },
      {
        title: "Deliver a coherent vertical slice",
        description:
          "Implement the connected frontend, backend and data changes rather than leaving an isolated screen or an undocumented API.",
      },
      {
        title: "Verify and prepare operation",
        description:
          "Test the important journeys, document deployment and support considerations, and hand over a clear next-step backlog.",
      },
    ],
    acceptance: [
      "The agreed user journey works across interface, API and persistence boundaries.",
      "Permissions, validation, empty states and error paths have defined and tested behavior.",
      "The application can be built, deployed and maintained through the documented workflow.",
    ],
    handover: [
      "Implemented product or feature scope",
      "Application architecture, contracts and verification evidence",
      "Deployment guidance, operating notes and prioritized follow-up work",
    ],
    outcomeReview:
      "Review completion of the agreed user journeys, reliability of their failure paths and maintainability of the delivered application. Commercial growth or adoption is not inferred from implementation alone.",
    relatedWork: [
      {
        title: "Remote AI Platform",
        href: "/portfolio/remote-ai-platform/",
        relevance:
          "Connected opportunity, collaboration and project workflows.",
      },
      {
        title: "FollowersOnly",
        href: "/portfolio/followers-only/",
        relevance:
          "Membership interfaces, account boundaries and protected-content workflows.",
      },
    ],
  },
  "backend-api-engineering": {
    lead: "Give application consumers a reliable contract with the systems behind them. Backend work combines clear interfaces, data access and integration with validation, authorization and useful operational signals.",
    usefulWhen: [
      "A frontend, partner or internal service needs a dependable API.",
      "Legacy or enterprise systems must exchange information through controlled integration.",
      "Backend behavior needs clearer contracts, validation, permissions or test coverage.",
    ],
    discoveryInputs: [
      "API consumers, request/response examples and integration contracts",
      "Authentication, authorization and data-access requirements",
      "Database dependencies, failure cases and expected service behavior",
    ],
    approach: [
      {
        title: "Agree the service contract",
        description:
          "Define operations, data structures, permission checks, validation rules and the behavior clients should expect when something fails.",
      },
      {
        title: "Implement the service boundary",
        description:
          "Build application logic and integration with a structure that separates transport, business behavior and data access.",
      },
      {
        title: "Verify consumer and operator needs",
        description:
          "Exercise positive and negative API scenarios, confirm useful logging and document versioning and integration expectations.",
      },
    ],
    acceptance: [
      "The agreed contract and important error responses are verified.",
      "Authentication and authorization scenarios enforce the intended boundary.",
      "Consumers have useful integration documentation and operators can diagnose relevant failures.",
    ],
    handover: [
      "API/service implementation and interface documentation",
      "Integration, permission and validation tests",
      "Configuration, logging and operating guidance",
    ],
    outcomeReview:
      "Review contract correctness, integration reliability and the clarity of error behavior. Performance requirements are agreed per operation and tested with representative requests and dependencies.",
    relatedWork: [
      {
        title: "Eightfold–HCM integration",
        href: "/portfolio/api-system-integration/",
        relevance:
          "API middleware, endpoint control and enterprise-system integration.",
      },
      {
        title: "GT Connect modernization",
        href: "/portfolio/healthcare-application-modernization-on-aws/",
        relevance: "Serverless backend services and controlled data access.",
      },
    ],
  },
  "applied-ai-data-applications": {
    lead: "Turn a defined data or knowledge problem into an AI-supported workflow people can evaluate and use. Retrieval, model integration and analytical interfaces need to fit the application’s data, permissions and review requirements.",
    usefulWhen: [
      "Teams need to find and interpret information across documents or internal knowledge.",
      "Analytical users need a more approachable way to ask questions about structured data.",
      "Anomaly detection or model-assisted processing needs to be integrated into an application rather than left as an isolated experiment.",
    ],
    discoveryInputs: [
      "The user task, source data and examples of useful or unacceptable outputs",
      "Data-access restrictions and source-attribution requirements",
      "Evaluation criteria, provider constraints and human-review expectations",
    ],
    approach: [
      {
        title: "Define the decision and evaluation task",
        description:
          "Clarify what the application should help a person do, then establish representative examples and a way to judge relevance and failure.",
      },
      {
        title: "Integrate the data and model workflow",
        description:
          "Build the appropriate retrieval, processing or inference path with application-level data access, observable behavior and understandable outputs.",
      },
      {
        title: "Evaluate with the real use case",
        description:
          "Review useful and problematic outputs, document operational limits and define the role of human judgment in the workflow.",
      },
    ],
    acceptance: [
      "Representative use cases have an agreed evaluation method and recorded results.",
      "Relevant source access, attribution and review controls are part of the application flow.",
      "The delivered workflow communicates errors and limitations in a way users can act on.",
    ],
    handover: [
      "Scoped AI/application integration",
      "Evaluation examples, results and configuration guidance",
      "Data-flow, review and operational-limit documentation",
    ],
    outcomeReview:
      "Assess relevance, source support and task usefulness using agreed examples. Model accuracy, autonomous decision-making and business impact are reported only where the evaluation actually supports them.",
    relatedWork: [
      {
        title: "Engineering knowledge chatbot",
        href: "/portfolio/aws-engineering-knowledge-chatbot/",
        relevance:
          "Document retrieval, semantic search and source-backed answers.",
      },
      {
        title: "Conversational analytics",
        href: "/portfolio/aws-lakehouse-conversational-analytics/",
        relevance: "A natural-language interface to analytical datasets.",
      },
      {
        title: "SignalWatch AI",
        href: "/portfolio/aws-data-anamoly-intelligence-platform/",
        relevance:
          "Statistical and machine-learning-based anomaly exploration.",
      },
    ],
  },
  "multi-cloud-platform-advisory": {
    lead: "Choose platform services with a clear understanding of the workload, operating model and migration cost. AWS is my deepest cloud foundation; broader platform work supports informed comparisons with Google Cloud and Azure options.",
    usefulWhen: [
      "A team must evaluate a target cloud or decide where a service should run.",
      "Applications, data and identity span more than one platform.",
      "A migration proposal needs dependency mapping and realistic sequencing before implementation begins.",
    ],
    discoveryInputs: [
      "Existing services, dependencies, data locations and identity model",
      "Target-platform requirements and organizational constraints",
      "Migration windows, operating responsibilities and success criteria",
    ],
    approach: [
      {
        title: "Map what must be preserved",
        description:
          "Document application behavior, service dependencies and operational requirements before mapping products between cloud platforms.",
      },
      {
        title: "Compare architecture options",
        description:
          "Evaluate runtime, data, identity, networking and delivery implications, including the cost of operating the proposed combination.",
      },
      {
        title: "Sequence the transition",
        description:
          "Define dependencies, validation stages and recovery decisions so migration work can proceed in manageable increments.",
      },
    ],
    acceptance: [
      "The recommendation addresses the agreed workload and operating requirements.",
      "Important platform differences and migration dependencies are documented.",
      "The delivery team has a clear validation sequence and unresolved-decision list.",
    ],
    handover: [
      "Target-platform options and decision matrix",
      "Dependency map and phased migration plan",
      "Identity, data movement and operating-model recommendations",
    ],
    outcomeReview:
      "Evaluate suitability, dependency coverage and transition readiness against the workload. The objective is a defensible platform decision and an executable plan, rather than multi-cloud complexity for its own sake.",
    relatedWork: [
      {
        title: "PLIERA platform",
        href: "/portfolio/pliera-platform/",
        relevance:
          "Google Cloud service placement, data and identity considerations.",
      },
      {
        title: "neoBIM cloud platform",
        href: "/portfolio/neobim-cloud-platform/",
        relevance:
          "Runtime constraints and migration-direction decisions across a platform estate.",
      },
    ],
  },
  "architecture-delivery-review": {
    lead: "Get an evidence-based view of the technical work before the next major commitment. A review should leave the team with clear priorities, traceable findings and a practical way forward.",
    usefulWhen: [
      "An existing architecture or delivery plan needs an independent technical review.",
      "A team is taking over a codebase and needs to understand risk, ownership and dependencies.",
      "Implementation is progressing, but testing, documentation or operational readiness remain unclear.",
    ],
    discoveryInputs: [
      "The question the review must answer and decisions it will inform",
      "Relevant architecture, repository and operational documentation",
      "Known pain points, delivery milestones and access to technical owners",
    ],
    approach: [
      {
        title: "Set the review boundary",
        description:
          "Agree the system areas, evidence sources and decision criteria so the review remains useful and proportionate.",
      },
      {
        title: "Trace the important workflows",
        description:
          "Inspect architecture and implementation together, following data flows, service boundaries, permissions and operational behavior.",
      },
      {
        title: "Turn findings into delivery decisions",
        description:
          "Separate immediate fixes, planned improvements and open questions, with enough context for the team to act.",
      },
    ],
    acceptance: [
      "Findings distinguish observed evidence, assumptions and unresolved questions.",
      "Recommendations identify impact, priority and a concrete next action.",
      "The team can assign ownership and verify completion of the agreed follow-up work.",
    ],
    handover: [
      "Structured technical review and decision summary",
      "Prioritized remediation or implementation backlog",
      "Acceptance criteria, ownership recommendations and handover walkthrough",
    ],
    outcomeReview:
      "Review the usefulness of decisions enabled, critical uncertainties resolved and the team's ability to execute the resulting plan. A review is not presented as a certification that the entire system is risk-free.",
    relatedWork: [
      {
        title: "Professional experience",
        href: "/experience/",
        relevance:
          "Architecture, implementation, integration and delivery context across roles.",
      },
      {
        title: "Platform engineering projects",
        href: "/portfolio/",
        relevance:
          "Examples of service boundaries, data systems and complete application workflows.",
      },
    ],
  },
};
