import type { Metadata } from "next";
import Link from "next/link";
import { RestaurantCard } from "@/components/RestaurantCard";
import { michelinRestaurants } from "@/lib/restaurants";

export const metadata: Metadata = {
  title:
    "Michelin-Starred Restaurants in Vancouver: What to Order at All 11 | Eatsicle",
  description:
    "Every Michelin-starred restaurant in Vancouver from the 2026 Guide, AnnaLena's two stars included, with the one dish to order at each and prices checked against published menus.",
  alternates: { canonical: "/michelin-starred-vancouver" },
  openGraph: {
    title: "Michelin-Starred Restaurants in Vancouver | Eatsicle",
    description:
      "All 11 starred restaurants in the 2026 MICHELIN Guide to Vancouver, and the dish each kitchen is known for.",
    type: "website",
    url: "/michelin-starred-vancouver",
  },
};

export default function MichelinPage() {
  const entries = michelinRestaurants();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="text-sm font-semibold text-accent-dark underline underline-offset-2"
      >
        ← All restaurants
      </Link>

      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
        Michelin-starred Vancouver
      </h1>
      <p className="mt-3 max-w-3xl text-lg text-muted">
        The MICHELIN Guide rates only inside Vancouver city limits, and its
        2026 selection stars {entries.length} restaurants here. AnnaLena
        holds two stars; the other {entries.length - 1} hold one each. Below
        is the complete set, each with the dish the kitchen is known for and
        the price checked against a published menu.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((r) => (
          <RestaurantCard key={r.name} r={r} />
        ))}
      </div>

      <p className="mt-10 text-sm text-muted">
        Looking wider?{" "}
        <Link
          href="/city/vancouver"
          className="font-semibold text-accent-dark underline underline-offset-2"
        >
          Every Vancouver entry in the guide
        </Link>{" "}
        sits on the Vancouver page.
      </p>
    </div>
  );
}
