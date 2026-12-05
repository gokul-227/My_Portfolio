> Historical Phase 1 snapshot from 19 November. The user authorized the redesigned two-site release and CI/CD on 23 November 2026; see the current repository README.

# Content audit and implementation decisions

## User decisions incorporated

The user directed inspection of `/Users/gokulr/Gokul/Gokul_Portfolio`, explicitly asked to include eClerx, Aligned Automation and IPrimed, and selected `Resume_Gokul.pdf` for download. Those decisions supersede the initial recommendation to download the newest data-engineering PDF.

The public download is a byte-for-byte copy of `../Resume /Resume/Resume_Gokul.pdf`, renamed `Gokul-Raja-Resume.pdf`. Original PDFs, DOCX files, cover letters and lock files were not modified. Only that one approved PDF enters the public build.

## Identity and positioning

Name Gokul Raja comes from supplied resumes. Current public LinkedIn About/headline and November resumes agree on Berlin, public email `contact@gokul-raja.com` (the only address; forwarded to the owner), phone `+49 152 58450297`, GitHub `gokul-227`, LinkedIn `/in/gokul-07`, and cloud/data/backend positioning. Older phone numbers and the old GitHub account link were replaced accordingly.

Professional copy was rewritten for readability while preserving the source themes: cloud architecture, data engineering, serverless systems, backend APIs, modernization, data quality, governance, automation and delivery ownership. The site avoids conflicting aggregate experience totals and legal work-eligibility claims. The user-selected PDF retains its original wording, including 8+ years and EU Blue Card. No credential, job, result or qualification was invented.

Only public-facing LinkedIn profile information was used. No messages, profile edits, account-setting changes, cookies or credentials were collected. The rendered profile inspected did not expose Experience/Education/Certification entries, so those were not claimed to be LinkedIn-verified.

## Employment history

To retain all separately requested employers without inventing dates, the website uses the source repository's six individual entries:

| Organization | Role | Dates shown |
| --- | --- | --- |
| NatWest Group, payroll MaxCurve | AWS Data Engineer | Apr 2025–Mar 2026 |
| eClerx | Process Manager | Oct 2024–Apr 2025 |
| Aligned Automation | Solutions Engineer | Aug 2022–Mar 2023 |
| Infosys | Associate Business Analyst | Oct 2021–Aug 2022 |
| IBM, payroll Artech Infosystems | Application Developer | Dec 2019–Oct 2021 |
| IPrimed Education Solutions | Software Engineer Intern | Dec 2018–Dec 2019 |

Source responsibilities, technologies and project summaries are retained. Malformed source HTML caused one date field to absorb nested paragraphs during initial extraction; it was corrected and the six dates were checked. No unsupported dates were created to fill gaps.

**Remaining content review:** the approved downloadable resume instead consolidates roles into NatWest Mar 2024–Mar 2026, Infosys Oct 2021–Mar 2024, IBM Apr 2019–Oct 2021 and internship Apr 2018–Apr 2019, and attributes some projects differently. The user asked to include the omitted employers but did not supply corrected dates. The site and PDF therefore intentionally preserve their respective source histories; public-release approval should account for this mismatch. Do not silently merge overlapping histories or rewrite the approved PDF.

Education uses the selected resume: B.Tech in Information Technology, Anna University, July 2015–April 2019. The older HTML names Adhiyamaan College and a June start date. No college/university affiliation was inferred. English and German B1 labels come from the supplied resume.

## Project coverage

All 16 actual projects are represented as cards and individual case-study routes. Content comes from the Mac deployment-source folder, with legacy filename provenance retained in src/data/projects.json. Sections include supported overviews, descriptions, features, technologies, architecture, workflow, responsibilities, challenges/solutions and impact. Original future-enhancement lists are explicitly labelled future directions. Shell deployment commands/project trees were omitted from portfolio presentation, not relabelled as personal achievements.

| Project | Source file |
| --- | --- |
| Enterprise Cloud Data Archival Platform | portfolio-details-inhouse-cloud-archival-solution.html |
| Eightfold – HCM & Taleo Integration | portfolio-details-api-system-integration.html |
| HCM Data Extract & Report – Taleo Migration | portfolio-details-data-extract-report-migration.html |
| Taleo New Hire – HCM Migration | portfolio-details-csv-to-api-migration.html |
| CIAM – Customer Analytics Dashboard | portfolio-details-ciam-data-Ingestion.html |
| HealthScore Card | portfolio-details-healthscore-card.html |
| GT Connect healthcare modernization | portfolio-details-healthcare-application-modernization-on-aws.html |
| Multi Source / LRL Data Ingestion | portfolio-details-LRL-data-ingestion.html |
| Enterprise Database Archival System | portfolio-details-database-archival-solution.html |
| Mainframe to Cloud Data Migration | portfolio-details-history-data-migration.html |
| Database Archival Lakehouse / Archive-IO | portfolio-details-aws-rdbms-archival-governance-lakehouse.html |
| Flat File Archival Platform | portfolio-details-aws-flat-file-archival-lakehouse.html |
| Multi-Database Archival System / ArchiveLake | portfolio-details-aws-multidb-archival-governance-lakehouse.html |
| Conversational Analytics / LakeChat AI | portfolio-details-aws-lakehouse-conversational-analytics.html |
| Engineering Knowledge Chatbot / EngineerGPT | portfolio-details-aws-engineering-knowledge-chatbot.html |
| SignalWatch AI | portfolio-details-aws-data-anamoly-intelligence-platform.html |

Existing diagrams and public profile imagery were optimized to WebP. Diagram links open their full-sized optimized versions. No screenshots, live demos, project outcomes or code links were invented. Corporate project code remains confidential. Existing numerical outcome claims are preserved as supplied professional statements; they are not independently benchmarked results.

Unauthenticated GitHub checks returned 404 for five personal-project source URLs. Authenticated read-only repository metadata confirmed those five repositories are private, not missing. Their case studies identify private source code and omit a misleading public source button. Lakehouse Conversational Analytics is public and retains its valid GitHub link. Repository visibility was not changed.

## Skills, certifications and services

Skills are grouped by real source categories: programming/data processing; cloud/serverless; data platforms; databases/analytics; backend/integration; DevOps/reliability; security/governance; architecture/delivery; additional cloud platforms; applied AI. Data/AI additions such as Pandas, NumPy, Scikit-learn, Matplotlib and Seaborn come from today's supplied resume; Azure/GCP skills come from Resume_Gokul. No invented proficiency percentages are used.

The four AWS certification labels in the original HTML remain under 'AWS certifications listed in my portfolio', without credential dates, logos implying validation, or made-up certificate links. The page states that verification links/dates are unavailable. Owner confirmation of exact credential names/status is still useful before public release.

All six substantive cloud/data services are retained with detail routes: cloud architecture, cost optimization, security/governance, infrastructure automation, data engineering/warehousing and real-time processing. A secondary creative route preserves actual video/design/branding/content service descriptions and named tools. Creative template gallery entries (App 1, Product 1, etc.) and Brandon Johnson's template resume were excluded.

## Deliberate exclusions

- Generic/template testimonials and unverified client recommendations.
- Arbitrary skill percentages and unsupported counters.
- Dummy social links and fake activity.
- Placeholder creative projects, lorem ipsum, unrelated template education/employment.
- Old duplicate contact details and unsupported legal eligibility wording.
- Private cover letters, Word drafts, lock files and deployment debug logs.
- PHP scripts and the unverified live form-delivery flow; contact uses working email/phone/social actions instead.

No meaningful professional project was dropped. Legacy cloud, creative, project and service URLs map to appropriate rebuilt content through 35 Firebase redirects.
