import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Eatsicle Picks the Lower Mainland's Signature Dishes | Eatsicle",
  alternates: { canonical: "/about" },
  description:
    "How Eatsicle chooses each Lower Mainland restaurant's signature dish, where the prices come from, and what to know about dietary notes and allergies.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        How Eatsicle works
      </h1>

      <section className="mt-8 space-y-4 leading-relaxed">
        <h2 className="font-display text-2xl">One dish, chosen by consensus</h2>
        <p>
          Every restaurant has one dish that regulars, critics and guides keep
          coming back to. Eatsicle&apos;s signature dish for each restaurant is
          the dish that guides and reviewers name again and again — the plate
          the kitchen is known for, not a paid placement and not a single
          reviewer&apos;s hot take.
        </p>
        <p>
          Menus change with the seasons, so some kitchens have no single fixed
          signature. Where that&apos;s the case, the entry says so and points
          to the dish the guides single out most often.
        </p>
      </section>

      <section className="mt-8 space-y-4 leading-relaxed">
        <h2 className="font-display text-2xl">Prices, checked and dated</h2>
        <p>
          Prices come from published menus and reputable roundups, in Canadian
          dollars, and every entry carries the date it was checked and the
          sources it came from. Restaurants change prices without telling
          anyone — treat the number as a well-checked guide, and confirm with
          the restaurant when it matters.
        </p>
      </section>

      <section className="mt-8 space-y-4 leading-relaxed">
        <h2 className="font-display text-2xl">
          Dietary notes — and an allergy caution
        </h2>
        <p>
          Dietary tags (vegan, vegetarian, gluten-free, halal) are included
          only where a published source documents them — the restaurant&apos;s
          own menu, a guide listing, or a review that says so directly. If a
          source doesn&apos;t say it, Eatsicle doesn&apos;t claim it.
        </p>
        <p>
          <strong>Allergy caution:</strong> a dietary tag is never a guarantee.
          Kitchens change recipes and ingredients, and cross-contact happens.
          Always confirm allergies and dietary needs with the restaurant
          before ordering.
        </p>
      </section>

      <section className="mt-8 space-y-4 leading-relaxed">
        <h2 className="font-display text-2xl">The Lower Mainland, one city at a time</h2>
        <p>
          Eatsicle started in Vancouver, BC and now covers the Lower
          Mainland — Surrey, Burnaby, Richmond, Delta, New Westminster,
          White Rock, Coquitlam, Port Coquitlam, Port Moody, Langley, Maple
          Ridge, North Vancouver and West Vancouver. Each city gets done properly before the guide moves on.
          More restaurants are added in batches, each one checked the same
          way.
        </p>
      </section>
    </div>
  );
}
