import { assetManifest } from "./assetManifest";

/**
 * Central Profile, Contact & Public Document Configuration
 */
export const profileConfig = {
  fullName: "Sabrian Eka Putra",
  preferredName: "Rian",
  pronouns: "He/Him",
  linkedInUrl: "https://www.linkedin.com/in/sabrianeka",
  contactEmail: "sabrian1209@gmail.com",
  emailSubject: "Portfolio Inquiry - Sabrian Eka Putra",
  mailtoUrl:
    "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra",
  cv: assetManifest.documents.cv,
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
} as const;
