# Portfolio route inventory

Phase 0 baseline: 126 generated HTML outputs: 63 English and 63 German, including error pages. Every current output received HTTP 200 on the deployed portfolio and matched local baseline SHA-256. A successful response for an error-page URL is expected; unknown-path behavior is tested separately.

Preserve every destination and redirect below. No new slug may silently replace a historical route.

| Route | Template / content owner | Live baseline |
|---|---|---|
| `/` | `src/pages//index.astro` | 200; bytes match |
| `/404.html` | `src/pages/404.astro` | 200; bytes match |
| `/about/` | `src/pages/about.astro` | 200; bytes match |
| `/architecture/` | `src/pages/architecture/index.astro` | 200; bytes match |
| `/architecture/enterprise-api-integration/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/architecture/enterprise-archival-platform/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/architecture/multi-account-landing-zone/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/architecture/remote-ai-workspace/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/architecture/resilient-serverless-ingestion/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/certifications/` | `src/pages/certifications.astro` | 200; bytes match |
| `/contact/` | `src/pages/contact.astro` | 200; bytes match |
| `/creative/` | `src/pages/creative.astro` | 200; bytes match |
| `/de/` | `src/pages//index.astro` | 200; bytes match |
| `/de/404.html` | `src/pages/404.astro` | 200; bytes match |
| `/de/about/` | `src/pages/about.astro` | 200; bytes match |
| `/de/architecture/` | `src/pages/architecture/index.astro` | 200; bytes match |
| `/de/architecture/enterprise-api-integration/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/de/architecture/enterprise-archival-platform/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/de/architecture/multi-account-landing-zone/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/de/architecture/remote-ai-workspace/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/de/architecture/resilient-serverless-ingestion/` | `src/pages/architecture/[slug].astro` | 200; bytes match |
| `/de/certifications/` | `src/pages/certifications.astro` | 200; bytes match |
| `/de/contact/` | `src/pages/contact.astro` | 200; bytes match |
| `/de/creative/` | `src/pages/creative.astro` | 200; bytes match |
| `/de/documents/` | `src/pages/documents.astro` | 200; bytes match |
| `/de/education/` | `src/pages/education.astro` | 200; bytes match |
| `/de/experience/` | `src/pages/experience.astro` | 200; bytes match |
| `/de/insights/` | `src/pages/insights/index.astro` | 200; bytes match |
| `/de/insights/metadata-driven-pipelines/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/de/insights/migration-cutover/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/de/insights/serverless-or-containers/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/de/insights/tenant-boundaries/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/de/products/` | `src/pages/products/index.astro` | 200; bytes match |
| `/de/products/meet-date-party/` | `src/pages/products/[slug].astro` | 200; bytes match |
| `/de/products/remote-ai-platform/` | `src/pages/products/[slug].astro` | 200; bytes match |
| `/de/projects/` | `src/pages/projects/index.astro` | 200; bytes match |
| `/de/projects/api-system-integration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-data-anamoly-intelligence-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-engineering-knowledge-chatbot/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-flat-file-archival-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-lakehouse-conversational-analytics/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-multidb-archival-governance-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/aws-rdbms-archival-governance-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/ciam-data-ingestion/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/csv-to-api-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/data-extract-report-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/database-archival-solution/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/followers-only/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/healthcare-application-modernization-on-aws/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/healthscore-card/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/history-data-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/inhouse-cloud-archival-solution/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/lrl-data-ingestion/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/neobim-cloud-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/pliera-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/projects/remote-ai-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/de/resume/` | `src/pages/resume.astro` | 200; bytes match |
| `/de/resume/architecture/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/de/resume/ats/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/de/resume/data/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/de/resume/software/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/de/search/` | `src/pages/search.astro` | 200; bytes match |
| `/de/services/` | `src/pages/services/index.astro` | 200; bytes match |
| `/de/services/applied-ai-data-applications/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/architecture-delivery-review/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/backend-api-engineering/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/cloud-architecture-design/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/cloud-cost-optimization/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/cloud-data-security-and-governance/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/cloud-infrastructure-automation/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/data-engineering-warehousing/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/multi-cloud-platform-advisory/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/real-time-data-processing/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/services/software-product-engineering/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/de/skills/` | `src/pages/skills.astro` | 200; bytes match |
| `/documents/` | `src/pages/documents.astro` | 200; bytes match |
| `/education/` | `src/pages/education.astro` | 200; bytes match |
| `/experience/` | `src/pages/experience.astro` | 200; bytes match |
| `/insights/` | `src/pages/insights/index.astro` | 200; bytes match |
| `/insights/metadata-driven-pipelines/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/insights/migration-cutover/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/insights/serverless-or-containers/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/insights/tenant-boundaries/` | `src/pages/insights/[slug].astro` | 200; bytes match |
| `/products/` | `src/pages/products/index.astro` | 200; bytes match |
| `/products/meet-date-party/` | `src/pages/products/[slug].astro` | 200; bytes match |
| `/products/remote-ai-platform/` | `src/pages/products/[slug].astro` | 200; bytes match |
| `/projects/` | `src/pages/projects/index.astro` | 200; bytes match |
| `/projects/api-system-integration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-data-anamoly-intelligence-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-engineering-knowledge-chatbot/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-flat-file-archival-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-lakehouse-conversational-analytics/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-multidb-archival-governance-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/aws-rdbms-archival-governance-lakehouse/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/ciam-data-ingestion/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/csv-to-api-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/data-extract-report-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/database-archival-solution/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/followers-only/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/healthcare-application-modernization-on-aws/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/healthscore-card/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/history-data-migration/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/inhouse-cloud-archival-solution/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/lrl-data-ingestion/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/neobim-cloud-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/pliera-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/projects/remote-ai-platform/` | `src/pages/projects/[slug].astro` | 200; bytes match |
| `/resume/` | `src/pages/resume.astro` | 200; bytes match |
| `/resume/architecture/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/resume/ats/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/resume/data/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/resume/software/` | `src/pages/resume/[slug].astro` | 200; bytes match |
| `/search/` | `src/pages/search.astro` | 200; bytes match |
| `/services/` | `src/pages/services/index.astro` | 200; bytes match |
| `/services/applied-ai-data-applications/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/architecture-delivery-review/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/backend-api-engineering/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/cloud-architecture-design/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/cloud-cost-optimization/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/cloud-data-security-and-governance/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/cloud-infrastructure-automation/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/data-engineering-warehousing/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/multi-cloud-platform-advisory/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/real-time-data-processing/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/services/software-product-engineering/` | `src/pages/services/[slug].astro` | 200; bytes match |
| `/skills/` | `src/pages/skills.astro` | 200; bytes match |

## Legacy migration map

| Historical URL | Preserved destination | Status |
|---|---|---|
| `/index.html` | `/` | 301 |
| `/about-cloud.html` | `/about/` | 301 |
| `/resume-cloud.html` | `/resume/` | 301 |
| `/portfolio-cloud.html` | `/projects/` | 301 |
| `/contact.html` | `/contact/` | 301 |
| `/services-cloud.html` | `/services/` | 301 |
| `/about-creative.html` | `/creative/` | 301 |
| `/resume-creative.html` | `/resume/` | 301 |
| `/portfolio-creative.html` | `/creative/` | 301 |
| `/services-creative.html` | `/creative/` | 301 |
| `/starter-page.html` | `/` | 301 |
| `/portfolio-details.html` | `/projects/` | 301 |
| `/service-details.html` | `/services/` | 301 |
| `/portfolio-details-inhouse-cloud-archival-solution.html` | `/projects/inhouse-cloud-archival-solution/` | 301 |
| `/portfolio-details-api-system-integration.html` | `/projects/api-system-integration/` | 301 |
| `/portfolio-details-data-extract-report-migration.html` | `/projects/data-extract-report-migration/` | 301 |
| `/portfolio-details-csv-to-api-migration.html` | `/projects/csv-to-api-migration/` | 301 |
| `/portfolio-details-ciam-data-Ingestion.html` | `/projects/ciam-data-ingestion/` | 301 |
| `/portfolio-details-healthscore-card.html` | `/projects/healthscore-card/` | 301 |
| `/portfolio-details-healthcare-application-modernization-on-aws.html` | `/projects/healthcare-application-modernization-on-aws/` | 301 |
| `/portfolio-details-LRL-data-ingestion.html` | `/projects/lrl-data-ingestion/` | 301 |
| `/portfolio-details-database-archival-solution.html` | `/projects/database-archival-solution/` | 301 |
| `/portfolio-details-history-data-migration.html` | `/projects/history-data-migration/` | 301 |
| `/portfolio-details-aws-rdbms-archival-governance-lakehouse.html` | `/projects/aws-rdbms-archival-governance-lakehouse/` | 301 |
| `/portfolio-details-aws-flat-file-archival-lakehouse.html` | `/projects/aws-flat-file-archival-lakehouse/` | 301 |
| `/portfolio-details-aws-multidb-archival-governance-lakehouse.html` | `/projects/aws-multidb-archival-governance-lakehouse/` | 301 |
| `/portfolio-details-aws-lakehouse-conversational-analytics.html` | `/projects/aws-lakehouse-conversational-analytics/` | 301 |
| `/portfolio-details-aws-engineering-knowledge-chatbot.html` | `/projects/aws-engineering-knowledge-chatbot/` | 301 |
| `/portfolio-details-aws-data-anamoly-intelligence-platform.html` | `/projects/aws-data-anamoly-intelligence-platform/` | 301 |
| `/service-details-aws-cloud-architecture-design.html` | `/services/cloud-architecture-design/` | 301 |
| `/service-details-aws-cloud-cost-optimization.html` | `/services/cloud-cost-optimization/` | 301 |
| `/service-details-aws-cloud-data-security-and-governance.html` | `/services/cloud-data-security-and-governance/` | 301 |
| `/service-details-aws-cloud-infrastructure-automation.html` | `/services/cloud-infrastructure-automation/` | 301 |
| `/service-details-aws-data-engineering-warehousing.html` | `/services/data-engineering-warehousing/` | 301 |
| `/service-details-aws-real-time-data-processing.html` | `/services/real-time-data-processing/` | 301 |
