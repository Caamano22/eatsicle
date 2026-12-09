import type { MetadataRoute } from "next";
import { getAllRestaurants, slugify } from "@/lib/restaurants";

const SITE_URL = "https://www.eatsicle.com";

// Fixed last-modified date (launch date) so the sitemap prerenders
// statically. With Cache Components enabled, new Date() would make it
// dynamic instead.
const LAST_MODIFIED = "2026-12-09";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" },
    ...getAllRestaurants().map((r) => ({
      path: `/restaurant/${slugify(r.name)}`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    })),
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
