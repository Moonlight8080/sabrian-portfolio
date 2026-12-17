/**
 * Centralized, verified asset manifest for sabrian-portfolio.
 * All paths with spaces are safely URI-encoded so Vite and Vercel CDN serve them cleanly.
 */

const enc = (path: string): string => encodeURI(path);

export const assetManifest = {
  portrait: {
    src: enc("/assets/profile/1000001407.png"),
    webpSrc: enc("/assets/profile/1000001407-opt.webp"),
    width: 1080,
    height: 1441,
    isPlaceholder: false,
  },
  documents: {
    cv: {
      src: enc("/assets/documents/cv-sabrian-eka-putra.pdf"),
      downloadName: "CV-Sabrian-Eka-Putra.pdf",
    },
  },
  editorial: {
    bpsPortal: {
      src: enc("/assets/editorial/LPNK Digital e-Filing PPID Portal Support.png"),
      webpSrc: enc("/assets/editorial/LPNK Digital e-Filing PPID Portal Support-opt.webp"),
      fit: "contain" as const,
      position: "object-center",
    },
    bpsFasih: {
      src: enc("/assets/editorial/Economic Census 2026 SE2026 Field Data Digitization.png"),
      webpSrc: enc("/assets/editorial/Economic Census 2026 SE2026 Field Data Digitization-opt.webp"),
      fit: "contain" as const,
      position: "object-center",
    },
    bjfReporting: {
      src: enc("/assets/editorial/Archive Standardization Visual Reporting Workflow.webp"),
      webpSrc: undefined,
      fit: "cover" as const,
      position: "object-center",
    },
    uinLogo: {
      src: enc("/assets/editorial/logo uin.jpg"),
      width: 554,
      height: 554,
    },
    operationsOffice: {
      src: enc("/assets/editorial/operations-office.webp"),
      webpSrc: undefined,
      fit: "cover" as const,
      position: "object-center",
    },
    techInfrastructure: {
      src: enc("/assets/editorial/tech-infrastructure.webp"),
      webpSrc: undefined,
      fit: "cover" as const,
      position: "object-center",
    },
    workspaceMinimal: {
      src: enc("/assets/editorial/workspace-minimal.webp"),
      webpSrc: undefined,
      fit: "cover" as const,
      position: "object-center",
    },
  },
  certificates: {
    bpsMoocSe2026: {
      src: enc("/assets/certificates/sertifikat_bps_mooc_se2026.jpg"),
      width: 1684,
      height: 1191,
    },
    maganghubBps: {
      src: enc("/assets/certificates/sertifikat_maganghub - Sabrian Eka Putra-1.jpg"),
      width: 1683,
      height: 1190,
    },
    essentialAdaptability: {
      src: enc("/assets/certificates/Essential Skills - Adaptability-1.jpg"),
      width: 1683,
      height: 1191,
    },
    essentialDesignThinking: {
      src: enc("/assets/certificates/Essential Skills - Design Thinking-1.jpg"),
      width: 1683,
      height: 1191,
    },
    dicodingFabric: {
      src: enc(
        "/assets/certificates/sertifikat_course_902_Belajar Penerapan Data Science dengan Microsoft Fabric-1.jpg"
      ),
      width: 1683,
      height: 1190,
    },
    dicodingPython: {
      src: enc("/assets/certificates/sertifikat_course_Memulai Pemrograman dengan Python-1.jpg"),
      width: 1683,
      height: 1190,
    },
    dicodingSql: {
      src: enc("/assets/certificates/sertifikat_course_Belajar Dasar SQL-1.jpg"),
      width: 1684,
      height: 1191,
    },
    dicodingDataScience: {
      src: enc("/assets/certificates/sertifikat_course_Belajar Dasar Data Science-1.jpg"),
      width: 1683,
      height: 1190,
    },
    dicodingFinancialLiteracy: {
      src: enc("/assets/certificates/sertifikat_course_Introduction to Financial Literacy-1.jpg"),
      width: 1683,
      height: 1190,
    },
    dicodingAi: {
      src: enc("/assets/certificates/sertifikat_course_Belajar Dasar AI-1.jpg"),
      width: 1683,
      height: 1190,
    },
    uinEpt510: {
      src: enc("/assets/certificates/Sertifikat Toafl - Sabrian Eka Putra-1.jpg"),
      width: 1440,
      height: 1012,
    },
    myskillFrontend: {
      src: enc("/assets/certificates/Sabrian Eka Putra  - E-Certif SC Introduction to Frontend-1.jpg"),
      width: 1440,
      height: 810,
    },
  },
  awards: {
    bpsVideoJuara1: {
      src: enc("/assets/awards/bps-se2026-video-juara-1.jpg"),
      width: 1600,
      height: 1131,
    },
    bmbkVideoFavorit: {
      src: enc("/assets/awards/bmbk-lampung-video-juara-favorit.jpg"),
      width: 1600,
      height: 1200,
    },
  },
} as const;
