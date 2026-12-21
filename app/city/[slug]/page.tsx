import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RestaurantCard } from "@/components/RestaurantCard";
import {
  cityPageCities,
  restaurantsInCity,
  slugify,
} from "@/lib/restaurants";

export function generateStaticParams() {
  return cityPageCities().map((city) => ({ slug: slugify(city) }));
}

function cityForSlug(slug: string): string | undefined {
  return cityPageCities().find((city) => slugify(city) === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const city = cityForSlug(slug);
  if (!city) return { title: "City not found — Eatsicle" };
  const entries = restaurantsInCity(city);
  const title = `What to Order in ${city}: ${entries.length} Restaurants and Their Signature Dishes | Eatsicle`;
  const examples = entries
    .slice(0, 3)
    .map((r) => `${r.signatureDish.name} at ${r.name}`)
    .join(", ");
  const description = `The one dish to order at ${entries.length} ${city} restaurants, with prices checked against published menus. Start with ${examples}.`;
  return {
    title,
    description,
    alternates: { canonical: `/city/${slug}` },
    openGraph: { title, description, type: "website", url: `/city/${slug}` },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const city = cityForSlug(slug);
  if (!city) notFound();

  const entries = restaurantsInCity(city);
  const own = entries.filter((r) => r.city === city && !r.locations);
  const chains = entries.filter((r) => r.locations);
  const otherCities = cityPageCities().filter((c) => c !== city);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="text-sm font-semibold text-accent-dark underline underline-offset-2"
      >
        ← All restaurants
      </Link>

      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
        What to order in {city}
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        {entries.length} places in the guide serve {city}
        {own.length > 0 && chains.length > 0
          ? `: ${own.length} ${city} ${own.length === 1 ? "restaurant" : "restaurants"} plus ${chains.length} popular ${chains.length === 1 ? "chain" : "chains"} with ${city} locations`
          : own.length > 0
            ? ", all of them local to the city"
            : ", so far through popular chains with locations here, with local restaurants joining as the guide grows"}
        . Each one carries the single dish guides and regulars name again
        and again, with the price checked against a published menu.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((r) => (
          <RestaurantCard key={r.name} r={r} contextCity={city} />
        ))}
      </div>

      <nav aria-label="Other cities" className="mt-12 border-t border-line pt-6">
        <h2 className="font-display text-2xl">More cities</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {otherCities.map((c) => (
            <li key={c}>
              <Link
                href={`/city/${slugify(c)}`}
                className="inline-block rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold transition hover:border-accent"
              >
                {c} ({restaurantsInCity(c).length})
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/michelin-starred-vancouver"
              className="inline-block rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold transition hover:border-accent"
            >
              ★ Michelin-starred Vancouver (11)
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
