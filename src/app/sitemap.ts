import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://craviston.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/waffles-in-nilje`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/waffles-in-palava-city`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/waffles-in-dombivli`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
  ];
}
