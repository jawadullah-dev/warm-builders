export type ListingPurpose = "sale" | "rent";
export type ListingType = "house" | "plot" | "commercial" | "apartment";

export interface ListingImage {
  src: string;
  alt: string;
  objectPosition: string;
}

export interface Listing {
  id: string;
  slug: string;
  title: string;
  purpose: ListingPurpose;
  type: ListingType;
  area: string;
  sector?: string;
  city: string;
  size: string;
  price: number;
  priceNote?: string;
  rentPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  status?: "Ready to Move";
  featured?: boolean;
  images: ListingImage[];
  description: string;
  features?: string[];
}

export const LISTINGS: Listing[] = [
  {
    id: "1",
    slug: "brand-new-designer-house-central-park-dha-phase-2",
    title: "Brand New Designer House near Central Park",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    city: "Islamabad",
    size: "1 Kanal",
    price: 147_000_000,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-central-park-brand-new-14-7cr-01.jpg",
        alt: "Brand New Designer 1 Kanal House near Central Park in DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
      {
        src: "/listings/dha2-central-park-1kanal-designer-14-7cr-01.jpg",
        alt: "Exterior view of Brand New 1 Kanal Designer House near Central Park DHA Phase 2",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "Brand new 1 Kanal designer residence located near Central Park in DHA Phase 2, Islamabad. Ready to move in with direct deal availability through WAM Builders & Realtors.",
    features: ["Brand New", "Designer House", "Near Central Park", "Ready to Move"],
  },
  {
    id: "2",
    slug: "1-kanal-designer-triple-storey-house-sector-e-dha-2",
    title: "1 Kanal Designer Triple-Storey House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector E",
    city: "Islamabad",
    size: "1 Kanal",
    price: 155_000_000,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-sector-e-1kanal-triple-storey-15-5cr-01.jpg",
        alt: "1 Kanal Designer Triple-Storey House interior in Sector E DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "1 Kanal designer triple-storey house situated in Sector E, DHA Phase 2, Islamabad. Ready for immediate possession with transparent direct-owner negotiation.",
    features: ["Triple-Storey", "Designer Finish", "Ready to Move"],
  },
  {
    id: "3",
    slug: "1-kanal-double-unit-corner-house-solar-sector-b-dha-2",
    title: "1 Kanal Double Unit Corner House with Solar",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector B",
    city: "Islamabad",
    size: "1 Kanal",
    price: 129_000_000,
    bedrooms: 6,
    bathrooms: 6,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-1kanal-double-unit-corner-solar-12-9cr-01.jpg",
        alt: "1 Kanal Double Unit Corner House with Solar in Sector B DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
      {
        src: "/listings/dha2-sector-b-1kanal-double-unit-corner-13-8cr-01.jpg",
        alt: "Corner elevation of 1 Kanal Double Unit House in Sector B DHA Phase 2",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "Spacious 1 Kanal double-unit corner house equipped with solar power in Sector B, DHA Phase 2, Islamabad. Offers 6 bedrooms and 6 bathrooms, ready to move.",
    features: ["Double Unit", "Corner Plot", "Solar Installed", "Ready to Move"],
  },
  {
    id: "4",
    slug: "6-bedroom-double-unit-house-sector-g-dha-2",
    title: "6 Bedroom Double Unit House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector G",
    city: "Islamabad",
    size: "1 Kanal",
    price: 118_000_000,
    bedrooms: 6,
    bathrooms: 6,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-sector-g-6bed-double-unit-11-8cr-01.jpg",
        alt: "6 Bedroom Double Unit 1 Kanal House in Sector G DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "Well-appointed 1 Kanal 6-bedroom double-unit house in Sector G, DHA Phase 2, Islamabad. Ready to move with 6 bathrooms and direct owner dealing.",
    features: ["Double Unit", "6 Bedrooms", "Ready to Move"],
  },
  {
    id: "5",
    slug: "1-kanal-triple-unit-house-sector-b-dha-2",
    title: "1 Kanal Triple Unit House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector B",
    city: "Islamabad",
    size: "1 Kanal",
    price: 125_000_000,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-sector-b-1kanal-triple-unit-12-5cr-01.jpg",
        alt: "1 Kanal Triple Unit House in Sector B DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "1 Kanal triple-unit house located in prime Sector B, DHA Phase 2, Islamabad. Ready to move in and ideal for multi-family living or rental yield.",
    features: ["Triple Unit", "Sector B Prime Location", "Ready to Move"],
  },
  {
    id: "6",
    slug: "12-marla-triple-storey-corner-house-sector-e-dha-2",
    title: "12 Marla Triple-Storey Corner House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector E",
    city: "Islamabad",
    size: "12 Marla",
    price: 86_000_000,
    status: "Ready to Move",
    images: [
      {
        src: "/listings/dha2-sector-e-12marla-triple-storey-corner-8-6cr-01.jpg",
        alt: "12 Marla Triple-Storey Corner House in Sector E DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "12 Marla triple-storey corner residence in Sector E, DHA Phase 2, Islamabad. Ready to move with prominent corner positioning.",
    features: ["Triple-Storey", "Corner", "Ready to Move"],
  },
  {
    id: "7",
    slug: "10-marla-brand-new-corner-double-unit-house-sector-b-dha-2",
    title: "10 Marla Brand New Corner Double Unit House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector B",
    city: "Islamabad",
    size: "10 Marla",
    price: 75_000_000,
    bedrooms: 5,
    bathrooms: 6,
    status: "Ready to Move",
    images: [
      {
        src: "/listings/dha2-10marla-corner-double-unit-7-5cr-01.jpg",
        alt: "10 Marla Brand New Corner Double Unit House in Sector B DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "Brand new 10 Marla corner double-unit house in Sector B, DHA Phase 2, Islamabad featuring 5 bedrooms and 6 bathrooms. Ready to move.",
    features: ["Brand New", "Corner", "Double Unit", "Ready to Move"],
  },
  {
    id: "8",
    slug: "10-marla-corner-house-3-sides-open-solar-dha-2",
    title: "10 Marla Corner House, 3 Sides Open, Solar",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 2",
    city: "Islamabad",
    size: "10 Marla",
    price: 69_000_000,
    bedrooms: 5,
    bathrooms: 6,
    status: "Ready to Move",
    featured: true,
    images: [
      {
        src: "/listings/dha2-10marla-corner-solar-6-9cr-01.jpg",
        alt: "10 Marla Corner House 3 Sides Open with Solar in DHA Phase 2 Islamabad",
        objectPosition: "50% 25%",
      },
    ],
    description:
      "10 Marla corner house with 3 sides open and solar installed in DHA Phase 2, Islamabad. Includes 5 bedrooms and 6 bathrooms, ready to move.",
    features: ["Corner", "3 Sides Open", "Solar Installed", "Ready to Move"],
  },
  {
    id: "9",
    slug: "corner-pair-plots-23-24-lane-14-sector-d-dha-2",
    title: "Corner Pair Plots No. 23 & 24, Lane 14",
    purpose: "sale",
    type: "plot",
    area: "DHA Phase 2",
    sector: "Sector D",
    city: "Islamabad",
    size: "1 Kanal each",
    price: 45_000_000,
    priceNote: "PKR 4.5 Crore each (PKR 9 Crore for the pair)",
    images: [],
    description:
      "Corner pair residential plots (Plots No. 23 & 24) on Lane 14 in Sector D, DHA Phase 2, Islamabad. Available individually or as a 2 Kanal pair.",
    features: ["Corner Pair", "Lane 14", "1 Kanal Each"],
  },
  {
    id: "10",
    slug: "1-kanal-plot-street-14-sector-j-dha-2",
    title: "1 Kanal Plot, Street 14",
    purpose: "sale",
    type: "plot",
    area: "DHA Phase 2",
    sector: "Sector J",
    city: "Islamabad",
    size: "1 Kanal",
    price: 46_500_000,
    images: [],
    description:
      "1 Kanal residential plot located on Street 14 in Sector J, DHA Phase 2, Islamabad. Direct owner deal with transparent price guidance.",
    features: ["Street 14", "Sector J", "1 Kanal"],
  },
  {
    id: "11",
    slug: "2-shops-pothwar-avenue-plaza-dha-phase-1",
    title: "2 Shops 12×14, Pothwar Avenue Plaza",
    purpose: "sale",
    type: "commercial",
    area: "DHA Phase 1",
    city: "Islamabad",
    size: "2 Marla",
    price: 15_000_000,
    images: [],
    description:
      "Two commercial shops (12×14 ft) in Pothwar Avenue Plaza, DHA Phase 1, Islamabad. Suitable for retail or commercial investment.",
    features: ["2 Shops (12×14)", "Pothwar Avenue Plaza"],
  },
  {
    id: "12",
    slug: "double-shop-main-haider-road-saddar-rawalpindi",
    title: "Double Shop 14.5×37, Main Haider Road",
    purpose: "sale",
    type: "commercial",
    area: "Saddar Rawalpindi",
    city: "Rawalpindi",
    size: "5.3 Marla / 1,200 sq ft",
    price: 205_000_000,
    rentPrice: 800_000,
    priceNote: "PKR 20.5 Crore (or PKR 8 Lakh / month rent)",
    images: [],
    description:
      "Prime double commercial shop (14.5×37 ft, 1,200 sq ft) on Main Haider Road, Saddar, Rawalpindi Cantt. Available for purchase or monthly lease.",
    features: ["Double Shop (14.5×37)", "Main Haider Road", "Sale or Rent"],
  },
  {
    id: "13",
    slug: "5-marla-designer-house-sector-f-dha-phase-5",
    title: "5 Marla Designer House",
    purpose: "sale",
    type: "house",
    area: "DHA Phase 5",
    sector: "Sector F",
    city: "Islamabad",
    size: "5 Marla",
    price: 42_000_000,
    images: [],
    description:
      "5 Marla designer house in Sector F, DHA Phase 5, Islamabad. Ideal for families seeking a modern residence in DHA Phase 5.",
    features: ["Designer House", "Sector F", "5 Marla"],
  },
  {
    id: "14",
    slug: "apartment-samama-tower-gulberg-greens",
    title: "Apartment, Samama Tower",
    purpose: "sale",
    type: "apartment",
    area: "Gulberg Greens",
    city: "Islamabad",
    size: "735 sq ft",
    price: 15_500_000,
    bedrooms: 2,
    bathrooms: 2,
    images: [],
    description:
      "2-bedroom, 2-bathroom apartment spanning 735 sq ft in Samama Tower, Gulberg Greens, Islamabad.",
    features: ["Samama Tower", "735 sq ft", "2 Bedrooms"],
  },
  {
    id: "15",
    slug: "1-kanal-designer-house-for-rent-solar-sector-b-dha-2",
    title: "1 Kanal Designer House for Rent, 25 KVA Solar",
    purpose: "rent",
    type: "house",
    area: "DHA Phase 2",
    sector: "Sector B",
    city: "Islamabad",
    size: "1 Kanal",
    price: 480_000,
    bedrooms: 5,
    bathrooms: 6,
    images: [],
    description:
      "1 Kanal designer house available for rent in Sector B, DHA Phase 2, Islamabad. Features 5 bedrooms, 6 bathrooms, and a 25 KVA solar system.",
    features: ["25 KVA Solar", "Designer House", "Sector B"],
  },
  {
    id: "16",
    slug: "2-kanal-farm-style-house-gated-community-bani-gala",
    title: "2 Kanal Farm-Style House, Gated Community",
    purpose: "sale",
    type: "house",
    area: "Bani Gala",
    city: "Islamabad",
    size: "2 Kanal",
    price: 128_000_000,
    bedrooms: 5,
    bathrooms: 6,
    images: [],
    description:
      "2 Kanal farm-style residence within a gated community in Bani Gala, Islamabad, offering 5 bedrooms and 6 bathrooms.",
    features: ["Farm-Style", "Gated Community", "2 Kanal"],
  },
];

export const AREAS = [
  {
    name: "DHA Phase 2",
    subtitle: "Sectors A–H, J",
    href: "/listings?area=DHA+Phase+2",
  },
  {
    name: "DHA Phase 1",
    subtitle: "Commercial & Residential",
    href: "/listings?area=DHA+Phase+1",
  },
  {
    name: "DHA Phase 5",
    subtitle: "Designer Homes & Plots",
    href: "/listings?area=DHA+Phase+5",
  },
  {
    name: "Gulberg Greens",
    subtitle: "Apartments & Plots",
    href: "/listings?area=Gulberg+Greens",
  },
  {
    name: "Bani Gala",
    subtitle: "Farm-Style Residences",
    href: "/listings?area=Bani+Gala",
  },
  {
    name: "Saddar Rawalpindi",
    subtitle: "Main Haider Road & Cantt",
    href: "/listings?area=Saddar+Rawalpindi",
  },
] as const;
