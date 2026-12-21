import Link from "next/link";
import {
  dietaryFlags,
  formatPrice,
  priceSymbols,
  slugify,
  type Restaurant,
} from "@/lib/restaurants";

const DIETARY_LABELS = [
  { key: "vegan", label: "Vegan" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "glutenFree", label: "Gluten-free" },
  { key: "halal", label: "Halal" },
] as const;

function DietaryTags({ r }: { r: Restaurant }) {
  const flags = dietaryFlags(r);
  const tags = DIETARY_LABELS.filter((o) => flags[o.key]);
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

export function RestaurantCard({
  r,
  contextCity,
}: {
  r: Restaurant;
  /** On a city page, show the chain's locations in that city, not its home entry. */
  contextCity?: string;
}) {
  const slug = slugify(r.name);
  const localLocations = contextCity
    ? (r.locations ?? []).filter((l) => l.city === contextCity)
    : [];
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
      {localLocations.length > 0 ? (
        <p className="mt-1 text-sm text-muted">
          {localLocations
            .map((l) => `${l.name} · ${l.address}`)
            .join("  |  ")}{" "}
          · {r.cuisine}
        </p>
      ) : (
        <p className="mt-1 text-sm text-muted">
          {r.city} · {r.neighbourhood} · {r.cuisine}
        </p>
      )}
      {r.locations && r.locations.length > 1 && (
        <p className="mt-0.5 text-xs font-semibold text-accent-dark">
          {r.locations.length} locations across the Lower Mainland
        </p>
      )}
      <p className="mt-1 text-xs text-muted">{r.priceBand}</p>
      {r.michelinStars && (
        <p className="mt-2">
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-dark">
            {"★".repeat(r.michelinStars)} Michelin
          </span>
        </p>
      )}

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
