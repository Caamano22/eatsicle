import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  cityPageCities,
  formatPrice,
  getAllRestaurants,
  getRestaurant,
  slugify,
} from "@/lib/restaurants";

export function generateStaticParams() {
  return getAllRestaurants().map((r) => ({ slug: slugify(r.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const r = getRestaurant(slug);
  if (!r) return { title: "Restaurant not found — Eatsicle" };
  const starsText = r.michelinStars
    ? r.michelinStars === 2
      ? "two Michelin stars"
      : "one Michelin star"
    : null;
  const title = starsText
    ? `${r.name} ${r.city}, ${starsText} — the dish to order: ${r.signatureDish.name}`
    : `${r.name} ${r.city} — the dish to order: ${r.signatureDish.name}`;
  const description = `${r.name} in ${r.neighbourhood}, ${r.city} (${r.cuisine})${starsText ? `, holder of ${starsText} in the MICHELIN Guide` : ""}: the dish to order is ${r.signatureDish.name}${r.signatureDish.price !== null ? ` (${formatPrice(r.signatureDish.price)})` : ""}. ${r.signatureDish.note}`;
  return {
    title,
    description,
    alternates: { canonical: `/restaurant/${slug}` },
    openGraph: { title, description, type: "website", url: `/restaurant/${slug}` },
  };
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getRestaurant(slug);
  if (!r) notFound();

  const all = getAllRestaurants();
  const idx = all.findIndex((x) => x.name === r.name);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="text-sm font-semibold text-accent-dark underline underline-offset-2"
      >
        ← All restaurants
      </Link>

      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
        {r.name}
      </h1>
      <p className="mt-2 text-lg text-muted">
        {r.neighbourhood},{" "}
        {cityPageCities().includes(r.city) ? (
          <Link
            href={`/city/${slugify(r.city)}`}
            className="font-semibold text-accent-dark underline underline-offset-2"
          >
            {r.city}
          </Link>
        ) : (
          r.city
        )}{" "}
        · {r.cuisine}
      </p>
      {r.address && <p className="mt-1 text-muted">{r.address}</p>}
      {r.areaNote && <p className="mt-1 text-muted">{r.areaNote}</p>}
      <p className="mt-1 font-semibold">{r.priceBand}</p>
      {r.michelinStars && (
        <p className="mt-3">
          <Link
            href="/michelin-starred-vancouver"
            className="inline-block rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-dark transition hover:underline"
          >
            {"★".repeat(r.michelinStars)} Michelin Guide{" "}
            {r.michelinStars === 2 ? "two stars" : "one star"} (2026)
          </Link>
        </p>
      )}

      <section className="mt-8 rounded-2xl border border-line bg-card p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-accent-dark">
          The one dish to order
        </p>
        <h2 className="mt-2 font-display text-3xl leading-snug">
          {r.signatureDish.name}
          {r.signatureDish.price !== null && (
            <span className="text-accent-dark">
              {" "}
              · {formatPrice(r.signatureDish.price)}
            </span>
          )}
        </h2>
        <p className="mt-3 leading-relaxed">{r.signatureDish.note}</p>
      </section>

      {r.alsoOrder.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Also worth ordering</h2>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-card">
            {r.alsoOrder.map((d) => (
              <li
                key={d.name}
                className="flex items-baseline justify-between gap-4 px-5 py-3"
              >
                <span>{d.name}</span>
                {d.price !== null && (
                  <span className="whitespace-nowrap font-semibold text-accent-dark">
                    {formatPrice(d.price)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {r.budgetPick && (
        <section className="mt-8 rounded-2xl border border-line bg-accent-soft p-5">
          <h2 className="font-display text-xl">On a budget?</h2>
          <p className="mt-1">
            Order the <strong>{r.budgetPick.name}</strong>
            {r.budgetPick.price !== null && (
              <> — {formatPrice(r.budgetPick.price)}</>
            )}
            .
          </p>
        </section>
      )}

      {r.dietary.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">Dietary notes</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {r.dietary.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">
            From published sources only — always confirm allergies and dietary
            needs with the restaurant before ordering.
          </p>
        </section>
      )}

      {r.locations && r.locations.length > 1 && (
        <section className="mt-8">
          <h2 className="font-display text-2xl">
            Locations across the Lower Mainland
          </h2>
          <p className="mt-2 text-sm text-muted">
            The menu and the signature dish are the same across the chain, so
            the pick above holds at every location. Prices can vary slightly
            by location.
          </p>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-card">
            {[...r.locations]
              .sort((a, b) =>
                a.city === b.city
                  ? a.name.localeCompare(b.name)
                  : a.city.localeCompare(b.city),
              )
              .map((l) => (
                <li key={l.name} className="px-5 py-3">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-muted">
                    {" "}
                    — {l.address}, {l.city} ({l.neighbourhood})
                  </span>
                </li>
              ))}
          </ul>
        </section>
      )}

      <footer className="mt-10 border-t border-line pt-4 text-sm text-muted">
        <p>
          Sources: {r.sourceNote}. Checked {r.checkedDate}. Prices and menus
          change — confirm with the restaurant.
        </p>
      </footer>

      <nav className="mt-8 flex items-center justify-between gap-4 text-sm font-semibold">
        {prev ? (
          <Link
            href={`/restaurant/${slugify(prev.name)}`}
            className="text-accent-dark underline underline-offset-2"
          >
            ← {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/restaurant/${slugify(next.name)}`}
            className="text-right text-accent-dark underline underline-offset-2"
          >
            {next.name} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
