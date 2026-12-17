"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { LISTINGS, type Listing } from "@/data/listings";
import { getWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ListingCard } from "@/components/listing-card";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const SALE_PRICE_PRESETS = [
  { label: "Any Price", value: "all" },
  { label: "Up to 5 Crore", value: "50000000" },
  { label: "Up to 10 Crore", value: "100000000" },
  { label: "Up to 15 Crore", value: "150000000" },
  { label: "Up to 25 Crore", value: "250000000" },
];

const RENT_PRICE_PRESETS = [
  { label: "Any Rent", value: "all" },
  { label: "Up to 3 Lakh / mo", value: "300000" },
  { label: "Up to 5 Lakh / mo", value: "500000" },
  { label: "Up to 10 Lakh / mo", value: "1000000" },
];

export function ListingsBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  const purpose = searchParams.get("purpose") ?? "all";
  const type = searchParams.get("type") ?? "all";
  const area = searchParams.get("area") ?? "all";
  const maxPrice = searchParams.get("maxPrice") ?? "all";
  const sort = searchParams.get("sort") ?? "featured";
  const q = searchParams.get("q") ?? "";

  const [draftQuery, setDraftQuery] = React.useState<string | null>(null);
  const searchText = draftQuery ?? q;

  const updateParam = React.useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      if (key === "purpose") {
        params.delete("maxPrice");
      }
      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const clearAll = () => {
    setDraftQuery(null);
    router.push(pathname, { scroll: false });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    setDraftQuery(null);
    updateParam("q", trimmed);
  };

  const filteredListings = React.useMemo(() => {
    const queryLower = q.trim().toLowerCase();
    const maxP = maxPrice !== "all" ? Number(maxPrice) : null;

    const result = LISTINGS.filter((item) => {
      if (purpose !== "all" && item.purpose !== purpose) return false;
      if (type !== "all" && item.type !== type) return false;
      if (area !== "all" && item.area !== area) return false;
      if (maxP !== null && item.price > maxP) return false;
      if (queryLower) {
        const haystack = [
          item.title,
          item.area,
          item.sector ?? "",
          item.city,
          item.size,
          item.description,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(queryLower)) return false;
      }
      return true;
    });

    const sorted = [...result].sort((a: Listing, b: Listing) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;

      // Default ("featured"): photo listings first, then featured flag, then original order
      const aHasPhoto = a.images.length > 0 ? 1 : 0;
      const bHasPhoto = b.images.length > 0 ? 1 : 0;
      if (aHasPhoto !== bHasPhoto) return bHasPhoto - aHasPhoto;

      const aFeat = a.featured ? 1 : 0;
      const bFeat = b.featured ? 1 : 0;
      if (aFeat !== bFeat) return bFeat - aFeat;

      return Number(a.id) - Number(b.id);
    });

    return sorted;
  }, [purpose, type, area, maxPrice, sort, q]);

  const pricePresets =
    purpose === "rent" ? RENT_PRICE_PRESETS : SALE_PRICE_PRESETS;

  const hasActiveFilters =
    purpose !== "all" ||
    type !== "all" ||
    area !== "all" ||
    maxPrice !== "all" ||
    q.trim() !== "";

  const filterControls = (
    <>
      <Select value={purpose} onValueChange={(v) => updateParam("purpose", v)}>
        <SelectTrigger aria-label="Purpose">
          <SelectValue placeholder="Buy or Rent" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Buy &amp; Rent</SelectItem>
          <SelectItem value="sale">For Sale</SelectItem>
          <SelectItem value="rent">For Rent</SelectItem>
        </SelectContent>
      </Select>

      <Select value={type} onValueChange={(v) => updateParam("type", v)}>
        <SelectTrigger aria-label="Property type">
          <SelectValue placeholder="Property Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="house">House</SelectItem>
          <SelectItem value="plot">Plot</SelectItem>
          <SelectItem value="commercial">Commercial</SelectItem>
          <SelectItem value="apartment">Apartment</SelectItem>
        </SelectContent>
      </Select>

      <Select value={area} onValueChange={(v) => updateParam("area", v)}>
        <SelectTrigger aria-label="Area">
          <SelectValue placeholder="Area" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Areas</SelectItem>
          <SelectItem value="DHA Phase 2">DHA Phase 2</SelectItem>
          <SelectItem value="DHA Phase 1">DHA Phase 1</SelectItem>
          <SelectItem value="DHA Phase 5">DHA Phase 5</SelectItem>
          <SelectItem value="Gulberg Greens">Gulberg Greens</SelectItem>
          <SelectItem value="Bani Gala">Bani Gala</SelectItem>
          <SelectItem value="Saddar Rawalpindi">Saddar Rawalpindi</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={maxPrice}
        onValueChange={(v) => updateParam("maxPrice", v)}
      >
        <SelectTrigger aria-label="Maximum price">
          <SelectValue placeholder="Price Range" />
        </SelectTrigger>
        <SelectContent>
          {pricePresets.map((preset) => (
            <SelectItem key={preset.value} value={preset.value}>
              {preset.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div>
      {/* Desktop Top Filter Bar */}
      <div className="rounded-md border border-hairline bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex-1 lg:max-w-xs"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-warm" />
            <Input
              value={searchText}
              onChange={(e) => setDraftQuery(e.target.value)}
              placeholder="Search sector, size, title..."
              aria-label="Search listings"
              className="pl-9 pr-9"
            />
            {searchText && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setDraftQuery(null);
                  updateParam("q", "");
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-warm hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </form>

          {/* Desktop selects */}
          <div className="hidden flex-1 grid-cols-4 gap-3 lg:grid">
            {filterControls}
          </div>

          {/* Mobile filter sheet trigger + Sort */}
          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden flex-1">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="bottom"
                className="bg-ivory text-ink rounded-t-lg"
              >
                <SheetHeader className="text-left">
                  <SheetTitle>Filter Properties</SheetTitle>
                </SheetHeader>
                <div className="mt-2 grid gap-3">{filterControls}</div>
                <div className="mt-4 flex gap-3">
                  {hasActiveFilters && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        clearAll();
                        setMobileFiltersOpen(false);
                      }}
                      className="flex-1"
                    >
                      Reset
                    </Button>
                  )}
                  <Button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="flex-1"
                  >
                    Show {filteredListings.length} Results
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div className="w-44 shrink-0">
              <Select
                value={sort}
                onValueChange={(v) => updateParam("sort", v)}
              >
                <SelectTrigger aria-label="Sort listings">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured First</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Result Count & Reset */}
      <div className="mt-6 flex items-center justify-between text-sm text-muted-warm">
        <p>
          Showing{" "}
          <span className="font-semibold text-ink">
            {filteredListings.length}
          </span>{" "}
          {filteredListings.length === 1 ? "property" : "properties"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-medium uppercase tracking-[0.12em] text-gold-text hover:underline cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Grid or Friendly Empty State */}
      {filteredListings.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-md border border-hairline bg-white px-6 py-16 text-center">
          <h2 className="font-serif text-2xl font-medium text-ink">
            No matching properties found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-warm">
            Many off-market houses and plots in DHA Phase 2, 1 &amp; 5 are
            available on direct request. Message us on WhatsApp with your
            requirements.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="whatsapp">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </Button>
            <Button variant="outline" onClick={clearAll}>
              Reset Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
