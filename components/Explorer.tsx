"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  dietaryFlags,
  formatPrice,
  priceSymbols,
  priceTier,
  slugify,
  type Restaurant,
} from "@/lib/restaurants";

type DietaryKey = "vegan" | "vegetarian" | "glutenFree" | "halal";

const DIETARY_OPTIONS: Array<{ key: DietaryKey; label: string }> = [
  { key: "vegan", label: "Vegan" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "glutenFree", label: "Gluten-free" },
  { key: "halal", label: "Halal" },
];

const TIERS = [1, 2, 3, 4];

function matchesSearch(r: Restaurant, q: string): boolean {
  const haystack = [
    r.name,
    r.cuisine,
    r.city,
    r.neighbourhood,
    r.signatureDish.name,
    ...r.alsoOrder.map((d) => d.name),
    ...(r.budgetPick ? [r.budgetPick.name] : []),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function DietaryTags({ r }: { r: Restaurant }) {
  const flags = dietaryFlags(r);
  const tags = DIETARY_OPTIONS.filter((o) => flags[o.key]);
  if (tags.length === 0) return null;
  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span
          key={t.key}
          className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-dark"
        >
          {t.label}
        </span>
      ))}
    </div>
  );
}

function RestaurantCard({ r }: { r: Restaurant }) {
  const slug = slugify(r.name);
  return (
    <Link
      href={`/restaurant/${slug}`}
      className="flex flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-xl leading-snug">{r.name}</h2>
        <span className="whitespace-nowrap font-display text-accent-dark">
          {priceSymbols(r)}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">
        {r.city} · {r.neighbourhood} · {r.cuisine}
      </p>
      <p className="mt-1 text-xs text-muted">{r.priceBand}</p>

      <div className="mt-4 border-t border-line pt-3">
        <p className="text-xs font-bold uppercase tracking-wide text-accent-dark">
          Order this
        </p>
        <p className="mt-1 font-semibold leading-snug">
          {r.signatureDish.name}
          {r.signatureDish.price !== null && (
            <span className="text-accent-dark">
              {" "}
              · {formatPrice(r.signatureDish.price)}
            </span>
          )}
        </p>
        <p className="mt-1.5 line-clamp-3 text-sm text-muted">
          {r.signatureDish.note}
        </p>
      </div>

      {r.budgetPick && (
        <p className="mt-3 text-sm">
          <span className="font-semibold">Budget pick:</span>{" "}
          {r.budgetPick.name}
          {r.budgetPick.price !== null && (
            <> · {formatPrice(r.budgetPick.price)}</>
          )}
        </p>
      )}

      <DietaryTags r={r} />
    </Link>
  );
}

export function Explorer({
  restaurants,
  cities,
  neighbourhoods,
  cuisines,
}: {
  restaurants: Restaurant[];
  cities: string[];
  neighbourhoods: string[];
  cuisines: string[];
}) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [neighbourhood, setNeighbourhood] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [tiers, setTiers] = useState<Set<number>>(new Set());
  const [dietary, setDietary] = useState<Set<DietaryKey>>(new Set());

  const toggle = <T,>(set: Set<T>, value: T, apply: (s: Set<T>) => void) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    apply(next);
  };

  const filtered = useMemo(
    () =>
      restaurants.filter((r) => {
        if (query && !matchesSearch(r, query)) return false;
        if (city && r.city !== city) return false;
        if (neighbourhood && r.neighbourhood !== neighbourhood) return false;
        if (cuisine && r.cuisine !== cuisine) return false;
        if (tiers.size > 0 && !tiers.has(priceTier(r))) return false;
        if (dietary.size > 0) {
          const flags = dietaryFlags(r);
          for (const key of dietary) {
            if (!flags[key]) return false;
          }
        }
        return true;
      }),
    [restaurants, query, city, neighbourhood, cuisine, tiers, dietary],
  );

  const hasFilters =
    query || city || neighbourhood || cuisine || tiers.size > 0 || dietary.size > 0;

  const chipBase =
    "rounded-full border px-3 py-1.5 text-sm font-semibold transition";
  const chipOn = "border-accent bg-accent text-white";
  const chipOff = "border-line bg-card hover:border-accent";

  return (
    <section className="pb-4 pt-6">
      <div className="rounded-2xl border border-line bg-cream/60 p-4 sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="sr-only">Search restaurants and dishes</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a restaurant, dish, cuisine…"
              className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="sr-only">City</span>
            <select
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setNeighbourhood("");
              }}
              className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm outline-none focus:border-accent"
            >
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Neighbourhood</span>
            <select
              value={neighbourhood}
              onChange={(e) => setNeighbourhood(e.target.value)}
              className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm outline-none focus:border-accent"
            >
              <option value="">All neighbourhoods</option>
              {(city
                ? [
                    ...new Set(
                      restaurants
                        .filter((r) => r.city === city)
                        .map((r) => r.neighbourhood),
                    ),
                  ].sort()
                : neighbourhoods
              ).map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="sr-only">Cuisine</span>
            <select
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm outline-none focus:border-accent"
            >
              <option value="">All cuisines</option>
              {cuisines.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-muted">
            Price
          </span>
          {TIERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggle(tiers, t, setTiers)}
              className={`${chipBase} ${tiers.has(t) ? chipOn : chipOff}`}
              aria-pressed={tiers.has(t)}
            >
              {"$".repeat(t)}
            </button>
          ))}
          <span className="ml-2 text-xs font-bold uppercase tracking-wide text-muted">
            Dietary
          </span>
          {DIETARY_OPTIONS.map((o) => (
            <button
              key={o.key}
              type="button"
              onClick={() => toggle(dietary, o.key, setDietary)}
              className={`${chipBase} ${dietary.has(o.key) ? chipOn : chipOff}`}
              aria-pressed={dietary.has(o.key)}
            >
              {o.label}
            </button>
          ))}
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCity("");
                setNeighbourhood("");
                setCuisine("");
                setTiers(new Set());
                setDietary(new Set());
              }}
              className="ml-auto text-sm font-semibold text-accent-dark underline underline-offset-2"
            >
              Clear all
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm font-semibold text-muted" role="status">
        {filtered.length === restaurants.length
          ? `${restaurants.length} Lower Mainland restaurants`
          : `${filtered.length} of ${restaurants.length} restaurants`}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-line bg-card p-8 text-center text-muted">
          No restaurants match those filters yet — try widening the search.
          The guide is growing, one signature dish at a time.
        </p>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.name} r={r} />
          ))}
        </div>
      )}
    </section>
  );
}
