import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = new Date(site.updated);
  return [
    { url: site.siteUrl, lastModified: at, priority: 1 },
    { url: `${site.siteUrl}/prompts`, lastModified: at, priority: 0.8 },
    ...site.kits.map((k) => ({ url: `${site.siteUrl}/kits/${k.slug}`, lastModified: at, priority: 0.9 })),
  ];
}
