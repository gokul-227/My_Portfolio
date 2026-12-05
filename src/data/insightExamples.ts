/** Illustrative review examples, not claims of deployed customer code. */
export const insightExamples: Record<
  string,
  { language: string; code: string }
> = {
  "metadata-driven-pipelines": {
    language: "JSON",
    code: JSON.stringify(
      {
        schemaVersion: 1,
        dataset: "approved_dataset",
        configurationRevision: "reviewed-revision",
        processingInterval: "2026-12-01",
        runId: "stable-logical-batch-key",
        acceptance: ["row-count", "reconciliation", "authorized-retrieval"],
      },
      null,
      2,
    ),
  },
  "serverless-or-containers": {
    language: "text",
    code: "Workload → Runtime constraints → Candidate services\nEvaluate: execution duration, native libraries, concurrency\nRecord: state ownership, retries, deployment and rollback\nValidate: representative workload + recovery behavior",
  },
  "tenant-boundaries": {
    language: "SQL",
    code: "-- Tenant identity comes from the authenticated server context.\nSELECT id, title FROM projects\nWHERE tenant_id = :authorized_tenant_id\n  AND id = :requested_project_id;\n-- Apply equivalent scoping to writes, jobs and attachments.",
  },
  "migration-cutover": {
    language: "text",
    code: "Extract → Validate → Reconcile → Retrieve → Accept\nIf validation fails: retain source + record exception\nIf acceptance succeeds: apply approved retention policy\nRollback requires a tested recovery path and named owner",
  },
};
