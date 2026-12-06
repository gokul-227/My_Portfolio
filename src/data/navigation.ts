/** Primary top navigation: Facebook/LinkedIn-style horizontal destinations. */
export interface PrimaryNavItem {
  id: string;
  href: string;
  label: string;
  icon: string;
  menuLabel?: string;
  menu?: ReadonlyArray<readonly [href: string, label: string, icon: string]>;
}

export const primaryNavigation: ReadonlyArray<PrimaryNavItem> = [
  { id: "home", href: "/", label: "Home", icon: "home" },
  { id: "about", href: "/about/", label: "About", icon: "user" },
  {
    id: "experience",
    href: "/experience/",
    label: "Experience",
    icon: "briefcase",
  },
  {
    id: "architecture",
    href: "/architecture/",
    label: "Architecture",
    icon: "cloud",
    menuLabel: "Architecture domains",
    menu: [
      ["/architecture/#architecture-gallery", "All architecture", "layers"],
      ["/architecture/?domain=aws", "AWS architecture", "cloud"],
      ["/architecture/?domain=enterprise", "Enterprise architecture", "briefcase"],
      ["/architecture/?domain=system-design", "System design", "layers"],
      ["/architecture/?domain=distributed", "Distributed systems", "cloud"],
      ["/architecture/?domain=backend", "Backend architecture", "code"],
      ["/architecture/?domain=data", "Data architecture", "database"],
      ["/architecture/?domain=devops", "DevOps & platform", "terminal"],
      ["/architecture/?domain=modernization", "Cloud modernization", "spark"],
    ],
  },
  {
    id: "projects",
    href: "/projects/",
    label: "Projects",
    icon: "layers",
    menuLabel: "Project categories",
    menu: [
      ["/projects/", "All projects", "layers"],
      ["/projects/?focus=aws", "AWS projects", "cloud"],
      ["/projects/?focus=cloud", "Cloud architecture", "cloud"],
      ["/projects/?focus=backend", "Backend engineering", "code"],
      ["/projects/?focus=data", "Data engineering", "database"],
      ["/projects/?focus=devops", "DevOps & platform", "terminal"],
      ["/projects/?focus=ai", "AI projects", "spark"],
      ["/projects/?focus=fullstack", "Full stack", "layers"],
      ["/projects/?focus=migration", "Migration & modernization", "briefcase"],
    ],
  },
  {
    id: "products",
    href: "/products/",
    label: "Products",
    icon: "spark",
    menuLabel: "Independent ventures",
    menu: [
      ["/products/", "All products", "layers"],
      [
        "/products/remote-ai-platform/",
        "Remote AI Platform",
        "briefcase",
      ],
      ["/products/meet-date-party/", "Meet-Date-Party", "spark"],
      [
        "/products/agentic-cloud-modernization/",
        "Agentic Cloud Modernization",
        "cloud",
      ],
    ],
  },
  { id: "skills", href: "/skills/", label: "Skills", icon: "code" },
  {
    id: "consulting",
    href: "/consulting/",
    label: "Consulting",
    icon: "chart",
    menuLabel: "Consulting services",
    menu: [
      ["/consulting/", "Consulting overview", "briefcase"],
      ["/consulting/#aws-architecture", "AWS architecture", "cloud"],
      ["/consulting/#cloud-migration", "Cloud migration", "cloud"],
      ["/consulting/#backend-engineering", "Backend development", "code"],
      ["/consulting/#data-engineering", "Data engineering", "database"],
      ["/consulting/#devops-platform", "DevOps & platform", "terminal"],
      ["/consulting/#saas-development", "SaaS development", "layers"],
      ["/consulting/#cloud-maintenance", "Cloud maintenance", "chart"],
    ],
  },
  { id: "insights", href: "/insights/", label: "Insights", icon: "document" },
];

/** Full sitemap used by supporting components and documentation. */
export const portfolioNavigation = [
  ["/", "Overview", "home"],
  ["/about/", "About", "user"],
  ["/experience/", "Experience", "briefcase"],
  ["/architecture/", "Architecture", "cloud"],
  ["/projects/", "Projects", "layers"],
  ["/products/", "Products", "spark"],
  ["/skills/", "Skills", "code"],
  ["/consulting/", "Consulting", "chart"],
  ["/insights/", "Insights", "document"],
  ["/certifications/", "Certifications", "shield"],
  ["/education/", "Education", "education"],
  ["/services/", "Service catalogue", "briefcase"],
  ["/documents/", "Documents", "document"],
  ["/resume/", "Resume", "document"],
  ["/creative/", "Creative practice", "palette"],
  ["/contact/", "Contact", "mail"],
] as const;
