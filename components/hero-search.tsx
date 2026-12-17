"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function HeroSearch() {
  const router = useRouter();
  const [purpose, setPurpose] = React.useState<"sale" | "rent">("sale");
  const [type, setType] = React.useState<string>("all");
  const [area, setArea] = React.useState<string>("all");
  const [maxPrice, setMaxPrice] = React.useState<string>("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("purpose", purpose);
    if (type !== "all") params.set("type", type);
    if (area !== "all") params.set("area", area);
    if (maxPrice !== "all") params.set("maxPrice", maxPrice);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 rounded-md border border-hairline-dark bg-charcoal p-3.5 sm:p-4"
    >
      <div className="mb-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setPurpose("sale");
            setMaxPrice("all");
          }}
          className={cn(
            "rounded-sm px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer",
            purpose === "sale"
              ? "bg-gold text-obsidian"
              : "text-ink-light/70 hover:text-ink-light"
          )}
        >
          Buy
        </button>
        <button
          type="button"
          onClick={() => {
            setPurpose("rent");
            setMaxPrice("all");
          }}
          className={cn(
            "rounded-sm px-3 py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer",
            purpose === "rent"
              ? "bg-gold text-obsidian"
              : "text-ink-light/70 hover:text-ink-light"
          )}
        >
          Rent
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
        <Select value={type} onValueChange={setType}>
          <SelectTrigger
            aria-label="Property type"
            className="h-10 border-hairline-dark bg-obsidian text-ink-light text-xs"
          >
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

        <Select value={area} onValueChange={setArea}>
          <SelectTrigger
            aria-label="Area or Sector"
            className="h-10 border-hairline-dark bg-obsidian text-ink-light text-xs"
          >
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

        <Select value={maxPrice} onValueChange={setMaxPrice}>
          <SelectTrigger
            aria-label="Maximum price"
            className="h-10 border-hairline-dark bg-obsidian text-ink-light text-xs"
          >
            <SelectValue placeholder="Max Price" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Price</SelectItem>
            {purpose === "sale" ? (
              <>
                <SelectItem value="50000000">Up to 5 Crore</SelectItem>
                <SelectItem value="100000000">Up to 10 Crore</SelectItem>
                <SelectItem value="150000000">Up to 15 Crore</SelectItem>
                <SelectItem value="250000000">Up to 25 Crore</SelectItem>
              </>
            ) : (
              <>
                <SelectItem value="300000">Up to 3 Lakh/mo</SelectItem>
                <SelectItem value="500000">Up to 5 Lakh/mo</SelectItem>
                <SelectItem value="1000000">Up to 10 Lakh/mo</SelectItem>
              </>
            )}
          </SelectContent>
        </Select>

        <Button type="submit" className="h-10 w-full text-xs uppercase tracking-[0.12em]">
          <Search className="h-3.5 w-3.5" />
          <span>Search</span>
        </Button>
      </div>
    </form>
  );
}
