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
  title: "Eatsicle — The one dish to order, at every Vancouver restaurant",
  description:
    "A curated Vancouver guide to the one dish to order at every restaurant: the signature dish locals and reviewers name again and again, with prices, budget picks and dietary notes — each entry checked against published menus.",
  metadataBase: new URL("https://www.eatsicle.com"),
  openGraph: {
    title: "Eatsicle — The one dish to order, at every Vancouver restaurant",
    description:
      "One dish. Every restaurant. The one to order. A curated guide to Vancouver's signature dishes.",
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
            <p>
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
