/** Original engineering analysis; primary references reviewed 4 December 2026. */
export interface EngineeringInsight {
  slug: string;
  title: string;
  summary: string;
  published: string;
  kind: string;
  category: string;
  sections: { title: string; paragraphs: string[]; items: string[] }[];
  references: { title: string; url: string }[];
  related: { label: string; href: string }[];
}
export const insights: EngineeringInsight[] = [
  {
    slug: "metadata-driven-pipelines",
    category: "Data Engineering",
    title: "Metadata-driven pipelines need a control plane",
    summary:
      "Reusable processing is valuable only when configuration, execution state and recovery remain explicit.",
    published: "2026-12-04",
    kind: "Engineering note · design guidance",
    sections: [
      {
        title: "The problem: reuse can hide responsibility",
        paragraphs: [
          "A metadata-driven pipeline promises to replace many similar jobs with a reusable engine and configuration records. That is useful when sources share a stable processing pattern. It becomes risky when metadata quietly turns into an unrestricted programming language: table names, predicates, retention rules and destinations then control behavior without the review discipline applied to ordinary code. My design starting point is to treat metadata as a versioned contract, with an owner and an explicitly supported vocabulary.",
        ],
        items: [],
      },
      {
        title: "Constraints before configuration",
        paragraphs: [
          "Identify what must vary and what must remain invariant. A source location or mapping can be configurable; authorization, validation requirements and the rule that purge follows successful archival should remain enforced by the engine. Validate identifiers against an allowlist, resolve secrets outside metadata and reject unsupported schema versions before starting expensive processing. Keep the approved configuration revision with the execution record so an operator can reconstruct why a particular run behaved differently from yesterday’s run.",
        ],
        items: [],
      },
      {
        title: "Design alternatives and execution identity",
        paragraphs: [
          "A single generic job minimizes duplication but can accumulate conditional branches that nobody can safely change. Separate jobs isolate behavior but duplicate fixes. A practical middle ground is a small set of typed pipeline patterns sharing validated libraries. Give each run an identity combining the dataset, configuration revision and intended processing interval. Distinguish an attempted execution from the logical batch: two retries may be attempts to complete the same business unit, not permission to append its rows twice.",
        ],
        items: [],
      },
      {
        title: "Failure handling is a data contract",
        paragraphs: [
          "A failure after output is written but before completion is recorded is more interesting than a clean failure before processing. Define whether a retry overwrites a partition, merges by a stable key or resumes staged output. Glue job bookmarks track supported source-processing state; they do not replace a target-side duplicate-handling strategy. A reset or replay therefore needs an explicit output policy. For archival workflows, keep destructive source actions behind reconciled output and a separately recorded decision.",
        ],
        items: [],
      },
      {
        title: "Operations and evidence",
        paragraphs: [
          "Log the run identity, source interval, row counts, validation outcome and configuration revision, while keeping credentials and sensitive payloads out of logs. Alerts should identify the failed stage and permitted recovery action. A green orchestration run is insufficient if required tables were skipped or validation was disabled. Review completeness at the dataset level and retain enough execution history to explain both successful delivery and deliberate non-delivery. This also makes performance comparisons meaningful across equivalent work.",
          "Change review should include an example configuration diff and its expected execution difference. If a new flag changes both validation and retention, separate those decisions so approval remains understandable. Keep a small fixture dataset for each supported pattern, and replay it after engine changes. The value of metadata is controlled reuse: adding a source should require less repeated code without reducing scrutiny of a consequential data operation.",
        ],
        items: [],
      },
      {
        title: "A practical review checklist",
        paragraphs: [],
        items: [
          "Can an unsupported configuration change fail before any data is written?",
          "Can the same logical batch run twice without duplicating target records?",
          "Can an operator identify exactly which validation authorized a purge?",
          "Are replay behavior, configuration rollback and ownership documented together?",
        ],
      },
    ],
    references: [
      {
        title: "AWS Glue job parameters",
        url: "https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-glue-arguments.html",
      },
      {
        title: "AWS Glue job bookmarks",
        url: "https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html",
      },
    ],
    related: [
      {
        label: "Enterprise archival case study",
        href: "/portfolio/inhouse-cloud-archival-solution/",
      },
      {
        label: "Archival architecture dossier",
        href: "/architecture/enterprise-archival-platform/",
      },
    ],
  },
  {
    slug: "serverless-or-containers",
    category: "System Design",
    title: "Choose a runtime from the workload boundary",
    summary:
      "Serverless and containers are operational choices, not competing badges of architectural maturity.",
    published: "2026-12-04",
    kind: "Engineering note · design guidance",
    sections: [
      {
        title: "The problem: packaging is not an operating model",
        paragraphs: [
          "A workload is not serverless merely because its deployment artifact is small, and a container is not automatically suitable for a persistent service. Start with the unit of work: an HTTP request, scheduled transformation, queue message, modeling task or continuously connected process. Then identify its duration, memory profile, startup behavior, dependencies and concurrency. The runtime decision should follow those constraints. Selecting the platform first often pushes application complexity into retries, workarounds and unexpected resource consumption.",
        ],
        items: [],
      },
      {
        title: "Make constraints observable",
        paragraphs: [
          "Build a small representative execution before estimating the entire system. Include the native library, realistic input size and network path that are most likely to dominate behavior. Inspect initialization separately from steady processing. Keep quotas and account capacity in the evaluation rather than assuming development results scale without a limit. AWS documents Lambda execution-environment behavior and service quotas; those are moving product constraints, so verify the relevant runtime mode rather than memorizing one historic limit.",
        ],
        items: [],
      },
      {
        title: "Compare complete alternatives",
        paragraphs: [
          "An event-driven function can be a good fit for bounded work with a clear trigger and limited local state. A managed container service can better accommodate a custom runtime, native dependencies or service process. A worker container can separate long processing from a responsive API. These are not mutually exclusive architectures. A small ingress function can validate a request and enqueue work for a different runtime. The additional queue, status model and operating responsibility must be justified by the workload.",
        ],
        items: [],
      },
      {
        title: "Failure scenarios change the decision",
        paragraphs: [
          "Consider a dependency that responds slowly, an input that exhausts memory and a deployment that passes startup but fails its first real request. Bound concurrency at the scarce downstream resource instead of allowing compute scaling to overwhelm the database. Make timeouts consistent across clients, proxies and workers. For container services, define startup and health behavior in the deployment contract; a running process alone says little about its ability to serve. For functions, treat retries and repeated delivery as application concerns.",
        ],
        items: [],
      },
      {
        title: "Cost and handover belong in the same comparison",
        paragraphs: [
          "Compare the cost of the full path: execution, idle capacity, storage, network traffic, queues, observability and support effort. Short bursts and predictable sustained processing may favor different choices, but neither proves a saving without measurement. Record the expected traffic shape, capacity assumptions and the point where you would revisit the decision. Include deployment, rollback, patching and incident ownership in the handover. The right runtime is one the team can operate within its actual constraints, not just demonstrate locally.",
          "Preserve a portable business boundary even when the deployment is platform-specific. Keep request validation, domain processing and persistence contracts distinguishable from the invocation adapter. This does not make migration free, but it makes the reasons for coupling visible. A runtime review should produce a decision record with evidence, rejected alternatives and a revisit condition, rather than a diagram that simply labels one component serverless.",
        ],
        items: [],
      },
      {
        title: "A practical review checklist",
        paragraphs: [],
        items: [
          "Have native dependencies and representative input sizes been exercised?",
          "Where is concurrency bounded before the database becomes the bottleneck?",
          "Can a failed deployment be identified and rolled back without guessing?",
          "What measured change would make the alternative runtime preferable?",
        ],
      },
    ],
    references: [
      {
        title: "AWS Lambda quotas",
        url: "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html",
      },
      {
        title: "Lambda execution environment lifecycle",
        url: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
      },
      {
        title: "Amazon ECS task definition parameters",
        url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html",
      },
    ],
    related: [
      {
        label: "neoBIM platform case study",
        href: "/portfolio/neobim-cloud-platform/",
      },
      {
        label: "Healthcare serverless modernization",
        href: "/portfolio/healthcare-application-modernization-on-aws/",
      },
    ],
  },
  {
    slug: "tenant-boundaries",
    category: "Backend Architecture",
    title: "Tenant isolation must survive every boundary",
    summary:
      "An authenticated user is only the beginning of authorization across data, jobs, files and caches.",
    published: "2026-12-04",
    kind: "Engineering note · design guidance",
    sections: [
      {
        title: "The problem: login does not identify every allowed resource",
        paragraphs: [
          "A valid session tells the application who is making a request. It does not automatically establish which organization’s project, file or background job that person may access. In a shared platform, tenant context must accompany the resource decision. A tenant identifier supplied by a browser is a requested scope, not an authority. Resolve current membership and permissions on the server, then apply them to the object being read or changed. Keep this rule consistent across ordinary and administrative interfaces.",
        ],
        items: [],
      },
      {
        title: "Model isolation before selecting the database pattern",
        paragraphs: [
          "List the boundaries that matter: organization membership, project collaboration, support access, public content and explicitly shared resources. Then compare pooled tables, separate schemas or isolated databases against those requirements. Stronger physical separation can simplify some failure boundaries while increasing provisioning, migrations and operational cost. Pooled storage can be appropriate when tenant ownership is explicit and consistently enforced. The decision should describe both the isolation mechanism and the privileged paths capable of bypassing it.",
        ],
        items: [],
      },
      {
        title: "Defense in depth needs a realistic test identity",
        paragraphs: [
          "Application checks provide useful context, while database row policies can add another enforcement layer. PostgreSQL documents default-deny behavior for enabled row security without an applicable policy, but also documents owner and privileged-role exceptions. Test using the actual application role and connection behavior, not an unrestricted development account. Review insert and update checks separately from reads. When connection pools carry session context, prove that the previous request’s tenant identity cannot survive into the next request.",
        ],
        items: [],
      },
      {
        title: "Background jobs and caches are authorization surfaces",
        paragraphs: [
          "A correctly filtered API can still leak data through a cache keyed only by object ID or a worker that trusts a submitted tenant field. Scope cache keys and storage paths deliberately, and have workers resolve authorized resources through the same domain rules as requests. Decide when membership is checked: at scheduling, execution and download may all matter. Revoked access should not remain valid merely because an export or generated document was prepared earlier. Logs need enough context for investigation without becoming another ungoverned copy of tenant data.",
        ],
        items: [],
      },
      {
        title: "Operational access needs an explicit boundary",
        paragraphs: [
          "Support and administration are often where an otherwise careful design becomes vague. Define who may cross tenant boundaries, for which action and with what audit trail. A staff subdomain or hidden menu is not authorization. Prefer scoped support operations over an unrestricted impersonation shortcut, and make exceptional access visible to the responsible organization where appropriate. In the inspected Remote AI Platform source, staff authorization and confirmed assistant writes are useful examples of boundaries to review; this note does not certify every product path as isolated.",
          "Build negative tests around transitions, not only static access. Change a collaborator’s membership while an export is queued, rotate a session and retry an old download, then inspect the resulting audit record. Include public sharing as an explicit exception with its own lifetime and revocation behavior. Otherwise a helpful sharing feature can silently create a second authorization model that nobody reviews alongside the primary one.",
        ],
        items: [],
      },
      {
        title: "A practical review checklist",
        paragraphs: [],
        items: [
          "Can a member retrieve another tenant’s object by changing its identifier?",
          "Do worker retries, exports and cached responses preserve the same access boundary?",
          "Are privileged database roles and support actions tested separately?",
          "Does removing membership block future retrieval of previously generated files?",
        ],
      },
    ],
    references: [
      {
        title: "PostgreSQL row security policies",
        url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html",
      },
      {
        title: "AWS SaaS tenant isolation",
        url: "https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html",
      },
      {
        title: "AWS SaaS identity and access management",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/identity-and-access-management.html",
      },
    ],
    related: [
      {
        label: "Remote AI Platform product dossier",
        href: "/ventures/remote-ai-platform/",
      },
      {
        label: "PLIERA application and data platform",
        href: "/portfolio/pliera-platform/",
      },
    ],
  },
  {
    slug: "migration-cutover",
    category: "Cloud Migration",
    title: "A migration needs an acceptance boundary before a cutover date",
    summary:
      "Data movement, application compatibility and recovery must be judged as one change.",
    published: "2026-12-04",
    kind: "Engineering note · design guidance",
    sections: [
      {
        title: "The problem: completion is not acceptance",
        paragraphs: [
          "A migration job can finish successfully while the consuming application is still wrong. Record counts may match even when timestamps change meaning, missing relationships break a workflow or a previously optional field becomes mandatory. Define acceptance before choosing the cutover date: which business operations must work, which data comparisons matter and who can approve the result. Treat technical completion, business validation and operational readiness as separate checkpoints that must agree before the old path is retired.",
        ],
        items: [],
      },
      {
        title: "Constraints and the write authority",
        paragraphs: [
          "Identify who can write during each stage. A frozen source simplifies comparison but may require unacceptable downtime. Continuous replication reduces the final movement window but introduces lag, conflict and ordering concerns. If both systems accept independent writes, explain how conflicts will be resolved before enabling that mode. Make the authoritative system explicit in application configuration and runbooks. A rollback is much harder once the destination has accepted new transactions that the source cannot understand or safely receive.",
        ],
        items: [],
      },
      {
        title: "Compare migration strategies against the same tests",
        paragraphs: [
          "A single switch can be reasonable for a bounded dataset and a short maintenance window. A staged approach may move readers, tenants or functional slices incrementally, but adds compatibility work while both paths exist. Rehearse either strategy on representative data, including large tables, unusual encodings, nulls and late changes. Compare stable keys, aggregates and business invariants rather than relying on one global count. AWS DMS offers validation capabilities, but their scope and limitations still need alignment with the particular source and target.",
        ],
        items: [],
      },
      {
        title: "Failure and recovery need a decision clock",
        paragraphs: [
          "Define the signals that stop cutover: unresolved reconciliation failures, excessive replication lag, failed user journeys or missing operational ownership. Record the last reversible point and the time needed to return traffic safely. A recovery plan should name the image, schema compatibility and data position being restored, not simply say restore backup. Test how scheduled jobs and external callbacks behave while routing changes. Prevent both environments from independently running destructive maintenance or sending duplicate notifications during the transition.",
        ],
        items: [],
      },
      {
        title: "Operate the transition, not just the new system",
        paragraphs: [
          "Keep a timestamped cutover record with validation evidence, configuration changes, decisions and owners. Observe the business path as well as infrastructure health: a responsive API can still write to the wrong database or omit a dependent worker. After the first successful hour, continue checking reconciliation and delayed tasks through a representative operating cycle. Retire the source only after retention and recovery obligations are satisfied. In archival work, apply the same discipline to purge: a successful copy alone does not authorize irreversible deletion.",
          "Preserve the rehearsal artifacts as part of the release evidence: the source snapshot, transformation revision, comparison queries and observed duration. Update the runbook when rehearsal reveals a manual dependency instead of relying on the same operator to remember it during cutover. The final approval should identify remaining exceptions and their owner. A known, bounded exception is more actionable than a broad claim that the migration was fully validated.",
        ],
        items: [],
      },
      {
        title: "A practical review checklist",
        paragraphs: [],
        items: [
          "Who signs off the business checks, and what evidence do they receive?",
          "Which system is allowed to write at every point in the transition?",
          "What is the last safe rollback point after destination writes begin?",
          "Can background work and external callbacks be replayed without duplication?",
        ],
      },
    ],
    references: [
      {
        title: "AWS DMS data validation",
        url: "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html",
      },
      {
        title: "AWS DMS validation task settings",
        url: "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.CustomizingTasks.TaskSettings.DataValidation.html",
      },
    ],
    related: [
      {
        label: "Historical data migration case study",
        href: "/portfolio/history-data-migration/",
      },
      {
        label: "Database archival case study",
        href: "/portfolio/database-archival-solution/",
      },
    ],
  },
];
