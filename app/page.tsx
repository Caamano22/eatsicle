import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};
import {
  getAllRestaurants,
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
          A curated Vancouver guide to each restaurant&apos;s signature dish —
          the one guides and reviewers name again and again — with the price,
          what else to order, and a budget pick, checked against published
          menus.
        </p>
      </section>

      <Explorer
        restaurants={restaurants}
        neighbourhoods={uniqueNeighbourhoods()}
        cuisines={uniqueCuisines()}
      />
    </div>
  );
}
