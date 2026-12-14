export type Language = "en" | "id";

export type ProjectCategory =
  | "all"
  | "hr-admin"
  | "data-ops"
  | "systems"
  | "business-ops";

export type SkillLevel = "practiced" | "familiar" | "developing";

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
  imageAlt: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    level: SkillLevel;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  summary: string;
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
    campusAlt: string;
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
    certificationsHeading: string;
    certificationsSubheading: string;
    viewCertificate: string;
    certModalNote: string;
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
