import projectData from "./projects.json";
import experienceData from "./experience.json";
import serviceData from "./services.json";
import type { Project, Experience } from "../types/content";
export const projects = projectData as Project[];
export const experience = experienceData as Experience[];
export const services = serviceData.map((s) => ({
  ...s,
  title: s.title.replace(/ Service Details?$/, ""),
  items: s.items.filter((i) => i !== s.title && !i.endsWith("Service Details")),
}));
export const profile = {
  name: "Gokul Raja",
  initials: "GR",
  headline: "Senior Data Platform Engineer & Cloud Solution Architect",
  location: "Berlin, Germany",
  email: "gokul.227.r@gmail.com",
  phone: "+49 152 58450297",
  linkedin: "https://www.linkedin.com/in/gokul-07/",
  github: "https://github.com/gokul-227",
  upwork:
    "https://www.upwork.com/freelancers/~01581c84c6480f2fbd?mp_source=share",
  fiverr: "https://www.fiverr.com/s/gD7G4a9",
  booking:
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0pIiHOGC-vTIy67QTeH71-SnaigieUkq32RI7SM2dOy5DcLRhO_m0Mq0ezhh77dtovt8HN7K2X",
  resume: "/resume/Gokul-Raja-Resume.pdf",
  summary:
    "I design cloud platforms, data systems and backend services that turn complex engineering requirements into reliable products. My work combines hands-on delivery with architecture, infrastructure automation, governance and operational ownership.",
  about: [
    "I’m a Senior Data Platform Engineer and Cloud Solution Architect based in Berlin. I work at the intersection of data engineering, distributed systems and cloud platforms, with experience across banking, healthcare, enterprise integration and engineering software.",
    "At neoBIM, where I joined on 1 July 2026, my focus spans cloud architecture and data-platform engineering for connected application and modeling workflows. My broader experience includes governed AWS lakehouses, large-scale ETL pipelines, backend APIs and automated infrastructure delivery.",
    "I bring architecture decisions into implementation: Python and PySpark, SQL and PostgreSQL, serverless and containerized services, Terraform and CI/CD. I prioritize secure service boundaries, data quality, observability and systems that teams can operate with confidence.",
    "I also build independent products, including Remote AI Platform and FollowersOnly. They bring together product thinking, user experience, backend engineering and the practical discipline of delivering complete applications.",
    "I’m interested in senior engineering opportunities and focused consulting engagements where dependable platforms, clear technical ownership and thoughtful execution matter.",
  ],
  languages: ["English · Fluent", "German · B1, actively learning"],
  education: {
    degree: "Bachelor of Technology",
    field: "Information Technology",
    institution: "Anna University, India",
    dates: "July 2015 – April 2019",
  },
  certifications: [
    "AWS Certified Solution Architect",
    "AWS Certified Data Engineer",
    "AWS Certified Developer",
    "AWS Data Analytics",
  ],
};
export const skills = [
  {
    name: "Programming & data processing",
    icon: "code",
    items: [
      "Python",
      "SQL",
      "PySpark",
      "Scala",
      "Bash",
      "Linux",
      "Pandas",
      "NumPy",
      "Apache Spark",
    ],
  },
  {
    name: "Cloud & serverless",
    icon: "cloud",
    items: [
      "AWS S3",
      "AWS Glue",
      "Lambda",
      "Athena",
      "Redshift",
      "RDS / Aurora",
      "DynamoDB",
      "API Gateway",
      "Step Functions",
      "EventBridge",
      "Kinesis",
      "EMR",
      "ECS / Fargate",
      "CloudFront",
      "Route 53",
      "SNS / SQS / SES",
    ],
  },
  {
    name: "Data platforms & architecture",
    icon: "database",
    items: [
      "ETL / ELT",
      "Data lakes & lakehouses",
      "Apache Iceberg",
      "Airflow / MWAA",
      "dbt",
      "Databricks",
      "Dimensional modeling",
      "Star schema",
      "Data Vault",
      "Data quality",
      "Metadata management",
      "Batch & streaming",
    ],
  },
  {
    name: "Databases & analytics",
    icon: "chart",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQL Server",
      "Oracle",
      "MongoDB",
      "Snowflake",
      "BigQuery",
      "QuickSight",
      "Tableau",
      "Power BI",
    ],
  },
  {
    name: "Backend & integration",
    icon: "layers",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "SOAP",
      "Microservices",
      "Authentication",
      "Postman",
      "Swagger",
      "Enterprise integration",
    ],
  },
  {
    name: "DevOps & reliability",
    icon: "terminal",
    items: [
      "Terraform",
      "CloudFormation",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Git / GitHub / GitLab",
      "CodePipeline",
      "CI/CD",
      "CloudWatch",
      "CloudTrail",
      "Unit & integration testing",
      "Data validation",
    ],
  },
  {
    name: "Security & governance",
    icon: "shield",
    items: [
      "IAM",
      "Lake Formation",
      "KMS",
      "Cognito",
      "Secrets Manager",
      "Retention policies",
      "Role-based access",
      "Multi-account architecture",
      "Disaster recovery",
    ],
  },
  {
    name: "Architecture & delivery",
    icon: "briefcase",
    items: [
      "System design",
      "Distributed systems",
      "Cloud migration",
      "Cost optimization",
      "Performance tuning",
      "Architecture reviews",
      "Technical documentation",
      "Agile / Scrum",
      "Mentoring",
    ],
  },
  {
    name: "Additional cloud platforms",
    icon: "cloud",
    items: [
      "Azure Data Factory",
      "Azure Synapse",
      "Azure Functions",
      "Azure Blob Storage",
      "Azure SQL",
      "Azure API Management",
      "Azure Service Bus",
      "Azure Key Vault",
      "Azure Monitor",
      "GCP Cloud Storage",
      "Pub/Sub",
      "Cloud Functions",
      "Cloud Run",
      "Cloud Build",
      "Cloud Logging",
    ],
  },
  {
    name: "Applied AI & visualization",
    icon: "spark",
    items: [
      "RAG",
      "Semantic search",
      "FAISS",
      "Scikit-learn",
      "Machine learning integration",
      "Statistical analysis",
      "Matplotlib",
      "Seaborn",
    ],
  },
];
skills.push(
  {
    name: "AWS foundations & migration",
    icon: "cloud",
    items: [
      "AWS DMS",
      "DataSync",
      "Direct Connect",
      "Storage Gateway",
      "Transfer Family",
      "S3 Glacier",
      "DocumentDB",
      "EBS",
      "EFS",
      "Cloud9",
      "Glue DataBrew",
      "AWS Health Dashboard",
      "AWS Marketplace",
    ],
  },
  {
    name: "AWS developer & security platform",
    icon: "shield",
    items: [
      "Amazon Q",
      "SageMaker",
      "CodeArtifact",
      "CodeBuild",
      "CodeCommit",
      "CodeDeploy",
      "ECR",
      "IAM Identity Center",
      "Systems Manager",
      "Parameter Store",
      "WAF",
      "Shield",
      "Certificate Manager",
      "Billing & Cost Management",
    ],
  },
  {
    name: "Enterprise data & delivery tools",
    icon: "database",
    items: [
      "Informatica ILM",
      "Informatica IDMC / IICS",
      "Syncsort DMExpress",
      "JReport",
      "Kafka / MSK",
      "WinSCP",
      "Jira",
      "Confluence",
      "Bitbucket",
      "ETL testing",
      "System & regression testing",
    ],
  },
);
export const featuredSlugs = [
  "neobim-cloud-platform",
  "pliera-platform",
  "remote-ai-platform",
  "followers-only",
];
export const featuredProjects = featuredSlugs.map((slug) =>
  projects.find((p) => p.slug === slug)!,
);
export const creative = {
  summary:
    "Alongside engineering, my existing portfolio includes video editing, visual design, branding and digital content work.",
  services: [
    {
      title: "Video editing",
      description:
        "Editing for YouTube, reels, short-form content, advertisements and corporate videos.",
    },
    {
      title: "Graphic design",
      description:
        "Marketing creatives, thumbnails, infographics, illustrations and social media visuals.",
    },
    {
      title: "Brand identity",
      description:
        "Logo design, visual systems, color palettes, typography and brand guidelines.",
    },
    {
      title: "Social media content",
      description:
        "Content planning, platform-specific formats, scheduling and visual consistency.",
    },
    {
      title: "Creative direction",
      description:
        "Visual direction for campaigns, marketing materials and media projects.",
    },
    {
      title: "Visual storytelling",
      description:
        "Connecting narrative, editing and design to communicate an idea clearly.",
    },
  ],
  tools: [
    "Adobe Premiere Pro",
    "After Effects",
    "Final Cut Pro",
    "CapCut",
    "DaVinci Resolve",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Canva Pro",
  ],
  process: [
    "Understand the brand, goals and intended audience.",
    "Define a visual direction and content plan.",
    "Design, edit and refine with attention to detail.",
    "Deliver platform-ready assets and iterate on feedback.",
  ],
};
