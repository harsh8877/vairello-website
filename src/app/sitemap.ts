import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-12",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
