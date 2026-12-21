import type { MetadataRoute } from "next";
import {
  cityPageCities,
  getAllRestaurants,
  michelinRestaurants,
  restaurantsInCity,
  slugify,
  type Restaurant,
} from "@/lib/restaurants";

function latestChecked(entries: Restaurant[]): string {
  return entries.reduce(
    (latest, r) => (r.checkedDate > latest ? r.checkedDate : latest),
    "2026-12-11",
  );
}

const SITE_URL = "https://www.eatsicle.com";

// Last-modified comes from each entry's checkedDate in the data, so the
// sitemap stays truthful as batches land and still prerenders statically
// (new Date() would make it dynamic with Cache Components enabled).
export default function sitemap(): MetadataRoute.Sitemap {
  const restaurants = getAllRestaurants();
  const newest = latestChecked(restaurants);

  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
    lastModified: string;
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: newest },
    { path: "/about", priority: 0.5, changeFrequency: "monthly", lastModified: newest },
    {
      path: "/michelin-starred-vancouver",
      priority: 0.9,
      changeFrequency: "weekly",
      lastModified: latestChecked(michelinRestaurants()),
    },
    ...cityPageCities().map((city) => ({
      path: `/city/${slugify(city)}`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
      lastModified: latestChecked(restaurantsInCity(city)),
    })),
    ...restaurants.map((r) => ({
      path: `/restaurant/${slugify(r.name)}`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
      lastModified: r.checkedDate,
    })),
  ];

  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
