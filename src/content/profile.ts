import type { PortfolioData } from "@/types/profile";

export const LINKEDIN_URL = "https://www.linkedin.com/in/sabrianeka";

export const portfolioData: PortfolioData = {
  meta: {
    title:
      "Sabrian Eka Putra — HR Administration, IT Support & Information Systems",
    description:
      "Explore the professional portfolio of Sabrian Eka Putra, an Information Systems graduate with experience in HR administration, IT support, data management, and operational improvement.",
    keywords: [
      "Sabrian Eka Putra",
      "Rian Sabrian",
      "HR Administration",
      "IT Support",
      "Information Systems",
      "UIN Raden Intan Lampung",
      "Badan Pusat Statistik",
      "Sensus Ekonomi 2026",
      "Bandar Lampung",
      "Data Management",
      "Workflow Optimization",
    ],
    locale: "en_US",
  },
  nav: [
    { id: "about", label: "About", code: "01" },
    { id: "skills", label: "Skills", code: "02" },
    { id: "experience", label: "Experience", code: "03" },
    { id: "projects", label: "Projects", code: "04" },
    { id: "education", label: "Education", code: "05" },
    { id: "contact", label: "Contact", code: "06" },
  ],
  hero: {
    greeting: "HELLO, I'M",
    fullName: "SABRIAN EKA PUTRA.",
    preferredName: "Rian",
    pronouns: "He/Him",
    monogram: "SEP",
    kineticLine: ["People.", "Processes.", "Data.", "Technology."],
    roleLabel: "Human Resources Administrator & IT Support",
    headline:
      "Human Resources Administrator & IT Support | Information Systems Graduate | Data & Operations Enthusiast",
    intro:
      "I work at the intersection of human resources, information systems, and operational technology — connecting people, data, and processes to make everyday work better.",
    tagline: "Your expectations are my daily side quests.",
    location: "Bandar Lampung, Indonesia",
    primaryCta: {
      label: "Explore Selected Work",
      href: "#projects",
    },
    secondaryCta: {
      label: "Connect on LinkedIn",
      href: LINKEDIN_URL,
    },
    portrait: {
      src: "/assets/profile/profile-main.webp",
      alt: "Portrait of Sabrian Eka Putra (Rian)",
      caption: "Sabrian Eka Putra · Preferred name: Rian",
      slotLabel: "Hero Portrait",
      recommendedSize: "1000 × 1250 px (4:5 WebP)",
    },
    quickMeta: [
      { label: "Current Role", value: "HR Administrator · pramitalab.id" },
      {
        label: "Education",
        value: "B.Sc. Information Systems · UIN Raden Intan Lampung",
      },
      { label: "Location", value: "Bandar Lampung, Indonesia" },
    ],
  },
  about: {
    centralNarrative:
      "I connect people, processes, data, and technology to make everyday operations work better.",
    pullQuote:
      "Effective operations depend on accurate information, reliable systems, good communication, and people who are willing to solve problems.",
    paragraphs: [
      "I am an Information Systems graduate from UIN Raden Intan Lampung with a multidisciplinary professional background spanning human resources administration, technical support, data management, business operations, and administrative process improvement.",
      "My journey has taken me through healthcare services, government administration, education, business development, and customer-facing operations.",
      "Across these experiences, I have learned that effective operations depend on accurate information, reliable systems, good communication, and people who are willing to solve problems.",
      "I enjoy understanding how systems work, identifying opportunities for improvement, and using technology and data to make everyday processes more efficient.",
      "I believe that technology should simplify work, improve accuracy, and create meaningful value for people.",
    ],
    pillars: [
      {
        word: "PEOPLE.",
        index: "01",
        caption: "HR administration, onboarding & respondent trust",
      },
      {
        word: "PROCESSES.",
        index: "02",
        caption: "Digital e-filing, compliance & workflow clarity",
      },
      {
        word: "DATA.",
        index: "03",
        caption: "Field collection, verification & visual reporting",
      },
      {
        word: "TECHNOLOGY.",
        index: "04",
        caption: "HRMS, internal portals, SQL & IT support",
      },
    ],
    workspaceImage: {
      src: "/assets/profile/profile-secondary.webp",
      fallbackSrc: "/assets/editorial/workspace-minimal.webp",
      alt: "Clean architectural office workspace reflecting operational clarity and systems discipline",
      caption: "Editorial workspace — ready for personal portrait override",
      slotLabel: "About Visual",
      recommendedSize: "1200 × 800 px (WebP)",
      isEditorialFallback: true,
    },
    identityFacts: [
      { label: "Preferred Name", value: "Rian (He/Him)" },
      { label: "Location", value: "Bandar Lampung, Lampung, Indonesia" },
      {
        label: "Degree",
        value: "Bachelor's Degree, Sistem Informasi (2020 – 2025)",
      },
      {
        label: "Personal Tagline",
        value: "Your expectations are my daily side quests.",
      },
    ],
  },
  highlights: [
    {
      id: "se2026-entities",
      rawValue: 600,
      suffix: "+",
      displayValue: "600+",
      organizationTag: "Badan Pusat Statistik · SE2026",
      title: "Pre-Listed Entities Handled",
      description:
        "Pre-listed entities handled during Economic Census 2026 field data collection using the BPS FASIH application.",
    },
    {
      id: "bps-retention",
      rawValue: 30,
      suffix: "%",
      displayValue: "30%",
      organizationTag: "Badan Pusat Statistik · Internship",
      title: "Data Retention Accuracy",
      description:
        "Improvement in administrative data retention accuracy through the e-filing platform/system during the BPS internship.",
    },
    {
      id: "berkah-archive",
      rawValue: 82,
      suffix: "%",
      displayValue: "82%",
      organizationTag: "Berkah Jaya Furniture · Archive",
      title: "Archive Accuracy Gain",
      description:
        "Improvement in archive accuracy through administrative data management at Berkah Jaya Furniture.",
    },
    {
      id: "berkah-efficiency",
      rawValue: 30,
      suffix: "%",
      displayValue: "30%",
      organizationTag: "Berkah Jaya Furniture · Documentation",
      title: "Documentation Efficiency",
      description:
        "Improvement in documentation process efficiency at Berkah Jaya Furniture.",
    },
  ],
  expertise: [
    {
      id: "hr-admin",
      code: "01",
      title: "Human Resources & Administration",
      subtitle:
        "People-centered operational support, personnel accuracy, and structured internal administration.",
      skills: [
        "HR Administration",
        "HRMS",
        "Employee Personnel Records",
        "Digital Documentation",
        "Data Management",
        "Administrative Workflow Optimization",
        "Employee Administrative Support",
      ],
    },
    {
      id: "it-support",
      code: "02",
      title: "IT & Technical Support",
      subtitle:
        "Keeping daily tools, internal platforms, and user workflows dependable and responsive.",
      skills: [
        "Hardware and Software Troubleshooting",
        "IT Infrastructure Fundamentals",
        "Technical Support",
        "System Maintenance",
        "Digital Tool Optimization",
      ],
    },
    {
      id: "data-analysis",
      code: "03",
      title: "Data Analysis & Visualization",
      subtitle:
        "Turning field records, spreadsheets, and administrative logs into clear visual decisions.",
      skills: [
        "Microsoft Excel",
        "Google Sheets",
        "Looker Studio",
        "Power BI",
        "Data Collection",
        "Data Entry",
        "Data Visualization",
      ],
    },
    {
      id: "software-engineering",
      code: "04",
      title: "Software Engineering & System Analysis",
      subtitle:
        "Information Systems fundamentals bridging operational requirements and structured system blueprints.",
      skills: [
        "System Design",
        "Flowcharts",
        "Entity Relationship Diagrams",
        "Use Case Diagrams",
        "CRUD Development",
      ],
    },
    {
      id: "database-management",
      code: "05",
      title: "Database Management",
      subtitle:
        "Relational schema discipline, structured querying, and dependable record integrity.",
      skills: [
        "MySQL",
        "SQL Server",
        "PostgreSQL",
        "Structured Query Language",
      ],
    },
    {
      id: "tools-productivity",
      code: "06",
      title: "Tools & Productivity",
      subtitle:
        "Collaborative workspaces, version control, wireframing, and office documentation suites.",
      skills: [
        "GitHub",
        "Google Workspace",
        "Notion",
        "Figma",
        "Microsoft Office",
      ],
    },
  ],
  experiences: [
    {
      id: "pramita-hr-admin",
      index: "01",
      role: "Human Resources Administrator",
      organization: "pramitalab.id",
      employmentType: "Full-time",
      period: "October 2026 – Present",
      location: "Bandar Lampung, Lampung, Indonesia",
      workMode: "On-site",
      defaultExpanded: true,
      description:
        "Detail-oriented HR Administration professional delivering reliable operational support, employee data accuracy, and digital record management within healthcare services. Combines human resources operational fundamentals with a Bachelor's background in Information Systems to streamline HRMS workflows, digital documentation, and administrative processes.",
      responsibilities: [
        "Manage end-to-end HR documentation and employee personnel records.",
        "Maintain employee data accuracy, confidentiality, and organizational compliance.",
        "Maintain centralized employee databases using HRMS and Microsoft Excel.",
        "Optimize document organization and digital administration workflows.",
        "Support onboarding documentation and official correspondence.",
        "Handle employee administrative inquiries.",
        "Assist with HR software maintenance and basic technical troubleshooting.",
      ],
      focusTags: [
        "HR Administration",
        "HRMS Workflows",
        "Employee Personnel Records",
        "IT & Software Support",
        "Microsoft Excel",
      ],
      logo: {
        src: "/assets/logos/pramita-logo.svg",
        alt: "pramitalab.id company logo",
        caption: "pramitalab.id",
        slotLabel: "pramitalab.id Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/pramita-office.webp",
          alt: "HR administration and operational environment at pramitalab.id",
          caption: "Healthcare HR Administration & HRMS Operations",
          slotLabel: "Experience Photo · pramitalab.id",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "bps-se2026",
      index: "02",
      role: "Petugas Sensus Ekonomi 2026 (SE2026)",
      organization: "Badan Pusat Statistik",
      employmentType: "Seasonal",
      period: "June 2026 – August 2026",
      location: "Lampung, Indonesia",
      workMode: "On-site",
      defaultExpanded: true,
      responsibilities: [
        "Conducted end-to-end field data collection using the official BPS FASIH application.",
        "Recorded and digitized demographic and business profiles of more than 600 pre-listed entities.",
        "Cross-checked and verified field information to maintain data integrity, accuracy, and completeness.",
        "Applied communication and interviewing skills when interacting with households and business owners.",
        "Independently managed field activities and documentation to meet collection deadlines.",
      ],
      focusTags: [
        "BPS FASIH Application",
        "600+ Pre-Listed Entities",
        "Field Data Verification",
        "Interviewing",
      ],
      logo: {
        src: "/assets/logos/bps-logo.svg",
        alt: "Badan Pusat Statistik official logo",
        caption: "Badan Pusat Statistik",
        slotLabel: "BPS Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/bps-fieldwork.webp",
          alt: "Field data collection activities during Sensus Ekonomi 2026",
          caption: "SE2026 Field Data Collection & Enumeration",
          slotLabel: "SE2026 Field Activity Photo",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
        {
          src: "/assets/experience/bps-se2026-competition.webp",
          alt: "SE2026 outreach and competition documentation at BPS Lampung",
          caption: "SE2026 Documentation & Competition Materials",
          slotLabel: "SE2026 Documentation",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "bps-internship",
      index: "03",
      role: "Analysis of Administrative Support and Internal Systems",
      organization: "Badan Pusat Statistik",
      employmentType: "Internship",
      period: "November 2025 – May 2026",
      location: "Bandar Lampung, Indonesia",
      workMode: "Hybrid",
      responsibilities: [
        "Developed and implemented a digital e-filing platform/system for LPNK administrative documents.",
        "Improved data retention accuracy by 30%.",
        "Managed and verified LPNK internal inventory assets using Microsoft Excel and e-BMN.",
        "Analyzed official correspondence workflows.",
        "Recommended procedural improvements to accelerate administrative responses.",
        "Contributed to the PPID internal website/portal.",
      ],
      focusTags: [
        "e-Filing Platform",
        "30% Retention Accuracy",
        "e-BMN & Asset Verification",
        "PPID Portal",
      ],
      logo: {
        src: "/assets/logos/bps-logo.svg",
        alt: "Badan Pusat Statistik official logo",
        caption: "Badan Pusat Statistik",
        slotLabel: "BPS Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/bps-internship.webp",
          alt: "Administrative support internship activities at Badan Pusat Statistik",
          caption: "BPS Internship Documentation",
          slotLabel: "BPS Internship Photo",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
        {
          src: "/assets/experience/bps-efiling-preview.webp",
          alt: "e-Filing administrative platform interface preview",
          caption: "LPNK Digital e-Filing System Preview",
          slotLabel: "e-Filing Screenshot",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "tomoro-coffee",
      index: "04",
      role: "Business Development Operations",
      organization: "TOMORO COFFEE",
      employmentType: "Full-time",
      period: "October 2024 – October 2025",
      location: "Lampung, Indonesia",
      workMode: "Hybrid",
      responsibilities: [
        "Surveyed and assessed potential business locations.",
        "Verified site measurements and collected location data.",
        "Researched location history, ownership status, and potential.",
        "Prepared comprehensive survey reports, maps, and supporting documents.",
        "Developed strategies for identifying and assessing potential business locations.",
        "Maintained a database of strategic locations.",
        "Communicated and negotiated with property owners and stakeholders.",
        "Ensured completeness of legal documents related to leasing, ownership, taxes, and handover conditions.",
      ],
      focusTags: [
        "Site Survey & Mapping",
        "Location Database",
        "Stakeholder Negotiation",
        "Lease & Legal Completeness",
      ],
      logo: {
        src: "/assets/logos/tomoro-logo.svg",
        alt: "TOMORO COFFEE logo",
        caption: "TOMORO COFFEE",
        slotLabel: "TOMORO COFFEE Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/tomoro-survey.webp",
          alt: "Site survey and field measurement assessment for TOMORO COFFEE",
          caption: "Field Location Survey & Assessment",
          slotLabel: "Survey Photo",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
        {
          src: "/assets/experience/tomoro-map.webp",
          alt: "Location mapping and site documentation",
          caption: "Site Mapping & Supporting Documentation",
          slotLabel: "Location Map",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "berkah-jaya-furniture",
      index: "05",
      role: "Administrative Support",
      organization: "Berkah Jaya Furniture",
      employmentType: "Contract",
      period: "November 2023 – September 2024",
      location: "Greater Bandar Lampung",
      workMode: "Hybrid",
      responsibilities: [
        "Optimized administrative data management using Excel and Google Sheets.",
        "Improved archive accuracy by 82%.",
        "Improved documentation process efficiency by 30%.",
        "Developed data analysis and visualization-based reporting.",
        "Supported the design and implementation of digital workflows.",
        "Improved transparency and operational efficiency.",
      ],
      focusTags: [
        "82% Archive Accuracy",
        "30% Documentation Efficiency",
        "Excel & Google Sheets",
        "Digital Workflows",
      ],
      logo: {
        src: "/assets/logos/berkah-jaya-logo.svg",
        alt: "Berkah Jaya Furniture logo",
        caption: "Berkah Jaya Furniture",
        slotLabel: "Berkah Jaya Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/berkah-jaya-work.webp",
          alt: "Administrative data management and reporting work at Berkah Jaya Furniture",
          caption: "Archive Structuring & Visual Reporting",
          slotLabel: "Berkah Jaya Work",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "al-azhar-it-support",
      index: "06",
      role: "IT Support",
      organization: "Al Azhar Islamic School Indonesia",
      employmentType: "Internship",
      period: "August 2023 – October 2023",
      location: "Greater Bandar Lampung",
      workMode: "On-site",
      responsibilities: [
        "Implemented a digital administration system that accelerated academic data input processes by up to 30%.",
        "Conducted data maintenance.",
        "Analyzed operational workflows.",
        "Recommended system improvements to improve administrative efficiency.",
      ],
      focusTags: [
        "Digital Administration System",
        "Up to 30% Faster Data Input",
        "Data Maintenance",
        "Workflow Analysis",
      ],
      logo: {
        src: "/assets/logos/al-azhar-logo.svg",
        alt: "Al Azhar Islamic School Indonesia logo",
        caption: "Al Azhar Islamic School Indonesia",
        slotLabel: "Al Azhar Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/al-azhar-it-support.webp",
          alt: "IT support and academic administration workflow activities at Al Azhar",
          caption: "Academic IT Support & System Implementation",
          slotLabel: "Al Azhar IT Support",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
    {
      id: "trans-studio-frontliner",
      index: "07",
      role: "Frontliner & Data Entry",
      organization: "Trans Studio",
      employmentType: "Part-time",
      period: "October 2022 – April 2023",
      location: "Greater Bandar Lampung",
      workMode: "On-site",
      responsibilities: [
        "Managed ticket sales and card top-ups through POS systems.",
        "Monitored ride utilization and visitor numbers.",
        "Maintained operational data records.",
        "Collaborated with operations teams to develop data-driven promotional insights.",
        "Supported initiatives aimed at improving visitor satisfaction by 15%.",
      ],
      focusTags: [
        "POS Systems",
        "Operational Data Records",
        "Visitor Flow Monitoring",
        "15% Satisfaction Initiative",
      ],
      logo: {
        src: "/assets/logos/trans-studio-logo.svg",
        alt: "Trans Studio logo",
        caption: "Trans Studio",
        slotLabel: "Trans Studio Logo",
        recommendedSize: "240 × 80 px (SVG)",
      },
      visuals: [
        {
          src: "/assets/experience/trans-studio-work.webp",
          alt: "Frontliner and POS operational data documentation at Trans Studio",
          caption: "Frontliner Operations & Visitor Data Records",
          slotLabel: "Trans Studio Work",
          recommendedSize: "1200 × 800 px (3:2 WebP)",
        },
      ],
    },
  ],
  projects: [
    {
      id: "bps-efiling-ppid",
      index: "01",
      title: "LPNK Digital e-Filing Platform & PPID Portal",
      category: "Systems & Filing",
      organization: "Badan Pusat Statistik (Internship)",
      year: "2025 – 2026",
      shortDescription:
        "Digital administrative document archiving system, internal inventory verification, and PPID portal contribution designed to replace fragmented correspondence tracking.",
      problemOrObjective:
        "LPNK administrative correspondence and internal asset records required faster retrieval, clearer procedural flows, and higher retention accuracy.",
      contribution:
        "Developed and implemented the digital e-filing platform/system, verified LPNK internal inventory assets via Microsoft Excel and e-BMN, analyzed correspondence workflows, and contributed to the PPID internal website/portal.",
      tools: [
        "Digital e-Filing System",
        "Microsoft Excel",
        "e-BMN",
        "PPID Web Portal",
        "Workflow Analysis",
      ],
      mainImage: {
        src: "/assets/projects/bps-efiling-case.webp",
        fallbackSrc: "/assets/editorial/architecture-systems.webp",
        alt: "Modern glass institutional architecture representing structured e-filing and internal systems",
        caption: "Editorial systems visual — replace with e-filing screenshot",
        slotLabel: "Project 01 Cover",
        recommendedSize: "1600 × 1000 px (WebP)",
        isEditorialFallback: true,
      },
      verifiedOutcome:
        "Improved administrative data retention accuracy by 30% and accelerated correspondence response procedures.",
    },
    {
      id: "bps-se2026-fasih",
      index: "02",
      title: "Economic Census 2026 (SE2026) Field Data Operations",
      category: "Data & Operations",
      organization: "Badan Pusat Statistik",
      year: "2026",
      shortDescription:
        "End-to-end field data collection, verification, and digitization across more than 600 pre-listed business and household entities using the official BPS FASIH platform.",
      problemOrObjective:
        "Ensure accurate, verified, and timely baseline economic unit profiles across assigned Lampung enumeration areas.",
      contribution:
        "Executed field interviews with business owners and households, cross-checked entries for integrity and completeness, and digitized over 600 pre-listed records independently within schedule.",
      tools: [
        "BPS FASIH Application",
        "Primary Data Collection",
        "Data Verification",
        "Stakeholder Interviewing",
      ],
      mainImage: {
        src: "/assets/projects/bps-se2026-case.webp",
        fallbackSrc: "/assets/editorial/data-analytics.webp",
        alt: "Structured data visualization dashboard representing statistical verification and analytics",
        caption: "Editorial analytics visual — replace with SE2026 fieldwork photo",
        slotLabel: "Project 02 Cover",
        recommendedSize: "1600 × 1000 px (WebP)",
        isEditorialFallback: true,
      },
      verifiedOutcome:
        "Successfully handled and digitized 600+ pre-listed entities with strict data completeness and deadline adherence.",
    },
    {
      id: "berkah-jaya-workflow",
      index: "03",
      title: "Archive & Visual Reporting Workflow Transformation",
      category: "Data & Operations",
      organization: "Berkah Jaya Furniture",
      year: "2023 – 2024",
      shortDescription:
        "Structured administrative archive modernization, spreadsheet automation, and visual reporting workflows for retail operations.",
      problemOrObjective:
        "Manual recordkeeping reduced archive reliability and slowed down recurring documentation and operational reporting.",
      contribution:
        "Reorganized administrative data management using Microsoft Excel and Google Sheets, built visualization-based reporting, and helped implement streamlined digital workflows.",
      tools: [
        "Microsoft Excel",
        "Google Sheets",
        "Data Visualization",
        "Digital Workflow Design",
      ],
      mainImage: {
        src: "/assets/projects/berkah-jaya-case.webp",
        fallbackSrc: "/assets/editorial/workspace-minimal.webp",
        alt: "Minimalist organized studio workspace representing streamlined archive and reporting processes",
        caption: "Editorial operations visual — replace with reporting dashboard",
        slotLabel: "Project 03 Cover",
        recommendedSize: "1600 × 1000 px (WebP)",
        isEditorialFallback: true,
      },
      verifiedOutcome:
        "Improved archive accuracy by 82% and improved documentation process efficiency by 30%.",
    },
    {
      id: "al-azhar-digital-admin",
      index: "04",
      title: "Academic Digital Administration System",
      category: "IT & Workflow",
      organization: "Al Azhar Islamic School Indonesia",
      year: "2023",
      shortDescription:
        "IT support and digital administration implementation streamlining academic data input, maintenance, and day-to-day school workflow reliability.",
      problemOrObjective:
        "Accelerate repetitive academic data entry and reduce administrative friction across internal school workflows.",
      contribution:
        "Implemented a digital administration system, performed ongoing data maintenance, analyzed operational workflows, and recommended practical system improvements.",
      tools: [
        "Digital Administration System",
        "IT Support",
        "Data Maintenance",
        "Process Analysis",
      ],
      mainImage: {
        src: "/assets/projects/al-azhar-case.webp",
        fallbackSrc: "/assets/editorial/tech-infrastructure.webp",
        alt: "Precision electronic hardware representing IT infrastructure and technical operations",
        caption: "Editorial technology visual — replace with system preview",
        slotLabel: "Project 04 Cover",
        recommendedSize: "1600 × 1000 px (WebP)",
        isEditorialFallback: true,
      },
      verifiedOutcome:
        "Accelerated academic data input processes by up to 30% while improving administrative consistency.",
    },
    {
      id: "tomoro-location-intel",
      index: "05",
      title: "Strategic Location Database & Site Survey Operations",
      category: "Data & Operations",
      organization: "TOMORO COFFEE",
      year: "2024 – 2025",
      shortDescription:
        "Comprehensive retail expansion site scouting, spatial measurement verification, strategic location database management, and lease documentation compliance.",
      problemOrObjective:
        "Support expansion decisions in Lampung with verified site measurements, ownership history, mapping, and complete legal/tax documentation.",
      contribution:
        "Conducted field surveys, prepared comprehensive survey reports and maps, maintained the strategic locations database, negotiated with property owners, and verified leasing/tax/handover documents.",
      tools: [
        "Site Survey & Mapping",
        "Location Database",
        "Stakeholder Negotiation",
        "Legal & Tax Checklist",
      ],
      mainImage: {
        src: "/assets/projects/tomoro-case.webp",
        fallbackSrc: "/assets/editorial/operations-office.webp",
        alt: "Bright commercial office interior representing retail expansion and site evaluation",
        caption: "Editorial site visual — replace with survey map or store photo",
        slotLabel: "Project 05 Cover",
        recommendedSize: "1600 × 1000 px (WebP)",
        isEditorialFallback: true,
      },
      verifiedOutcome:
        "Delivered complete survey dossiers, verified legal/ownership readiness, and an organized strategic location database.",
    },
  ],
  education: {
    institution: "UIN Raden Intan Lampung",
    degree: "Bachelor's Degree, Sistem Informasi",
    period: "2020 – 2025",
    location: "Bandar Lampung, Lampung, Indonesia",
    description:
      "I developed valuable organizational, communication, and leadership experience through student activities and community involvement. In 2022, I served as Community Service Program Coordinator, leading a team and coordinating community-based activities. These experiences strengthened my ability to coordinate people, organize activities, collaborate, and work toward shared objectives.",
    activitiesAndSocieties: [
      "Head of Events Division — Student Association of Information Systems",
      "Community Service Program Coordinator — KKN 2022",
    ],
    logo: {
      src: "/assets/logos/uin-raden-intan-logo.svg",
      alt: "UIN Raden Intan Lampung official university emblem",
      caption: "UIN Raden Intan Lampung",
      slotLabel: "University Emblem",
      recommendedSize: "240 × 240 px (SVG)",
    },
    campusPhoto: {
      src: "/assets/education/university-campus.webp",
      fallbackSrc: "/assets/editorial/campus-architecture.webp",
      alt: "Academic library architecture representing Information Systems studies at UIN Raden Intan Lampung",
      caption: "UIN Raden Intan Lampung — Sistem Informasi (2020 – 2025)",
      slotLabel: "Campus Photograph",
      recommendedSize: "1200 × 800 px (3:2 WebP)",
      isEditorialFallback: true,
    },
  },
  leadership: {
    intro:
      "Leadership outside coursework sharpened my ability to align teammates, organize timelines, and communicate clearly in real community settings.",
    roles: [
      {
        id: "hima-events",
        index: "L—01",
        role: "Head of Events Division",
        organization: "Student Association of Information Systems",
        description:
          "Led event planning and cross-team coordination for student organization programs, balancing schedules, speaker logistics, and collaborative execution.",
        highlights: [
          "Event organization & rundown coordination",
          "Team leadership & delegation",
          "Cross-division communication",
        ],
      },
      {
        id: "kkn-coordinator-2022",
        index: "L—02",
        role: "Community Service Program Coordinator",
        organization: "KKN 2022",
        period: "2022",
        description:
          "Served as Community Service Program Coordinator, leading a student team and coordinating community-based activities toward shared local objectives.",
        highlights: [
          "Team coordination & shared objective planning",
          "Community engagement & stakeholder communication",
          "Program documentation & collaborative delivery",
        ],
      },
    ],
    gallery: [
      {
        src: "/assets/gallery/leadership-hima-events.webp",
        alt: "Student Association of Information Systems event coordination team",
        caption: "Student Association of Information Systems — Events Division",
        slotLabel: "Events Team Photo",
        recommendedSize: "1200 × 800 px (3:2 WebP)",
      },
      {
        src: "/assets/gallery/leadership-kkn-2022.webp",
        alt: "Community Service Program Coordinator (KKN 2022) field collaboration",
        caption: "KKN 2022 — Community Service Coordination",
        slotLabel: "KKN 2022 Team Photo",
        recommendedSize: "1200 × 800 px (3:2 WebP)",
      },
      {
        src: "/assets/gallery/leadership-community.webp",
        alt: "Community engagement and organizational documentation",
        caption: "Community Collaboration & Organizational Documentation",
        slotLabel: "Community Project Photo",
        recommendedSize: "1200 × 800 px (3:2 WebP)",
      },
    ],
  },
  languages: [
    {
      name: "Indonesian",
      proficiency: "Native",
      note: "Primary working language across HR administration, census fieldwork, and stakeholder coordination.",
    },
    {
      name: "English",
      proficiency: "Intermediate",
      note: "Technical documentation, digital platforms, and academic study (supported by TOAFL EPT-510 certification).",
    },
  ],
  certificates: [
    {
      id: "cert-01-gnik",
      index: "01",
      title:
        "Digital Disruption & Transformation, Social Influence, Emotional Intelligence, Digital Literacy, Adaptability, Self-Efficacy, Emotional Resilience and Integrity at Work",
      issuer: "Gerakan Nasional Indonesia Kompeten",
      year: "2026",
      category: "Workplace & Digital Competency",
      image: {
        src: "/assets/certificates/cert-01-gnik-2026.webp",
        alt: "Gerakan Nasional Indonesia Kompeten 2026 certificate",
        caption: "Gerakan Nasional Indonesia Kompeten (2026)",
        slotLabel: "Certificate 01 · GNIK",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-02-toafl",
      index: "02",
      title: "TOAFL EPT-510",
      issuer: "UIN Raden Intan Lampung Language Development Center",
      year: "2026",
      category: "Language Proficiency",
      image: {
        src: "/assets/certificates/cert-02-toafl-ept-510-2026.webp",
        alt: "TOAFL EPT-510 certificate from UIN Raden Intan Lampung Language Development Center",
        caption: "TOAFL EPT-510 · UIN RIL Language Development Center (2026)",
        slotLabel: "Certificate 02 · TOAFL",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-03-se2026",
      index: "03",
      title: "MOOC Pelatihan Petugas SE2026",
      issuer: "Badan Pusat Statistik",
      year: "2026",
      category: "Census & Data Operations",
      image: {
        src: "/assets/certificates/cert-03-bps-se2026-mooc-2026.webp",
        alt: "MOOC Pelatihan Petugas SE2026 certificate from Badan Pusat Statistik",
        caption: "MOOC Pelatihan Petugas SE2026 · BPS (2026)",
        slotLabel: "Certificate 03 · BPS SE2026",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-04-myskill",
      index: "04",
      title: "Introduction to Frontend",
      issuer: "MySkill",
      year: "2023",
      category: "Web Fundamentals",
      image: {
        src: "/assets/certificates/cert-04-myskill-frontend-2023.webp",
        alt: "Introduction to Frontend certificate from MySkill",
        caption: "Introduction to Frontend · MySkill (2023)",
        slotLabel: "Certificate 04 · MySkill",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-05-ai",
      index: "05",
      title: "Belajar Dasar AI",
      issuer: "Dicoding",
      year: "2026",
      category: "AI Foundations",
      image: {
        src: "/assets/certificates/cert-05-dicoding-ai-2026.webp",
        alt: "Belajar Dasar AI certificate from Dicoding",
        caption: "Belajar Dasar AI · Dicoding (2026)",
        slotLabel: "Certificate 05 · Dicoding AI",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-06-ds",
      index: "06",
      title: "Belajar Dasar Data Science",
      issuer: "Dicoding",
      year: "2026",
      category: "Data Science",
      image: {
        src: "/assets/certificates/cert-06-dicoding-data-science-2026.webp",
        alt: "Belajar Dasar Data Science certificate from Dicoding",
        caption: "Belajar Dasar Data Science · Dicoding (2026)",
        slotLabel: "Certificate 06 · Data Science",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-07-fabric",
      index: "07",
      title: "Belajar Penerapan Data Science dengan Microsoft Fabric",
      issuer: "Dicoding",
      year: "2026",
      category: "Microsoft Fabric",
      image: {
        src: "/assets/certificates/cert-07-dicoding-fabric-2026.webp",
        alt: "Belajar Penerapan Data Science dengan Microsoft Fabric certificate from Dicoding",
        caption: "Microsoft Fabric Data Science · Dicoding (2026)",
        slotLabel: "Certificate 07 · MS Fabric",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-08-python",
      index: "08",
      title: "Memulai Pemrograman dengan Python",
      issuer: "Dicoding",
      year: "2026",
      category: "Python Foundations",
      image: {
        src: "/assets/certificates/cert-08-dicoding-python-2026.webp",
        alt: "Memulai Pemrograman dengan Python certificate from Dicoding",
        caption: "Memulai Pemrograman dengan Python · Dicoding (2026)",
        slotLabel: "Certificate 08 · Python",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
    {
      id: "cert-09-sql",
      index: "09",
      title: "Belajar Dasar Structured Query Language (SQL)",
      issuer: "Dicoding",
      year: "2026",
      category: "Databases & SQL",
      image: {
        src: "/assets/certificates/cert-09-dicoding-sql-2026.webp",
        alt: "Belajar Dasar Structured Query Language (SQL) certificate from Dicoding",
        caption: "Belajar Dasar SQL · Dicoding (2026)",
        slotLabel: "Certificate 09 · SQL",
        recommendedSize: "1400 × 1000 px (WebP)",
      },
    },
  ],
  contact: {
    headline: "Have a challenge worth solving?",
    supportingCopy:
      "Let's connect, exchange ideas, and create something meaningful.",
    linkedInUrl: LINKEDIN_URL,
    linkedInHandle: "linkedin.com/in/sabrianeka",
    email: null,
    cvPath: "/assets/cv/sabrian-eka-putra-cv.pdf",
    closingTagline: "Your expectations are my daily side quests.",
    location: "Bandar Lampung, Lampung, Indonesia",
  },
};

/**
 * Collects every personal override / downloadable asset path declared across portfolioData.
 * Editorial stock images in /assets/editorial/ exist permanently as local WebP fallbacks.
 */
export function getAllExpectedAssetPaths(): string[] {
  const paths = new Set<string>();

  paths.add(portfolioData.hero.portrait.src);
  paths.add(portfolioData.about.workspaceImage.src);

  for (const exp of portfolioData.experiences) {
    paths.add(exp.logo.src);
    for (const visual of exp.visuals) {
      paths.add(visual.src);
    }
  }

  for (const proj of portfolioData.projects) {
    paths.add(proj.mainImage.src);
  }

  paths.add(portfolioData.education.logo.src);
  paths.add(portfolioData.education.campusPhoto.src);

  for (const item of portfolioData.leadership.gallery) {
    paths.add(item.src);
  }

  for (const cert of portfolioData.certificates) {
    paths.add(cert.image.src);
  }

  paths.add(portfolioData.contact.cvPath);

  return Array.from(paths);
}
