/**
 * Central Profile Portrait & Asset Configuration
 *
 * HOW TO REPLACE THE TEMPORARY PORTRAIT WITH YOUR REAL PHOTOGRAPH:
 * 1. Save your real portrait (recommended: 800x1000 WebP/JPG, 4:5 vertical crop)
 *    as `public/assets/profile/profile-active.webp` (replacing the existing file).
 * 2. Change `isPlaceholder` below from `true` to `false`.
 * 3. Update `credit` if desired (or remove it). No component edits required.
 */
export const profileConfig = {
  fullName: "Sabrian Eka Putra",
  preferredName: "Rian",
  pronouns: "He/Him",
  linkedInUrl: "https://www.linkedin.com/in/sabrianeka",
  portrait: {
    src: "/assets/profile/profile-active.webp",
    width: 800,
    height: 1000,
    isPlaceholder: true,
    sourceUrl: "https://unsplash.com/photos/man-in-black-crew-neck-t-shirt-iFgRcqHznqg",
    license: "Unsplash License (Free for web use)",
  },
  editorialImages: {
    workspace: "/assets/editorial/workspace-minimal.webp",
    dataAnalytics: "/assets/editorial/data-analytics.webp",
    architectureSystems: "/assets/editorial/architecture-systems.webp",
    techInfrastructure: "/assets/editorial/tech-infrastructure.webp",
    operationsOffice: "/assets/editorial/operations-office.webp",
    campusArchitecture: "/assets/editorial/campus-architecture.webp",
  },
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || "",
} as const;
