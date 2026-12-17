import { Suspense } from "react";
import type { Metadata } from "next";
import { ListingsBrowser } from "@/components/listings-browser";

export const metadata: Metadata = {
  title: "Properties for Sale & Rent in DHA Islamabad",
  description:
    "Browse verified designer houses, residential plots, commercial shops, and rentals in DHA Phase 2, DHA Phase 1, DHA Phase 5, Gulberg Greens, Bani Gala, and Saddar Rawalpindi.",
};

export default function ListingsPage() {
  return (
    <>
      <section className="bg-obsidian py-14 text-ink-light">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Portfolio
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            Properties in DHA &amp; Islamabad
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-light/75">
            Selected residences, prime corner plots, and commercial opportunities
            with direct owner dealing.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="rounded-md border border-hairline bg-white p-12 text-center text-sm text-muted-warm">
                Loading properties...
              </div>
            }
          >
            <ListingsBrowser />
          </Suspense>
        </div>
      </section>
    </>
  );
}
