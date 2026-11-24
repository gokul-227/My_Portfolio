export interface ContentSection {
  title: string;
  paragraphs: string[];
  items: string[];
}
export interface Project {
  slug: string;
  title: string;
  category: "Enterprise" | "Personal";
  organization: string;
  summary: string;
  image: string;
  architectureImage: string;
  architectureWidth?: number;
  architectureHeight?: number;
  technologies: string[];
  github?: string;
  sourceVisibility: "public" | "private" | "confidential";
  legacy: string;
  liveDemo?: string;
  imageCaption?: string;
  sections: ContentSection[];
}
export interface Experience {
  slug: string;
  companyKey: string;
  startDate?: string;
  endDate?: string;
  clients: string[];
  deliveryPartners: string[];
  clientContext: string;
  story: ContentSection[];
  projectSlugs: string[];
  organization: string;
  role: string;
  dates: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}
