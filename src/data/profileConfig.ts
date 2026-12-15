import { assetManifest } from "./assetManifest";

/**
 * Central Profile Portrait & Asset Configuration
 * Points to Sabrian's real studio portrait (public/assets/profile/1000001407.png)
 * paired with an optimized WebP delivery variant.
 */
export const profileConfig = {
  fullName: "Sabrian Eka Putra",
  preferredName: "Rian",
  pronouns: "He/Him",
  linkedInUrl: "https://www.linkedin.com/in/sabrianeka",
  portrait: assetManifest.portrait,
  editorialImages: {
    workspace: assetManifest.editorial.workspaceMinimal.src,
    dataAnalytics: assetManifest.editorial.bpsFasih.src,
    architectureSystems: assetManifest.editorial.bpsPortal.src,
    bjfReporting: assetManifest.editorial.bjfReporting.src,
    techInfrastructure: assetManifest.editorial.techInfrastructure.src,
    operationsOffice: assetManifest.editorial.operationsOffice.src,
    uinLogo: assetManifest.editorial.uinLogo.src,
  },
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || "",
} as const;
