export type Language = "en" | "id";

export type ProjectCategory =
  | "all"
  | "hr-admin"
  | "data-ops"
  | "systems"
  | "business-ops";

export type SkillLevel = "practiced" | "familiar" | "developing";

export type SkillIconKey =
  | "excel"
  | "googlesheets"
  | "looker"
  | "powerbi"
  | "fabric"
  | "mysql"
  | "postgresql"
  | "sqlserver"
  | "sql"
  | "python"
  | "htmlcss"
  | "github"
  | "vercel"
  | "googleworkspace"
  | "notion"
  | "figma"
  | "msoffice"
  | "windows"
  | "hrms"
  | "hradmin"
  | "efiling"
  | "workflow"
  | "fasih"
  | "ebmn"
  | "troubleshooting"
  | "maintenance"
  | "infrastructure"
  | "networking"
  | "uml"
  | "crud"
  | "data"
  | "claude"
  | "gemini"
  | "antigravity"
  | "museai";

export interface MarqueeToolItem {
  name: string;
  iconKey: SkillIconKey;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
  domainTag: string;
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  workMode: string;
  summary: string;
  responsibilities: string[];
  tools: string[];
  image: string;
  imageAlt: string;
}

export interface ProjectItem {
  id: string;
  shortTitle: string;
  folderTag: string;
  folderTone: "cobalt" | "cyan" | "indigo" | "slate" | "ocean";
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  tagline: string;
  context: string;
  problem: string;
  role: string;
  approach: string;
  outcome: string;
  tools: string[];
  image: string;
  webpImage?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  isAiGroup?: boolean;
  skills: {
    name: string;
    context: string;
    level: SkillLevel;
    iconKey: SkillIconKey;
  }[];
  focusAreas: {
    title: string;
    description: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  dateLabel: string;
  category: string;
  filterGroup: "data-sql" | "ai-python" | "gov-internship" | "workplace-lang";
  summary: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  credentialId?: string;
  verifyUrl?: string;
}

export interface AwardItem {
  id: string;
  rank: string;
  title: string;
  issuer: string;
  dateLabel: string;
  year: string;
  eventContext: string;
  description: string;
  credentialId?: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface PortfolioDictionary {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    experience: string;
    skills: string;
    projects: string;
    education: string;
    credentials: string;
    awards: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    introNameHighlight: string;
    headlineLine1: string;
    headlineLine2: string;
    pillars: [string, string, string, string];
    introLeft: string;
    introRight: string;
    tagline: string;
    location: string;
    downloadCvCta: string;
    viewExperienceCta: string;
    exploreProjectsCta: string;
    portraitCaptionReal: string;
    portraitAltReal: string;
    currentRoleBadge: string;
  };
  marquee: {
    ariaLabel: string;
    items: MarqueeToolItem[];
  };
  about: {
    eyebrow: string;
    manifestoLead: string;
    manifestoAccent: string;
    heading: string;
    paragraphs: string[];
    metricsHeading: string;
    metrics: MetricItem[];
    focusLabel: string;
    focusItems: string[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreSkillsCta: string;
    showDetails: string;
    hideDetails: string;
    responsibilitiesLabel: string;
    toolsLabel: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
    downloadCvCta: string;
    showAllLabel: string;
    singleDomainLabel: string;
    competencyStackLabel: string;
    operationalFocusLabel: string;
    prevDomainLabel: string;
    nextDomainLabel: string;
    levelLegend: Record<SkillLevel, string>;
    groups: SkillGroup[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    emailMeCta: string;
    folderHint: string;
    filters: { id: ProjectCategory; label: string }[];
    openCaseStudy: string;
    modalClose: string;
    labels: {
      context: string;
      problem: string;
      role: string;
      approach: string;
      outcome: string;
      tools: string;
    };
    items: ProjectItem[];
  };
  education: {
    eyebrow: string;
    heading: string;
    university: string;
    degree: string;
    period: string;
    location: string;
    narrative: string[];
    uinLogoAlt: string;
    uinCrestCaption: string;
    leadershipHeading: string;
    leadership: {
      role: string;
      organization: string;
      period: string;
      description: string;
    }[];
    languagesHeading: string;
    languages: {
      name: string;
      proficiency: string;
    }[];
  };
  certifications: {
    eyebrow: string;
    heading: string;
    subheading: string;
    filters: { id: "all" | CertificationItem["filterGroup"]; label: string }[];
    viewCertificate: string;
    verifyCredential: string;
    credentialIdLabel: string;
    issuedLabel: string;
    modalClose: string;
    items: CertificationItem[];
  };
  awards: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewAward: string;
    issuerLabel: string;
    dateLabel: string;
    charterNumberLabel: string;
    modalClose: string;
    items: AwardItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    emailLabel: string;
    emailMeCta: string;
    copyEmailCta: string;
    copiedFeedback: string;
    linkedInLabel: string;
    linkedInCta: string;
    cvLabel: string;
    cvCta: string;
    locationLabel: string;
    locationValue: string;
    focusLabel: string;
    focusValue: string;
  };
  footer: {
    summary: string;
    emailMeCta: string;
    exploreHeading: string;
    connectHeading: string;
    resourcesHeading: string;
    downloadCv: string;
    contactViaEmail: string;
    backToTop: string;
    rights: string;
  };
}
