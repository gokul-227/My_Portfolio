/** Shared professional navigation. URLs remain stable across the EN/DE build. */
export const portfolioNavigation = [
  ["/", "Overview", "home"],
  ["/about/", "About", "user"],
  ["/experience/", "Experience", "briefcase"],
  ["/projects/", "Projects & case studies", "layers"],
  ["/architecture/", "Architecture & Engineering", "cloud"],
  ["/skills/", "Technical Expertise", "code"],
  ["/services/", "Consulting services", "cloud"],
  ["/products/", "Products & ventures", "layers"],
  ["/insights/", "Engineering insights", "document"],
  ["/certifications/", "Certifications", "shield"],
  ["/education/", "Education", "education"],
  ["/documents/", "Documents", "document"],
  ["/resume/", "Resume", "document"],
  ["/creative/", "Creative practice", "palette"],
  ["/contact/", "Contact", "mail"],
] as const;

/** All principal destinations are available from the categorized top bar. */
export const navigationCategories = [
  {
    id: "profile",
    label: "Profile",
    icon: "user",
    links: [
      ["/about/", "About", "user"],
      ["/experience/", "Experience", "briefcase"],
      ["/education/", "Education", "education"],
      ["/resume/", "Resume", "download"],
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    icon: "layers",
    links: [
      ["/projects/", "Projects", "layers"],
      ["/architecture/", "Architecture & Engineering", "cloud"],
      ["/skills/", "Technical Expertise", "code"],
      ["/products/", "Products & ventures", "layers"],
    ],
  },
  {
    id: "resources",
    label: "Resources",
    icon: "document",
    links: [
      ["/insights/", "Engineering insights", "document"],
      ["/certifications/", "Certifications", "shield"],
      ["/documents/", "Documents", "document"],
      ["/creative/", "Creative practice", "palette"],
    ],
  },
  {
    id: "connect",
    label: "Connect",
    icon: "mail",
    links: [
      ["/services/", "Consulting services", "briefcase"],
      ["/contact/", "Contact", "mail"],
      ["https://www.linkedin.com/in/gokul-07/", "LinkedIn", "linkedin"],
      ["https://github.com/gokul-227", "GitHub", "github"],
      [
        "https://www.upwork.com/freelancers/~01581c84c6480f2fbd?mp_source=share",
        "Upwork",
        "external",
      ],
      ["https://www.fiverr.com/s/gD7G4a9", "Fiverr", "external"],
    ],
  },
] as const;
