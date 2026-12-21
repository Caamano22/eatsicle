import data from "./restaurants.json";

export interface Dish {
  name: string;
  price: number | null;
}

export interface SignatureDish extends Dish {
  note: string;
}

export interface ChainLocation {
  name: string;
  city: string;
  neighbourhood: string;
  address: string;
}

export interface Restaurant {
  name: string;
  city: string;
  neighbourhood: string;
  address?: string;
  areaNote?: string;
  cuisine: string;
  priceBand: string;
  signatureDish: SignatureDish;
  alsoOrder: Dish[];
  budgetPick: Dish | null;
  dietary: string[];
  sourceNote: string;
  checkedDate: string;
  /** MICHELIN Guide star count (2026 Guide), when the restaurant holds stars. */
  michelinStars?: number;
  /** For chains: every Lower Mainland location, including the primary one. */
  locations?: ChainLocation[];
}

export interface DietaryFlags {
  vegan: boolean;
  vegetarian: boolean;
  glutenFree: boolean;
  halal: boolean;
}

const restaurants = data.restaurants as Restaurant[];

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAllRestaurants(): Restaurant[] {
  return restaurants;
}

export function getRestaurant(slug: string): Restaurant | undefined {
  return restaurants.find((r) => slugify(r.name) === slug);
}

/** Price tier 1–4, from the leading run of '$' in the price band. */
export function priceTier(r: Restaurant): number {
  const match = r.priceBand.match(/^\$+/);
  return match ? match[0].length : 1;
}

/** Just the '$' symbols from the price band, e.g. "$$". */
export function priceSymbols(r: Restaurant): string {
  const match = r.priceBand.match(/^\$+/);
  return match ? match[0] : "$";
}

export function dietaryFlags(r: Restaurant): DietaryFlags {
  const joined = r.dietary.join(" ").toLowerCase();
  return {
    vegan: joined.includes("vegan"),
    vegetarian: joined.includes("vegetarian"),
    glutenFree: joined.includes("gluten-free") || joined.includes("gluten free"),
    halal: joined.includes("halal"),
  };
}

/** 23.95 -> "$23.95", 35.5 -> "$35.50", 23 -> "$23.00" */
export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function uniqueCities(): string[] {
  return [
    ...new Set(
      restaurants.flatMap((r) => [
        r.city,
        ...(r.locations ?? []).map((l) => l.city),
      ]),
    ),
  ].sort();
}

export function uniqueNeighbourhoods(): string[] {
  return [
    ...new Set(
      restaurants.flatMap((r) => [
        r.neighbourhood,
        ...(r.locations ?? []).map((l) => l.neighbourhood),
      ]),
    ),
  ].sort();
}

export function uniqueCuisines(): string[] {
  return [...new Set(restaurants.map((r) => r.cuisine))].sort();
}

/** Every entry serving a city: its own restaurants plus chains located there. */
export function restaurantsInCity(city: string): Restaurant[] {
  return restaurants
    .filter(
      (r) => r.city === city || r.locations?.some((l) => l.city === city),
    )
    .sort((a, b) => {
      // The city's own restaurants first, then chains that serve it.
      const aOwn = a.city === city && !a.locations ? 0 : 1;
      const bOwn = b.city === city && !b.locations ? 0 : 1;
      return aOwn - bOwn || a.name.localeCompare(b.name);
    });
}

/**
 * Cities with enough entries to carry their own page. Thinner cities stay
 * reachable through the homepage filter and gain a page automatically once
 * a weekly batch takes them to the threshold.
 */
export const MIN_CITY_PAGE_ENTRIES = 3;

export function cityPageCities(): string[] {
  return uniqueCities().filter(
    (city) => restaurantsInCity(city).length >= MIN_CITY_PAGE_ENTRIES,
  );
}

export function michelinRestaurants(): Restaurant[] {
  return restaurants
    .filter((r) => r.michelinStars)
    .sort(
      (a, b) =>
        (b.michelinStars ?? 0) - (a.michelinStars ?? 0) ||
        a.name.localeCompare(b.name),
    );
}
