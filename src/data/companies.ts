export interface CompanyIdentity {
  name: string;
  logo: string;
  linkedin: string;
  website?: string;
  logoSource: string;
  linkedinSearch?: boolean;
}

// Logos identify the organizations in the professional history. They are
// locally hosted copies from the primary sources recorded here.
export const companies: Record<string, CompanyIdentity> = {
  neobim: {
    name: "neoBIM",
    logo: "/images/companies/neobim.webp",
    linkedin: "https://www.linkedin.com/company/neobimai/",
    website: "https://neobim.ai/",
    logoSource:
      "Company logo in the user-supplied neoBIM code archive; organization identity cross-checked with its LinkedIn page.",
  },
  natwest: {
    name: "NatWest Group",
    logo: "/images/companies/natwest.webp",
    linkedin: "https://www.linkedin.com/company/natwest-group/",
    website: "https://www.natwestgroup.com/",
    logoSource:
      "https://www.natwestgroup.com/apps/settings/wcm/designs/responsive_champion/clientlibs/resources/responsive_natwest_group_favicon.png",
  },
  eclerx: {
    name: "eClerx",
    logo: "/images/companies/eclerx.webp",
    linkedin: "https://www.linkedin.com/company/eclerx/",
    website: "https://eclerx.com/",
    logoSource:
      "https://eclerx.com/wp-content/uploads/2025/09/e-Logo-97x97-1.png",
  },
  "code-experts": {
    name: "Code Experts Technologies Private Limited",
    logo: "/images/companies/code-experts.webp",
    linkedin:
      "https://www.linkedin.com/search/results/companies/?keywords=Code%20Experts%20Technologies%20Private%20Limited",
    linkedinSearch: true,
    logoSource:
      "Company-logo image from the header of the user-supplied experience letter. The letter, signature and personal fields are not public assets.",
  },
  "aligned-automation": {
    name: "Aligned Automation",
    logo: "/images/companies/aligned-automation.webp",
    linkedin: "https://www.linkedin.com/company/aligned-automation/",
    website: "https://alignedautomation.com/",
    logoSource:
      "https://cdn.prod.website-files.com/69c53616209c107fa4b79eb6/69c53616209c107fa4b7a473_logo-brand.svg",
  },
  infosys: {
    name: "Infosys",
    logo: "/images/companies/infosys.webp",
    linkedin: "https://www.linkedin.com/company/infosys/",
    website: "https://www.infosys.com/",
    logoSource:
      "Company-logo image displayed on https://www.linkedin.com/company/infosys/.",
  },
  ibm: {
    name: "IBM",
    logo: "/images/companies/ibm.webp",
    linkedin: "https://www.linkedin.com/company/ibm/",
    website: "https://www.ibm.com/",
    logoSource:
      "https://www.ibm.com/content/dam/adobe-cms/default-images/icon-192x192.png",
  },
  iprimed: {
    name: "iPRIMED Education Solutions",
    logo: "/images/companies/iprimed.webp",
    linkedin:
      "https://www.linkedin.com/school/iprimed-education-solutions-private-ltd/",
    website: "https://www.iprimed.com/",
    logoSource:
      "https://www.iprimed.com/wp-content/uploads/2026/07/Final-iPRIMED-logo-30-Jul-300x112.png",
  },
};
