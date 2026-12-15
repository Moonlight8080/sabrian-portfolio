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
  | "mysql"
  | "postgresql"
  | "sqlserver"
  | "sql"
  | "python"
  | "htmlcss"
  | "github"
  | "googleworkspace"
  | "notion"
  | "figma"
  | "msoffice"
  | "hrms"
  | "hradmin"
  | "efiling"
  | "workflow"
  | "fasih"
  | "ebmn"
  | "troubleshooting"
  | "maintenance"
  | "infrastructure"
  | "uml"
  | "crud"
  | "data";

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface ExperienceItem {
  id: string;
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
  skills: {
    name: string;
    level: SkillLevel;
    iconKey: SkillIconKey;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  dateLabel: string;
  category: string;
  summary: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  credentialId?: string;
  verifyUrl?: string;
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
    projects: string;
    skills: string;
    education: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchThemeToDark: string;
    switchThemeToLight: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    greeting: string;
    headlineLine1: string;
    headlineLine2: string;
    pillars: [string, string, string, string];
    intro: string;
    taglineLabel: string;
    tagline: string;
    location: string;
    primaryCta: string;
    secondaryCta: string;
    linkedInCta: string;
    portraitCaptionPlaceholder: string;
    portraitCaptionReal: string;
    portraitAltPlaceholder: string;
    portraitAltReal: string;
    currentRoleBadge: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    pullQuote: string;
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
    showDetails: string;
    hideDetails: string;
    responsibilitiesLabel: string;
    toolsLabel: string;
    items: ExperienceItem[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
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
  skills: {
    eyebrow: string;
    heading: string;
    subheading: string;
    allFilterLabel: string;
    levelLegend: Record<SkillLevel, string>;
    groups: SkillGroup[];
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
    credentialsEyebrow: string;
    certificationsHeading: string;
    certificationsSubheading: string;
    additionalCredentialsHeading: string;
    scanNotAttachedLabel: string;
    viewCertificate: string;
    verifyCredential: string;
    credentialIdLabel: string;
    issuedLabel: string;
    certModalClose: string;
    certifications: CertificationItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directChannelHeading: string;
    linkedInCta: string;
    linkedInSub: string;
    locationLabel: string;
    locationValue: string;
    availabilityLabel: string;
    availabilityValue: string;
    formHeading: string;
    formHonestNote: string;
    fields: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
    };
    errors: {
      nameRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageTooShort: string;
    };
    submitButton: string;
    briefReadyHeading: string;
    briefHonestExplanation: string;
    copyMessageButton: string;
    copiedFeedback: string;
    openLinkedInWithBrief: string;
    openEmailClient: string;
    resetForm: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    tagline: string;
  };
}
