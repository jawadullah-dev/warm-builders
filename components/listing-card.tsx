import Link from "next/link";
import Image from "next/image";
import { BedDouble, Bath, Maximize2, MapPin } from "lucide-react";
import type { Listing } from "@/data/listings";
import { formatPkr } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { ListingPlaceholder } from "@/components/listing-placeholder";

export function ListingCard({ listing }: { listing: Listing }) {
  const cover = listing.images[0];
  const locationLine = listing.sector
    ? `${listing.sector}, ${listing.area}`
    : listing.area;

  const badgeLabel =
    listing.purpose === "rent"
      ? "For Rent"
      : listing.status ??
        (listing.type === "plot"
          ? "Plot"
          : listing.type === "commercial"
            ? "Commercial"
            : listing.type === "apartment"
              ? "Apartment"
              : "For Sale");

  return (
    <Link
      href={`/listings/${listing.slug}`}
      className="group flex flex-col overflow-hidden rounded-md border border-hairline bg-white transition-all duration-200 hover:border-gold/60 hover:shadow-md"
    >
      <div className="relative w-full overflow-hidden bg-obsidian">
        {cover ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              style={{ objectPosition: cover.objectPosition }}
            />
          </div>
        ) : (
          <ListingPlaceholder />
        )}
        <div className="absolute left-3 top-3">
          <Badge variant="dark">{badgeLabel}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="flex items-center gap-1.5 text-xs text-muted-warm">
            <MapPin className="h-3.5 w-3.5 text-gold-text shrink-0" />
            <span className="truncate">
              {locationLine}, {listing.city}
            </span>
          </p>

          <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-ink transition-colors group-hover:text-gold-text line-clamp-2">
            {listing.title}
          </h3>

          <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-warm">
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-gold-text" />
              {listing.size}
            </span>
            {listing.bedrooms !== undefined && (
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-3.5 w-3.5 text-gold-text" />
                {listing.bedrooms} Bed
              </span>
            )}
            {listing.bathrooms !== undefined && (
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-3.5 w-3.5 text-gold-text" />
                {listing.bathrooms} Bath
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 border-t border-hairline pt-4">
          <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-muted-warm">
            Demand
          </span>
          <span className="mt-0.5 block font-serif text-xl font-semibold text-ink">
            {formatPkr(listing.price, listing.purpose === "rent")}
          </span>
          {listing.priceNote && (
            <span className="mt-1 block text-xs text-muted-warm">
              {listing.priceNote}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
