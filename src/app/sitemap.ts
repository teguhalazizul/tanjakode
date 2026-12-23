import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { LANDINGS } from "@/lib/landings";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tentang`, changeFrequency: "monthly", priority: 0.9 },
    ...LANDINGS.map((l) => ({ url: `${SITE_URL}/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
