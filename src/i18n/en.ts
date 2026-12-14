import { profileConfig } from "@/data/profileConfig";
import type { PortfolioDictionary } from "./types";

const imgs = profileConfig.editorialImages;

export const en: PortfolioDictionary = {
  meta: {
    title: "Sabrian Eka Putra (Rian) — HR Administration, IT Support & Information Systems",
    description:
      "Personal portfolio of Sabrian Eka Putra (Rian) — Human Resources Administrator & IT Support, Information Systems graduate from UIN Raden Intan Lampung focusing on HRIS/HRMS, data management, and operational workflow improvement.",
  },
  skipToContent: "Skip to main content",
  nav: {
    home: "Home",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    switchThemeToDark: "Switch to Dark Mode",
    switchThemeToLight: "Switch to Light Mode",
    languageLabel: "Switch language",
  },
  hero: {
    eyebrow: "Human Resources Administrator & IT Support",
    greeting: "Hello, I'm",
    headlineLine1: "Sabrian Eka",
    headlineLine2: "Putra.",
    pillars: ["People", "Processes", "Data", "Technology"],
    intro:
      "I connect people, processes, data, and technology to make everyday operations work better — combining HR administration fundamentals, HRIS/HRMS workflows, IT support, and an Information Systems foundation.",
    taglineLabel: "Personal Note",
    tagline: "Your expectations are my daily side quests.",
    location: "Bandar Lampung, Indonesia",
    primaryCta: "Explore My Work",
    secondaryCta: "Connect on LinkedIn",
    portraitCaptionPlaceholder:
      "Temporary editorial portrait placeholder — replaceable via public/assets/profile/profile-active.webp",
    portraitCaptionReal: "Sabrian Eka Putra (Rian) — Bandar Lampung, Indonesia",
    portraitAltPlaceholder:
      "Temporary editorial male portrait placeholder representing the profile frame before Sabrian uploads his own photo",
    portraitAltReal: "Portrait photograph of Sabrian Eka Putra (Rian)",
    currentRoleBadge: "HR Administrator · pramitalab.id",
  },
  about: {
    eyebrow: "01 / About Me",
    heading: "Where people operations meet reliable systems.",
    pullQuote:
      "I connect people, processes, data, and technology to make everyday operations work better.",
    paragraphs: [
      "I am an Information Systems graduate from UIN Raden Intan Lampung with a multidisciplinary background spanning human resources administration, IT support, HRIS/HRMS operations, data management, business development operations, and administrative process improvement.",
      "My work has taken me across healthcare services, government statistical administration, education, retail expansion operations, and customer-facing teams. Across every setting, I have learned that reliable operations depend on accurate data, structured workflows, clear communication, and people willing to solve everyday friction.",
      "I enjoy understanding how internal systems work, spotting bottlenecks in documentation or record keeping, and applying practical tools — from HRMS and e-filing platforms to Excel, SQL, and visual reporting — so teams can work with greater clarity and accuracy.",
    ],
    metricsHeading: "Verified Operational Outcomes",
    metrics: [
      {
        id: "se2026-entities",
        value: "600+",
        label: "Pre-Listed Entities Digitized",
        context:
          "Economic Census 2026 (SE2026) field data collection handled via the official BPS FASIH application.",
      },
      {
        id: "bps-retention",
        value: "30%",
        label: "Data Retention Accuracy Gain",
        context:
          "Administrative data retention accuracy improvement via the LPNK digital e-filing platform during the BPS internship.",
      },
      {
        id: "bjf-archive",
        value: "82%",
        label: "Archive Accuracy Improvement",
        context:
          "Administrative archive accuracy achieved through structured Excel & Google Sheets data management at Berkah Jaya Furniture.",
      },
      {
        id: "bjf-efficiency",
        value: "30%",
        label: "Documentation Efficiency Gain",
        context:
          "Documentation process efficiency improvement through digital workflow standardization at Berkah Jaya Furniture.",
      },
    ],
    focusLabel: "Core Focus Areas",
    focusItems: [
      "HR Administration & Employee Records",
      "HRIS / HRMS Workflow Support",
      "IT Support & Internal Systems",
      "Digital Archiving & Data Integrity",
      "Reporting & Operational Analytics",
    ],
  },
  experience: {
    eyebrow: "02 / Experience",
    heading: "Career Journey",
    subheading:
      "Seven verified roles across healthcare, national statistics, retail operations, furniture administration, education, and entertainment — listed in reverse chronological order.",
    showDetails: "View responsibilities",
    hideDetails: "Hide responsibilities",
    responsibilitiesLabel: "Key Responsibilities & Outcomes",
    toolsLabel: "Systems & Tools",
    items: [
      {
        id: "pramita-hr",
        role: "Human Resources Administrator",
        organization: "pramitalab.id",
        type: "Full-time",
        period: "Oct 2026 – Present",
        location: "Bandar Lampung, Indonesia",
        workMode: "On-site",
        summary:
          "Delivering reliable HR administration, employee data accuracy, and digital record management within healthcare services while supporting HRMS workflows and basic technical troubleshooting.",
        responsibilities: [
          "Manage end-to-end HR documentation and employee personnel records.",
          "Maintain employee data accuracy, confidentiality, and organizational compliance.",
          "Maintain centralized employee databases using HRMS and Microsoft Excel.",
          "Optimize document organization and digital administration workflows.",
          "Support onboarding documentation, official correspondence, and employee administrative inquiries.",
          "Assist with HR software maintenance and basic internal IT troubleshooting.",
        ],
        tools: ["HRMS / HRIS", "Microsoft Excel", "Digital Records", "IT Troubleshooting"],
        image: imgs.workspace,
        imageAlt: "Clean modern workspace representing HR administration and digital record keeping",
      },
      {
        id: "bps-se2026",
        role: "Petugas Sensus Ekonomi 2026 (SE2026)",
        organization: "Badan Pusat Statistik",
        type: "Seasonal",
        period: "Jun 2026 – Aug 2026",
        location: "Lampung, Indonesia",
        workMode: "On-site",
        summary:
          "Executed end-to-end field data collection for Indonesia's Economic Census 2026, digitizing and verifying over 600 pre-listed household and business profiles.",
        responsibilities: [
          "Conducted end-to-end field data collection using the official BPS FASIH application.",
          "Recorded and digitized demographic and business profiles of more than 600 pre-listed entities.",
          "Cross-checked and verified field entries to uphold data integrity, accuracy, and completeness.",
          "Applied structured interviewing and communication skills with households and business owners.",
          "Independently managed daily field schedules and documentation to meet census deadlines.",
        ],
        tools: ["BPS FASIH", "Field Verification", "Data Digitization"],
        image: imgs.dataAnalytics,
        imageAlt: "Structured data verification representing Economic Census 2026 field operations",
      },
      {
        id: "bps-internship",
        role: "Analysis of Administrative Support and Internal Systems",
        organization: "Badan Pusat Statistik",
        type: "Internship",
        period: "Nov 2025 – May 2026",
        location: "Bandar Lampung, Indonesia",
        workMode: "Hybrid",
        summary:
          "Developed a digital e-filing platform for LPNK administrative documents (+30% data retention accuracy), verified internal inventory assets, and contributed to the PPID portal.",
        responsibilities: [
          "Developed and implemented a digital e-filing system for LPNK administrative documents, improving data retention accuracy by 30%.",
          "Managed and verified LPNK internal inventory assets using Microsoft Excel and e-BMN.",
          "Analyzed official correspondence workflows and recommended procedural improvements to accelerate administrative responses.",
          "Contributed to updates and content organization on the PPID internal website/portal.",
        ],
        tools: ["e-Filing System", "e-BMN", "Microsoft Excel", "PPID Portal"],
        image: imgs.architectureSystems,
        imageAlt: "Architectural systems structure representing internal administrative systems at BPS",
      },
      {
        id: "tomoro-bd",
        role: "Business Development Operations",
        organization: "TOMORO COFFEE",
        type: "Full-time",
        period: "Oct 2024 – Oct 2025",
        location: "Lampung, Indonesia",
        workMode: "Hybrid",
        summary:
          "Assessed strategic retail expansion sites across Lampung, managing site surveys, location databases, stakeholder negotiations, and leasing documentation completeness.",
        responsibilities: [
          "Surveyed and assessed prospective business locations, verifying site measurements and field metrics.",
          "Researched location history, ownership status, and commercial viability.",
          "Prepared structured survey reports, location maps, and supporting site documentation.",
          "Maintained a centralized database of strategic expansion locations.",
          "Communicated and negotiated with property owners and stakeholders while verifying lease, ownership, tax, and handover documents.",
        ],
        tools: ["Site Survey Mapping", "Location Database", "Stakeholder Coordination", "Legal Documentation"],
        image: imgs.operationsOffice,
        imageAlt: "Modern operations office representing business development site assessment",
      },
      {
        id: "bjf-admin",
        role: "Administrative Support",
        organization: "Berkah Jaya Furniture",
        type: "Contract",
        period: "Nov 2023 – Sep 2024",
        location: "Greater Bandar Lampung",
        workMode: "Hybrid",
        summary:
          "Reorganized administrative records and reporting workflows using Excel and Google Sheets, improving archive accuracy by 82% and documentation efficiency by 30%.",
        responsibilities: [
          "Optimized administrative data management across Microsoft Excel and Google Sheets.",
          "Improved archive accuracy by 82% through standardized naming, indexing, and validation rules.",
          "Improved documentation process efficiency by 30% via digital workflow implementation.",
          "Built data analysis and visualization-based operational reports to strengthen internal transparency.",
        ],
        tools: ["Microsoft Excel", "Google Sheets", "Visual Reporting", "Digital Workflows"],
        image: imgs.workspace,
        imageAlt: "Organized administrative workspace representing archive transformation",
      },
      {
        id: "al-azhar-it",
        role: "IT Support",
        organization: "Al Azhar Islamic School Indonesia",
        type: "Internship",
        period: "Aug 2023 – Oct 2023",
        location: "Greater Bandar Lampung",
        workMode: "On-site",
        summary:
          "Supported school IT infrastructure and implemented a digital academic administration workflow that accelerated academic data input by up to 30%.",
        responsibilities: [
          "Implemented a digital administration system that accelerated academic data input processes by up to 30%.",
          "Performed routine data maintenance and basic technical troubleshooting.",
          "Analyzed operational workflows and recommended practical system improvements for staff efficiency.",
        ],
        tools: ["IT Support", "Digital Administration", "Data Maintenance", "Workflow Analysis"],
        image: imgs.techInfrastructure,
        imageAlt: "Technical infrastructure representing school IT support and systems",
      },
      {
        id: "trans-studio",
        role: "Frontliner & Data Entry",
        organization: "Trans Studio",
        type: "Part-time",
        period: "Oct 2022 – Apr 2023",
        location: "Greater Bandar Lampung",
        workMode: "On-site",
        summary:
          "Managed POS ticketing transactions, tracked visitor and ride utilization data, and supported data-informed service initiatives aimed at improving visitor satisfaction by 15%.",
        responsibilities: [
          "Managed ticket sales and card top-ups accurately through POS systems.",
          "Monitored ride utilization and visitor throughput, maintaining daily operational data records.",
          "Collaborated with operations teams to surface data-driven promotional insights and support a 15% visitor satisfaction initiative.",
        ],
        tools: ["POS Systems", "Data Entry", "Operational Reporting"],
        image: imgs.operationsOffice,
        imageAlt: "Operational environment representing customer service and data entry",
      },
    ],
  },
  projects: {
    eyebrow: "03 / Selected Projects",
    heading: "Systems & Operational Case Studies",
    subheading:
      "Real operational initiatives from verified work experience — documented without disclosing confidential internal records.",
    filters: [
      { id: "all", label: "All Work" },
      { id: "systems", label: "Systems & e-Filing" },
      { id: "data-ops", label: "Data & Census Ops" },
      { id: "hr-admin", label: "Admin & Reporting" },
      { id: "business-ops", label: "Business Operations" },
    ],
    openCaseStudy: "Read case study",
    modalClose: "Close case study",
    labels: {
      context: "Context",
      problem: "Operational Need",
      role: "My Role",
      approach: "Approach & Execution",
      outcome: "Verified Outcome",
      tools: "Tools & Systems",
    },
    items: [
      {
        id: "bps-efiling-ppid",
        title: "LPNK Digital e-Filing & PPID Portal Support",
        organization: "Badan Pusat Statistik",
        period: "Nov 2025 – May 2026",
        category: "systems",
        categoryLabel: "Systems & e-Filing",
        tagline: "Structured electronic archiving and asset verification for government administrative workflows.",
        context:
          "Internship within Administrative Support and Internal Systems at Badan Pusat Statistik (Bandar Lampung).",
        problem:
          "Official correspondence, administrative archives, and internal inventory records required stronger digital traceability and faster retrieval.",
        role: "Administrative Support & Internal Systems Intern",
        approach:
          "Designed and implemented a digital e-filing structure for LPNK documents, audited internal inventory assets with Excel and e-BMN, mapped correspondence bottlenecks, and contributed updates to the PPID internal portal.",
        outcome:
          "Improved administrative data retention accuracy by 30% and delivered actionable workflow recommendations to speed up correspondence handling.",
        tools: ["Digital e-Filing", "e-BMN", "Microsoft Excel", "PPID Portal", "Workflow Analysis"],
        image: imgs.architectureSystems,
        imageAlt: "Clean architectural lines symbolizing structured digital archiving systems",
      },
      {
        id: "bps-se2026-field",
        title: "Economic Census 2026 (SE2026) Field Data Digitization",
        organization: "Badan Pusat Statistik",
        period: "Jun 2026 – Aug 2026",
        category: "data-ops",
        categoryLabel: "Data & Census Ops",
        tagline: "High-accuracy field interviewing, cross-checking, and digital capture across 600+ pre-listed entities.",
        context:
          "National Economic Census 2026 field operations across Lampung using the official BPS FASIH mobile/digital platform.",
        problem:
          "Large-scale demographic and business records require consistent verification in the field to avoid missing or inconsistent entries under strict reporting deadlines.",
        role: "Petugas Sensus Ekonomi 2026 (Field Enumerator)",
        approach:
          "Planned independent daily coverage routes, conducted structured interviews with households and business owners, and cross-checked every submission inside BPS FASIH before final sync.",
        outcome:
          "Recorded, verified, and digitized profiles for more than 600 pre-listed entities on schedule while maintaining data completeness.",
        tools: ["BPS FASIH", "Data Verification", "Field Operations", "Structured Interviewing"],
        image: imgs.dataAnalytics,
        imageAlt: "Analytical data workspace representing Economic Census 2026 digitization",
      },
      {
        id: "bjf-archive-reporting",
        title: "Archive Standardization & Visual Reporting Workflow",
        organization: "Berkah Jaya Furniture",
        period: "Nov 2023 – Sep 2024",
        category: "hr-admin",
        categoryLabel: "Admin & Reporting",
        tagline: "Transforming fragmented spreadsheets into an accurate archive and transparent visual reporting system.",
        context:
          "Contract administrative support role covering daily operational records and management reporting in Greater Bandar Lampung.",
        problem:
          "Manual record-keeping created inconsistent archives and slow document preparation across operational teams.",
        role: "Administrative Support",
        approach:
          "Restructured Excel and Google Sheets templates with consistent taxonomy and validation checks, introduced digital documentation steps, and built clear visual summary reports.",
        outcome:
          "Improved archive accuracy by 82% and documentation process efficiency by 30%, strengthening internal operational transparency.",
        tools: ["Microsoft Excel", "Google Sheets", "Data Visualization", "Digital Workflows"],
        image: imgs.workspace,
        imageAlt: "Minimal desk setup symbolizing structured spreadsheet and documentation workflows",
      },
      {
        id: "al-azhar-academic-admin",
        title: "Academic Digital Administration Workflow",
        organization: "Al Azhar Islamic School Indonesia",
        period: "Aug 2023 – Oct 2023",
        category: "systems",
        categoryLabel: "Systems & e-Filing",
        tagline: "Accelerating academic data entry and internal IT maintenance in an educational environment.",
        context:
          "On-site IT Support internship supporting academic administrative staff and day-to-day school systems.",
        problem:
          "Repetitive manual academic data input slowed administrative turnaround and increased routine maintenance overhead.",
        role: "IT Support Intern",
        approach:
          "Mapped existing academic input workflows, assisted in rolling out a structured digital administration system, performed routine data maintenance, and documented improvement proposals.",
        outcome:
          "Accelerated academic data input processes by up to 30% while improving day-to-day workflow reliability.",
        tools: ["Digital Administration", "IT Support", "Data Maintenance", "Process Mapping"],
        image: imgs.techInfrastructure,
        imageAlt: "Clean technical workspace representing school IT infrastructure support",
      },
      {
        id: "tomoro-location-db",
        title: "Strategic Site Survey & Expansion Location Database",
        organization: "TOMORO COFFEE",
        period: "Oct 2024 – Oct 2025",
        category: "business-ops",
        categoryLabel: "Business Operations",
        tagline: "End-to-end site assessment, location intelligence database, and leasing document verification.",
        context:
          "Full-time Business Development Operations supporting retail store expansion across Lampung.",
        problem:
          "Expansion decisions depended on verified physical measurements, ownership history, tax/lease completeness, and comparable site reports.",
        role: "Business Development Operations",
        approach:
          "Conducted field site surveys, compiled maps and structured assessment reports, maintained a centralized database of prospective locations, and coordinated lease/handover documentation with property owners.",
        outcome:
          "Delivered verified location intelligence and complete legal/handover dossiers to support store expansion decisions.",
        tools: ["Location Database", "Survey Reporting", "Mapping", "Legal & Lease Compliance"],
        image: imgs.operationsOffice,
        imageAlt: "Collaborative office representing business development site analysis",
      },
    ],
  },
  skills: {
    eyebrow: "04 / Skills & Expertise",
    heading: "Capabilities Grounded in Practice",
    subheading:
      "Organized by operational domain with transparent experience levels — never arbitrary percentage bars.",
    levelLegend: {
      practiced: "Experienced in practice",
      familiar: "Familiar with",
      developing: "Currently developing",
    },
    groups: [
      {
        id: "hr-admin",
        title: "Human Resources & Administration",
        subtitle: "Employee records, HRMS/HRIS workflows, onboarding documentation, and compliance.",
        skills: [
          { name: "HR Administration", level: "practiced" },
          { name: "HRMS / HRIS Operations", level: "practiced" },
          { name: "Employee Personnel Records", level: "practiced" },
          { name: "Digital Documentation & e-Filing", level: "practiced" },
          { name: "Administrative Workflow Optimization", level: "practiced" },
          { name: "Employee Administrative Support", level: "practiced" },
        ],
      },
      {
        id: "it-support",
        title: "IT & Technical Support",
        subtitle: "Keeping day-to-day internal software, workstations, and digital tools reliable.",
        skills: [
          { name: "Hardware & Software Troubleshooting", level: "practiced" },
          { name: "Technical Support", level: "practiced" },
          { name: "System Maintenance", level: "practiced" },
          { name: "Digital Tool Optimization", level: "practiced" },
          { name: "IT Infrastructure Fundamentals", level: "familiar" },
        ],
      },
      {
        id: "data-analytics",
        title: "Data Analysis & Visualization",
        subtitle: "Turning operational records into clean datasets and decision-ready reports.",
        skills: [
          { name: "Microsoft Excel", level: "practiced" },
          { name: "Google Sheets", level: "practiced" },
          { name: "Data Collection & Verification", level: "practiced" },
          { name: "Data Entry & Integrity", level: "practiced" },
          { name: "Data Visualization", level: "familiar" },
          { name: "Looker Studio", level: "familiar" },
          { name: "Power BI", level: "developing" },
        ],
      },
      {
        id: "system-analysis",
        title: "Software Engineering & System Analysis",
        subtitle: "Information Systems modeling and practical web/application foundations.",
        skills: [
          { name: "System Design & Requirements", level: "familiar" },
          { name: "Flowcharts", level: "practiced" },
          { name: "Entity Relationship Diagrams (ERD)", level: "familiar" },
          { name: "Use Case Diagrams", level: "familiar" },
          { name: "CRUD Web Development", level: "familiar" },
        ],
      },
      {
        id: "databases",
        title: "Database Management",
        subtitle: "Structured relational data modeling and querying.",
        skills: [
          { name: "Structured Query Language (SQL)", level: "familiar" },
          { name: "MySQL", level: "familiar" },
          { name: "SQL Server", level: "developing" },
          { name: "PostgreSQL", level: "developing" },
        ],
      },
      {
        id: "tools",
        title: "Tools & Productivity",
        subtitle: "Everyday collaboration, documentation, design, and version-control environments.",
        skills: [
          { name: "Microsoft Office", level: "practiced" },
          { name: "Google Workspace", level: "practiced" },
          { name: "Notion", level: "practiced" },
          { name: "GitHub", level: "familiar" },
          { name: "Figma", level: "familiar" },
        ],
      },
    ],
  },
  education: {
    eyebrow: "05 / Education & Credentials",
    heading: "Academic Foundation, Leadership & Certifications",
    university: "UIN Raden Intan Lampung",
    degree: "Bachelor's Degree in Information Systems (Sistem Informasi)",
    period: "2020 – 2025",
    location: "Bandar Lampung, Indonesia",
    narrative: [
      "Built a multidisciplinary foundation across systems analysis, database management, business processes, and information technology.",
      "Through student organization leadership and community service coordination, strengthened practical skills in organizing people, coordinating events, communicating clearly, and delivering shared objectives.",
    ],
    campusAlt: "University library and academic architecture representing Information Systems studies",
    leadershipHeading: "Leadership & Organizations",
    leadership: [
      {
        role: "Head of Events Division",
        organization: "Student Association of Information Systems",
        period: "Campus Organization",
        description:
          "Planned and coordinated student association programs, cross-division schedules, and event execution.",
      },
      {
        role: "Community Service Program Coordinator",
        organization: "KKN 2022 — UIN Raden Intan Lampung",
        period: "2022",
        description:
          "Led a student team in coordinating community-based programs, stakeholder communication, and local activity delivery.",
      },
    ],
    languagesHeading: "Languages",
    languages: [
      { name: "Indonesian", proficiency: "Native" },
      { name: "English", proficiency: "Intermediate (TOAFL EPT-510)" },
    ],
    certificationsHeading: "Certifications & Professional Development",
    certificationsSubheading: "Nine verified credentials across data, AI, SQL, Python, frontend fundamentals, language proficiency, and workplace competencies.",
    viewCertificate: "View details",
    certModalNote:
      "Official certificate scan can be attached directly without changing this layout. All dates and issuers reflect verified records.",
    certifications: [
      {
        id: "cert-gnik-2026",
        title:
          "Digital Disruption & Transformation, Social Influence, Emotional Intelligence, Digital Literacy, Adaptability, Self-Efficacy, Emotional Resilience & Integrity at Work",
        issuer: "Gerakan Nasional Indonesia Kompeten (GNIK)",
        year: "2026",
        category: "Workplace & Leadership",
        summary:
          "Comprehensive workplace competency credential covering digital literacy, adaptability, emotional intelligence, and professional integrity.",
      },
      {
        id: "cert-toafl-2026",
        title: "TOAFL EPT-510",
        issuer: "UIN Raden Intan Lampung Language Development Center",
        year: "2026",
        category: "Language Proficiency",
        summary: "Verified English Proficiency Test (EPT) score of 510 issued by UIN Raden Intan Lampung.",
      },
      {
        id: "cert-bps-se2026",
        title: "MOOC Pelatihan Petugas SE2026",
        issuer: "Badan Pusat Statistik",
        year: "2026",
        category: "Census & Data Operations",
        summary:
          "Official Badan Pusat Statistik training covering Economic Census 2026 methodology, interviewing standards, and FASIH digital data collection.",
      },
      {
        id: "cert-dicoding-fabric",
        title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
        issuer: "Dicoding",
        year: "2026",
        category: "Data Science",
        summary: "Applied data science workflows and analytics fundamentals using Microsoft Fabric.",
      },
      {
        id: "cert-dicoding-ds",
        title: "Belajar Dasar Data Science",
        issuer: "Dicoding",
        year: "2026",
        category: "Data Science",
        summary: "Foundational concepts in data science workflows, analysis, and data-driven problem solving.",
      },
      {
        id: "cert-dicoding-ai",
        title: "Belajar Dasar AI",
        issuer: "Dicoding",
        year: "2026",
        category: "Artificial Intelligence",
        summary: "Core principles of artificial intelligence, machine learning concepts, and responsible application.",
      },
      {
        id: "cert-dicoding-python",
        title: "Memulai Pemrograman dengan Python",
        issuer: "Dicoding",
        year: "2026",
        category: "Programming",
        summary: "Structured Python programming fundamentals for data processing and scripting.",
      },
      {
        id: "cert-dicoding-sql",
        title: "Belajar Dasar Structured Query Language (SQL)",
        issuer: "Dicoding",
        year: "2026",
        category: "Databases",
        summary: "Relational database fundamentals, querying, filtering, and structured data management with SQL.",
      },
      {
        id: "cert-myskill-fe",
        title: "Introduction to Frontend",
        issuer: "MySkill",
        year: "2023",
        category: "Web Fundamentals",
        summary: "Foundational web interface principles covering HTML, CSS, and frontend structure.",
      },
    ],
  },
  contact: {
    eyebrow: "06 / Contact",
    heading: "Let's Connect",
    subheading:
      "Open to conversations around HR Administration, HRIS/HRMS operations, IT Support, and data-driven administrative process improvement.",
    directChannelHeading: "Primary Professional Channel",
    linkedInCta: "Visit LinkedIn Profile",
    linkedInSub: "linkedin.com/in/sabrianeka",
    locationLabel: "Based in",
    locationValue: "Bandar Lampung, Lampung, Indonesia",
    availabilityLabel: "Focus",
    availabilityValue: "HR Administration · HRIS/HRMS · IT Support · Data Operations",
    formHeading: "Compose an Inquiry Brief",
    formHonestNote:
      "This is a static portfolio without a backend server. Submitting validates and prepares your formatted message so you can copy it directly into LinkedIn — it does not transmit data to any third-party server.",
    fields: {
      name: "Your Name",
      namePlaceholder: "e.g., Nadia Pratama",
      email: "Your Email",
      emailPlaceholder: "e.g., nadia@company.com",
      subject: "Topic / Role",
      subjectPlaceholder: "e.g., HRIS & HR Administration Opportunity",
      message: "Message",
      messagePlaceholder: "Share a brief overview of the role, team, or collaboration topic...",
    },
    errors: {
      nameRequired: "Please enter your name (at least 2 characters).",
      emailInvalid: "Please enter a valid email address.",
      subjectRequired: "Please enter a brief topic or subject.",
      messageTooShort: "Please write at least 15 characters so your inquiry is clear.",
    },
    submitButton: "Prepare Inquiry Brief",
    briefReadyHeading: "Your inquiry brief is ready to send",
    briefHonestExplanation:
      "No message has been sent automatically. Copy the formatted brief below and paste it into a LinkedIn message to Sabrian.",
    copyMessageButton: "Copy Brief",
    copiedFeedback: "Copied to clipboard",
    openLinkedInWithBrief: "Open LinkedIn",
    openEmailClient: "Open Email Draft",
    resetForm: "Edit Message",
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
    tagline: "Your expectations are my daily side quests.",
  },
};
