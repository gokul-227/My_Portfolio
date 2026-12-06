# Page templates


## src/pages/404.astro

Components: Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro

Layout titles: Page Not Found · Let’s get you back on track. · This page may have moved. Explore my profile or project collection to find what you need.

## src/pages/about.astro

Components: FeedCard: ../components/FeedCard.astro; ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; CapabilityPanel: ../components/CapabilityPanel.astro

Layout titles: About & Professional Profile · Gokul Raja connects software and cloud architecture with implementation: enterprise integration, governed data platforms, reliable delivery and independent product engineering. Based in Berlin; engineering experience since 2018. · System-level thinking. Hands-on engineering. · My engineering philosophy · The architecture lens I bring · How my engineering scope has evolved · What I bring to a team · Enterprise work across industries · Career highlights · Organizations in my career · When the challenge crosses system boundaries. · How I approach engineering · Beyond a single engineering discipline

## src/pages/architecture/[slug].astro

Components: Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; ArchitectureFigure: ../../components/ArchitectureFigure.astro; cases: ../../data/architecture.json

Layout titles: System boundaries and data flow

## src/pages/architecture/index.astro

Components: Layout: ../../layouts/Layout.astro; ArchitectureFigure: ../../components/ArchitectureFigure.astro; PageHeading: ../../components/PageHeading.astro; cases: ../../data/architecture.json

Layout titles: Architecture & Engineering · Architecture decisions, system boundaries and operational trade-offs: professional case representations, repository-backed products and clearly labelled reference designs. · Architecture, System Design & Engineering Decisions · Architecture decisions, system boundaries and operational trade-offs: professional case representations, repository-backed products and clearly labelled reference designs.

## src/pages/certifications.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; TechnologyLogo: ../components/TechnologyLogo.astro

Layout titles: Certifications · Original AWS and Microsoft Azure certification records for Gokul Raja, including issue dates and certificate validity. · Certifications, with the original records. · A foundation in cloud architecture, data engineering, application development and Azure AI. Open the original certificate to inspect the credential and its dates. · Credential verification · Credentials in context · Cloud and AI learning in practice

## src/pages/contact.astro

Components: { contactBriefs, contactFormsEnabled }: ../data/contactBriefs; ContactForm: ../components/ContactForm.astro; ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; Icon: ../components/Icon.astro; { profile }: ../data/profile; { contactChannels }: ../data/contactChannels

Layout titles: Contact & Book a Call · Book a 30-minute conversation with Gokul Raja about senior engineering opportunities, cloud architecture, data platforms or a consulting project. Connect through email, LinkedIn, Slack, Microsoft Teams requests, Upwork or Fiverr. · A strong platform starts with a clear conversation. · Hiring for a senior engineering role, planning a data platform or modernizing a cloud application? Let’s discuss the problem, the priorities and where I can contribute. · Based in Berlin. Ready for a substantive engineering conversation. · Two ways I can contribute · What we can cover in the first conversation · Connect directly · Review my work first · Recruitment verification

## src/pages/creative.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; Icon: ../components/Icon.astro; { creative, profile }: ../data/profile; { creativeWorkPackages }: ../data/pageGuides

Layout titles: Creative, Video Editing & Digital Design Services · Video editing, photography post-production, graphic design, visual identity and social-content services, with clear briefs, review stages and deliverable handover. · A clear message deserves considered visuals. · A production process with clear review points · What a complete handover includes · Start with these inputs · Creative toolkit · Choose your inquiry channel

## src/pages/documents.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; { profile, experience }: ../data/profile; access: ../data/document-access.json

Layout titles: Request Employment Documents · Request specific employment verification documents from Gokul Raja. Requests require email verification and personal approval; access expires after 24 hours. · The right documents, shared with your approval. · For recruiters, hiring teams and authorized background-check partners. Tell me who you are, which records you need and the purpose of your request. · Supporting a clear, professional hiring process · Request a specific record · What happens next · Private by default · Need a public document? · Questions about verification?

## src/pages/education.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; { college }: ../data/institutions; { profile, curriculumAreas }: ../data/profile; { academicWork }: ../data/pageGuides

Layout titles: Education & Academic Projects · Gokul Raja’s Information Technology degree, software-engineering foundations and academic projects in weather prediction, agricultural market pricing and election analysis. · A technical foundation shaped by building. · Formal study, academic projects and continued engineering practice connect computer-science fundamentals with the systems I design and implement today. · Early work with real-world information problems · From academic foundations to professional systems · Languages · Learning through delivery

## src/pages/experience.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; ProjectTechnologyStack: ../components/ProjectTechnologyStack.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; Icon: ../components/Icon.astro; { experience, profile, projects }: ../data/profile; { companies }: ../data/companies

Layout titles: Professional Experience · Explore Gokul Raja’s cloud architecture, data-platform and enterprise engineering experience at neoBIM, NatWest, eClerx, Code Experts, Aligned Automation, Infosys, IBM and iPRIMED. · Platform engineering. Enterprise delivery. · From healthcare claims migration to governed AWS archival and connected engineering platforms: the systems I built, the decisions I worked through and the delivery responsibilities behind each role.

## src/pages/index.astro

Components: { consultingOffers }: ../data/consultingOffers; FeedCard: ../components/FeedCard.astro; ArchitectureFigure: ../components/ArchitectureFigure.astro; { awsCredentials }: ../data/certifications; architectureCases: ../data/architecture.json; ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; ProfileCard: ../components/ProfileCard.astro; NetworkContext: ../components/NetworkContext.astro; SocialProfileHeader: ../components/SocialProfileHeader.astro; { insights }: ../data/insights; { products }: ../data/products; Icon: ../components/Icon.astro; CapabilityPanel: ../components/CapabilityPanel.astro

Layout titles: Senior Cloud & Software Engineer | Software & AWS Architecture · Engineering enterprise systems from architecture to production. · Technical capabilities · Experience · Industries & engagement context · Career & engineering highlights · Complex engineering work. Clear ownership. Measurable outcomes. · Architecture that connects business requirements with production engineering. · How I take engineering work from problem to production. · Backend and software engineering · Data engineering and governed platforms · DevOps and platform engineering · I build products, from idea to implementation. · Architecture clarity. Engineering execution. · Engineering insights · Verified AWS credentials · Have an engineering challenge to solve?

## src/pages/insights/[slug].astro

Components: CodeSnippet: ../../components/CodeSnippet.astro; { insightExamples }: ../../data/insightExamples; Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; { insights, type EngineeringInsight }: ../../data/insights

Layout titles: 

## src/pages/insights/index.astro

Components: InsightCard: ../../components/InsightCard.astro; Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; { insights }: ../../data/insights

Layout titles: Insights · Practical analysis of data pipelines, runtime choices, tenant boundaries and migration acceptance. These are design notes, not additional client-delivery claims. · Notes on the decisions behind reliable systems. · Practical analysis of data pipelines, runtime choices, tenant boundaries and migration acceptance. These are design notes, not additional client-delivery claims.

## src/pages/products/[slug].astro

Components: Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; ArchitectureFigure: ../../components/ArchitectureFigure.astro; { products, type ProductDossier }: ../../data/products

Layout titles: 

## src/pages/products/index.astro

Components: Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; { products }: ../../data/products

Layout titles: Products · Two independent ventures with distinct users and architectures. Explore their product decisions, implementation boundaries and current maturity. · Founder engineering, from product intent to operating systems. · Two independent ventures with distinct users and architectures. Explore their product decisions, implementation boundaries and current maturity.

## src/pages/projects/[slug].astro

Components: ChapterHeading: ../../components/ChapterHeading.astro; Layout: ../../layouts/Layout.astro; ProjectTechnologyStack: ../../components/ProjectTechnologyStack.astro; Icon: ../../components/Icon.astro; { projects }: ../../data/profile; { projectInsights }: ../../data/projectInsights; type { Project }: ../../types/content

Layout titles: 

## src/pages/projects/index.astro

Components: Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; ProjectCard: ../../components/ProjectCard.astro; Icon: ../../components/Icon.astro; { projects }: ../../data/profile

Layout titles: Projects & Case Studies · Twenty technical case studies across cloud platforms, data engineering, integration and applied AI, with architecture decisions, validation and delivery scope. · Engineering Portfolio · Enterprise platforms, cloud architectures, data systems, backend applications and independent products.

## src/pages/resume/[focus].astro

Components: Layout: ../../layouts/Layout.astro; experience: ../../data/experience.json; { profile }: ../../data/profile

Layout titles: 

## src/pages/resume.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; Icon: ../components/Icon.astro; { profile }: ../data/profile

Layout titles: Professional Resume · Download Gokul Raja’s professional resume covering cloud solution architecture, cloud platforms, backend and data engineering. · Professional experience, ready to review. · Download my cloud solution architecture and engineering resume, then explore the portfolio for current work and detailed case studies. · For recruiting and hiring teams · A practical route through my profile · Resume preview

## src/pages/search.astro

Components: Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro

Layout titles: Search · Search the portfolio across professional experience, projects, architecture decisions, services, technical expertise and engineering articles. · Find the work behind the expertise. · Search the portfolio across professional experience, projects, architecture decisions, services, technical expertise and engineering articles.

## src/pages/services/[slug].astro

Components: { consultingOffers }: ../../data/consultingOffers; ChapterHeading: ../../components/ChapterHeading.astro; Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; { services, profile }: ../../data/profile; { serviceInsights }: ../../data/serviceInsights

Layout titles: When this engagement is useful · Scope we can define together · How the work progresses · A result the team can review and own · Review relevant engineering work · Bring the objective. We can define the next step. · Useful discovery inputs · Collaboration & communication · Choose how to connect

## src/pages/services/index.astro

Components: { consultingOffers }: ../../data/consultingOffers; Layout: ../../layouts/Layout.astro; PageHeading: ../../components/PageHeading.astro; VisualCapability: ../../components/VisualCapability.astro; Icon: ../../components/Icon.astro; { services, profile }: ../../data/profile; { serviceInsights }: ../../data/serviceInsights

Layout titles: Software, Cloud, Data & AI Consulting Services · Explore clear engineering work packages, deliverables and handover across AWS architecture, data platforms, backend systems, software products, applied AI and DevOps. Based in Berlin, Germany. · Architecture clarity. Engineering execution. A system your team can own. · For teams facing a difficult platform decision, a complex integration or a delivery workstream that crosses disciplines. I connect requirements, architecture and implementation with explicit acceptance and operating responsibilities.

## src/pages/skills.astro

Components: ChapterHeading: ../components/ChapterHeading.astro; Layout: ../layouts/Layout.astro; PageHeading: ../components/PageHeading.astro; Icon: ../components/Icon.astro; { skills, capabilityAreas, profile }: ../data/profile; { skillApplications }: ../data/pageGuides

Layout titles: Skills & Technical Expertise · Gokul Raja’s cloud, data, backend and applied-AI capabilities connected to architecture decisions, quality practices and real engineering projects. · Architecture judgment, supported by implementation depth. · The useful measure is what a capability enables: a dependable integration, a governed data platform, a controlled release or an understandable recovery path. Explore the technologies, their application context and the work that supports each claim. · What I bring to a technical discussion · Capabilities that connect across the delivery lifecycle
