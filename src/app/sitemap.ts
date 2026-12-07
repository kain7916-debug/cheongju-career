import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { TOOL_GUIDES } from "@/data/guides";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.vercel.app";
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now, priority: 1.0 },
    { url: `${baseUrl}/privacy/`, lastModified: now, priority: 0.3 },
    ...COURSES.map((c) => ({
      url: `${baseUrl}/courses/${c.slug}/`,
      lastModified: now,
      priority: 0.8,
    })),
    ...TOOL_GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}/`,
      lastModified: now,
      priority: 0.7,
    })),
  ];
}
