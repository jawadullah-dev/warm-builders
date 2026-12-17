import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Bath,
  BedDouble,
  Check,
  ChevronRight,
  MapPin,
  Maximize2,
  Phone,
} from "lucide-react";
import { LISTINGS } from "@/data/listings";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { formatPkr } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ListingGallery } from "@/components/listing-gallery";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function generateStaticParams() {
  return LISTINGS.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = LISTINGS.find((l) => l.slug === slug);
  if (!listing) {
    return { title: "Property Not Found" };
  }
  const location = listing.sector
    ? `${listing.sector}, ${listing.area}`
    : listing.area;
  return {
    title: `${listing.title} | ${location}`,
    description: `${listing.size} ${listing.type} in ${location}, ${listing.city}. Demand: ${formatPkr(listing.price, listing.purpose === "rent")}. Direct deal with WAM Builders & Realtors (${SITE.phone.display}).`,
  };
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = LISTINGS.find((l) => l.slug === slug);

  if (!listing) {
    notFound();
  }

  const locationLine = listing.sector
    ? `${listing.sector}, ${listing.area}, ${listing.city}`
    : `${listing.area}, ${listing.city}`;

  const whatsappHref = getWhatsAppUrl(
    SITE.whatsapp.listingPrefill(listing.title)
  );

  const similarListings = LISTINGS.filter(
    (item) =>
      item.id !== listing.id &&
      (item.area === listing.area || item.type === listing.type)
  ).slice(0, 3);

  return (
    <div className="bg-ivory py-8 lg:py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-warm"
        >
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/listings" className="hover:text-ink">
            Listings
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-ink font-medium truncate max-w-[260px] sm:max-w-none">
            {listing.title}
          </span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 8 cols: Gallery + Details */}
          <div className="lg:col-span-8 space-y-8">
            <ListingGallery images={listing.images} />

            <div className="rounded-md border border-hairline bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  {listing.purpose === "rent" ? "For Rent" : "For Sale"}
                </Badge>
                {listing.status && (
                  <Badge variant="status">{listing.status}</Badge>
                )}
              </div>

              <h1 className="mt-4 font-serif text-2xl font-medium text-ink sm:text-3xl lg:text-4xl">
                {listing.title}
              </h1>

              <p className="mt-2.5 flex items-center gap-2 text-sm text-muted-warm">
                <MapPin className="h-4 w-4 text-gold-text shrink-0" />
                <span>{locationLine}</span>
              </p>

              {/* Key Specs Row */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-hairline py-5 sm:grid-cols-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-muted-warm">
                    Size
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-ink">
                    <Maximize2 className="h-4 w-4 text-gold-text" />
                    {listing.size}
                  </span>
                </div>

                {listing.bedrooms !== undefined && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-muted-warm">
                      Bedrooms
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-ink">
                      <BedDouble className="h-4 w-4 text-gold-text" />
                      {listing.bedrooms}
                    </span>
                  </div>
                )}

                {listing.bathrooms !== undefined && (
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-muted-warm">
                      Bathrooms
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-ink">
                      <Bath className="h-4 w-4 text-gold-text" />
                      {listing.bathrooms}
                    </span>
                  </div>
                )}

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-muted-warm">
                    Type
                  </span>
                  <span className="mt-1 block font-medium capitalize text-ink">
                    {listing.type}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mt-6">
                <h2 className="font-serif text-xl font-medium text-ink">
                  Property Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-warm sm:text-base">
                  {listing.description}
                </p>
              </div>

              {/* Features */}
              {listing.features && listing.features.length > 0 && (
                <div className="mt-8 border-t border-hairline pt-6">
                  <h2 className="font-serif text-xl font-medium text-ink">
                    Key Highlights
                  </h2>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {listing.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-ink"
                      >
                        <Check className="h-4 w-4 text-gold-text shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="mt-8 border-t border-hairline pt-5 text-xs text-muted-warm">
                Prices are demand prices and subject to change. Call for latest
                availability.
              </p>
            </div>
          </div>

          {/* Right 4 cols: Sticky Enquiry Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-md border border-hairline-dark bg-obsidian p-6 text-ink-light">
              <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                Demand
              </span>
              <p className="mt-1 font-serif text-3xl font-semibold text-ink-light">
                {formatPkr(listing.price, listing.purpose === "rent")}
              </p>
              {listing.priceNote && (
                <p className="mt-1.5 text-xs text-ink-light/75">
                  {listing.priceNote}
                </p>
              )}

              <div className="my-6 border-t border-hairline-dark pt-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-ink-light/60">
                  Direct Contact
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-ink-light">
                  {SITE.leadAgent}
                </p>
                <p className="text-xs text-ink-light/70">{SITE.name}</p>
              </div>

              <div className="space-y-3">
                <Button asChild variant="whatsapp" size="lg" className="w-full">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp About This Property</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outlineDark"
                  size="lg"
                  className="w-full"
                >
                  <a href={SITE.phone.tel}>
                    <Phone className="h-4 w-4 text-gold" />
                    <span>Call {SITE.phone.display}</span>
                  </a>
                </Button>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-ink-light/65">
                Office: {SITE.address.short}
              </p>
            </div>
          </aside>
        </div>

        {/* Similar Properties */}
        {similarListings.length > 0 && (
          <section className="mt-16 border-t border-hairline pt-14">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
                  More Options
                </p>
                <h2 className="mt-1 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Similar Properties
                </h2>
              </div>
              <Link
                href="/listings"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-text hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarListings.map((item) => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
