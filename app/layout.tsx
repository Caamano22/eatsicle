import type { Metadata } from "next";
import Link from "next/link";
import { DM_Sans, Lilita_One } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const lilita = Lilita_One({
  weight: "400",
  variable: "--font-lilita",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "What to Order at Lower Mainland Restaurants | Eatsicle",
  description:
    "A curated guide to the one dish to order at every restaurant across Vancouver and the Lower Mainland: the signature dish locals and reviewers name again and again, with prices, budget picks and dietary notes — each entry checked against published menus.",
  metadataBase: new URL("https://www.eatsicle.com"),
  openGraph: {
    title: "Eatsicle — The dish everyone's actually there for",
    description:
      "The dish everyone's actually there for — a curated guide to the Lower Mainland's signature dishes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${lilita.variable} antialiased`}>
        <header className="border-b border-line bg-cream/60">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center" aria-label="Eatsicle home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Eatsicle" className="h-10 w-auto" />
            </Link>
            <nav className="flex items-center gap-6 text-sm font-semibold">
              <Link href="/" className="hover:text-accent-dark">
                Restaurants
              </Link>
              <Link href="/about" className="hover:text-accent-dark">
                About
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-line bg-cream/60">
          <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted sm:px-6">
            <div className="border-b border-line pb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                More from Caamo Labs
              </p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                <li>
                  <a className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark" href="https://www.geddit.ca" target="_blank" rel="noreferrer">
                    Geddit
                  </a>
                  <span className="block text-sm text-muted">Got a problem? Get a plan — everyday problems in BC, sorted step by step.</span>
                </li>
                <li>
                  <a className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark" href="https://www.askemall.com" target="_blank" rel="noreferrer">
                    AskEmAll
                  </a>
                  <span className="block text-sm text-muted">One question, several AI answers side by side.</span>
                </li>
                <li>
                  <a className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark" href="https://www.rentalrights.ca" target="_blank" rel="noreferrer">
                    RentalRights
                  </a>
                  <span className="block text-sm text-muted">Tenancy rights and tools for BC and Ontario renters and landlords.</span>
                </li>
                <li>
                  <a className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark" href="https://www.stratarights.ca" target="_blank" rel="noreferrer">
                    StrataRights
                  </a>
                  <span className="block text-sm text-muted">Strata and condo tools for BC and Ontario owners and councils.</span>
                </li>
                <li>
                  <a className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark" href="https://www.travelrights.ca" target="_blank" rel="noreferrer">
                    TravelRights
                  </a>
                  <span className="block text-sm text-muted">Travel problems solved, from flight compensation to lost passports.</span>
                </li>
              </ul>
            </div>
            <p className="mt-6">
              Eatsicle is a{" "}
              <a
                href="https://www.caamolabs.com"
                className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-2 hover:text-accent-dark"
              >
                Caamo Labs
              </a>{" "}
              project.
            </p>
            <p className="mt-2">
              Prices and menus change — confirm with the restaurant before you
              order. Dietary notes come from published sources only; always
              confirm allergies and dietary needs with the restaurant.
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
