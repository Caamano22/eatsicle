import type { Metadata } from "next";
import Link from "next/link";
import { Explorer } from "@/components/Explorer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
import {
  cityPageCities,
  getAllRestaurants,
  restaurantsInCity,
  slugify,
  uniqueCities,
  uniqueCuisines,
  uniqueNeighbourhoods,
} from "@/lib/restaurants";

export default function HomePage() {
  const restaurants = getAllRestaurants();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="pb-4 pt-10 text-center sm:pt-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.svg"
          alt="Eatsicle"
          className="mx-auto w-full max-w-xl"
        />
        <h1 className="mt-6 font-display text-3xl leading-tight sm:text-4xl">
          The dish everyone&apos;s actually there for.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-muted sm:text-lg">
          A curated guide to the Lower Mainland&apos;s signature dishes — the
          one dish guides and reviewers name again and again at each
          restaurant — with the price, what else to order, and a budget pick,
          checked against published menus. Now covering Vancouver, Burnaby,
          Richmond, Surrey, Delta, New Westminster, White Rock, the
          Tri-Cities, the North Shore, Langley and Maple Ridge.
        </p>
      </section>

      <section
        aria-labelledby="how-eatsicle-works"
        className="mx-auto my-6 flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-line bg-card p-6 sm:flex-row sm:p-8"
      >
        <div className="flex-1 text-center sm:text-left">
          <h2
            id="how-eatsicle-works"
            className="font-display text-2xl leading-tight sm:text-3xl"
          >
            See how Eatsicle works
          </h2>
          <p id="eatsicle-video-description" className="mt-3 text-muted">
            Big menu, no idea what the restaurant is actually known for? In
            29 seconds, see how Eatsicle finds the signature dish, the
            price, what else to order, and a budget pick.
          </p>
        </div>
        <video
          aria-label="See how Eatsicle works"
          aria-describedby="eatsicle-video-description"
          className="aspect-[9/16] w-56 shrink-0 rounded-2xl bg-ink shadow-md"
          controls
          playsInline
          preload="none"
          poster="/videos/eatsicle-explainer-poster.jpg"
          width={720}
          height={1280}
        >
          <source src="/videos/eatsicle-explainer.mp4" type="video/mp4" />
          Your browser cannot play this video.{" "}
          <a href="/videos/eatsicle-explainer.mp4">Download it instead.</a>
        </video>
      </section>

      <nav aria-label="Browse by city" className="mx-auto mt-2 max-w-3xl">
        <h2 className="text-center text-xs font-bold uppercase tracking-wide text-muted">
          Browse by city
        </h2>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {cityPageCities().map((city) => (
            <li key={city}>
              <Link
                href={`/city/${slugify(city)}`}
                className="inline-block rounded-full border border-line bg-card px-3 py-1.5 text-sm font-semibold transition hover:border-accent"
              >
                {city} ({restaurantsInCity(city).length})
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

      <Explorer
        restaurants={restaurants}
        cities={uniqueCities()}
        neighbourhoods={uniqueNeighbourhoods()}
        cuisines={uniqueCuisines()}
      />
    </div>
  );
}
