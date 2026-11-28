export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface MediaAssetRef {
  src: string;
  alt: string;
  caption: string;
  slotLabel: string;
  recommendedSize: string;
}

export interface HeroContent {
  greeting: string;
  fullName: string;
  preferredName: string;
  pronouns: string;
  monogram: string;
  kineticLine: string[];
  roleLabel: string;
  headline: string;
  intro: string;
  tagline: string;
  location: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  portrait: MediaAssetRef;
  quickMeta: {
    label: string;
    value: string;
  }[];
}

export interface KineticStatementItem {
  word: string;
  index: string;
  caption: string;
  treatment: "mask-up" | "track-expand" | "slide-right" | "clip-diagonal";
}

export interface AboutContent {
  pullQuote: string;
  paragraphs: string[];
  secondaryPortrait: MediaAssetRef;
  identityFacts: {
    label: string;
    value: string;
  }[];
}

export interface HighlightMetric {
  id: string;
  rawValue: number;
  suffix: string;
  displayValue: string;
  organizationTag: string;
  title: string;
  description: string;
}

export interface CareerExperience {
  id: string;
  index: string;
  role: string;
  organization: string;
  employmentType: string;
  period: string;
  location: string;
  workMode: string;
  description?: string;
  responsibilities: string[];
  focusTags: string[];
  logo: MediaAssetRef;
  visuals: MediaAssetRef[];
  defaultExpanded?: boolean;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationData {
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  activitiesAndSocieties: string[];
  logo: MediaAssetRef;
  campusPhoto: MediaAssetRef;
}

export interface LeadershipRole {
  id: string;
  index: string;
  role: string;
  organization: string;
  period?: string;
  description: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  featured?: boolean;
  image: MediaAssetRef;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  problemOrObjective: string;
  contribution: string;
  tools: string[];
  mainImage: MediaAssetRef;
  gallery?: MediaAssetRef[];
  externalUrl?: string;
  verifiedOutcome?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  note: string;
}

export interface ContactData {
  headline: string;
  supportingCopy: string;
  linkedInUrl: string;
  linkedInHandle: string;
  email: string | null;
  cvPath: string;
  closingTagline: string;
  location: string;
}

export interface PortfolioData {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    locale: string;
  };
  nav: NavItem[];
  hero: HeroContent;
  kineticStatements: KineticStatementItem[];
  centralNarrative: string;
  about: AboutContent;
  highlights: HighlightMetric[];
  experiences: CareerExperience[];
  expertise: SkillCategory[];
  education: EducationData;
  leadership: {
    intro: string;
    roles: LeadershipRole[];
    gallery: MediaAssetRef[];
  };
  certificates: CertificateItem[];
  projects: ProjectItem[];
  upcomingProjectCategories: string[];
  languages: LanguageItem[];
  contact: ContactData;
}
