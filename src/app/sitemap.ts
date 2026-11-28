import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/security";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().toString().replace(/\/$/, "");

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-11-26"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
