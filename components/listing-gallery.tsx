"use client";

import * as React from "react";
import Image from "next/image";
import type { ListingImage } from "@/data/listings";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ListingPlaceholder } from "@/components/listing-placeholder";

export function ListingGallery({ images }: { images: ListingImage[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  if (images.length === 0) {
    return (
      <div className="overflow-hidden rounded-md border border-hairline">
        <ListingPlaceholder className="border-b-0" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Carousel setApi={setApi} className="w-full">
        <CarouselContent>
          {images.map((img) => (
            <CarouselItem key={img.src}>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-hairline bg-obsidian">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  style={{ objectPosition: img.objectPosition }}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious />
            <CarouselNext />
          </>
        )}
      </Carousel>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => api?.scrollTo(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={cn(
                "relative aspect-[16/10] w-24 shrink-0 overflow-hidden rounded-sm border transition-all cursor-pointer",
                selectedIndex === idx
                  ? "border-gold ring-1 ring-gold"
                  : "border-hairline opacity-70 hover:opacity-100"
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="96px"
                className="object-cover"
                style={{ objectPosition: img.objectPosition }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
