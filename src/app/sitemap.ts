import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sagardas.dev",
      lastModified: "2026-06-28",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
