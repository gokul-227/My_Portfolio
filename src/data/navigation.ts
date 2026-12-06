/** Primary top navigation: nine flat destinations, no dropdowns. */
export interface PrimaryNavItem {
  href: string;
  label: string;
  icon: string;
  /** Other path prefixes that belong to this destination. */
  also?: string[];
}

export const primaryNavigation: ReadonlyArray<PrimaryNavItem> = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/about/", label: "About", icon: "user", also: ["/education/"] },
  {
    href: "/experience/",
    label: "Experience",
    icon: "briefcase",
    also: ["/resume/", "/documents/"],
  },
  { href: "/services/", label: "Services", icon: "layers" },
  {
    href: "/portfolio/",
    label: "Portfolio",
    icon: "code",
    also: ["/insights/", "/architecture/"],
  },
  { href: "/ventures/", label: "Ventures", icon: "rocket" },
  { href: "/skills/", label: "Skills", icon: "terminal" },
  {
    href: "/certifications/",
    label: "Certifications",
    icon: "award",
  },
  { href: "/contact/", label: "Contact", icon: "mail" },
];
