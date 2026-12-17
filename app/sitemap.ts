import type { MetadataRoute } from "next";
import { LISTINGS } from "@/data/listings";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://wamrealtors.example.com";

  const staticRoutes = [
    "",
    "/listings",
    "/about",
    "/services",
    "/sell",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const listingRoutes = LISTINGS.map((listing) => ({
    url: `${baseUrl}/listings/${listing.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...listingRoutes];
}
