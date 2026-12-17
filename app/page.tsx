import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Compass,
  Handshake,
  Home,
  KeyRound,
  Landmark,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { AREAS, LISTINGS } from "@/data/listings";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/listing-card";
import { HeroSearch } from "@/components/hero-search";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const SERVICES = [
  {
    title: "Buy a Home",
    description:
      "Designer houses in DHA Phase 2 & 5, 5 Marla to 2 Kanal, ready to move.",
    icon: Home,
  },
  {
    title: "Sell Your Property",
    description:
      "Marketed to serious buyers across property portals and our own buyer network.",
    icon: Handshake,
  },
  {
    title: "Plots & Investment",
    description:
      "Corner, boulevard and park-facing plots in Sectors A–J, plus DHA 1 & 5, with honest price guidance.",
    icon: Landmark,
  },
  {
    title: "Commercial Property",
    description: "Shops and buildings in DHA and Saddar Rawalpindi.",
    icon: Building2,
  },
  {
    title: "Rentals",
    description:
      "Houses, portions and commercial space in DHA 2 and Rawalpindi.",
    icon: KeyRound,
  },
  {
    title: "Investment Guidance",
    description:
      "Which sector, which street, what price, from realtors who work these streets daily.",
    icon: Compass,
  },
];

const WHY_WAM = [
  {
    title: "Direct deal with owner",
    description:
      "Transparent negotiations arranged directly between buyer and owner.",
  },
  {
    title: "Senior DHA specialists",
    description:
      "Led by Syed Mubashar with deep street-level knowledge of DHA 2 since 2007.",
  },
  {
    title: "Honest price guidance",
    description:
      "Realistic demand valuations grounded in active DHA and Islamabad transactions.",
  },
  {
    title: "Response within 24 hours",
    description:
      "Prompt replies on call and WhatsApp for viewings, pricing, and availability.",
  },
  {
    title: "English & Urdu",
    description:
      "Clear communication for local families and overseas Pakistani investors.",
  },
];

export default function HomePage() {
  const heroListing = LISTINGS[0];
  const heroImage = heroListing.images[0];
  const featuredListings = LISTINGS.filter((l) => l.featured).slice(0, 6);

  return (
    <>
      {/* 1. Split Hero on Obsidian */}
      <section className="bg-obsidian text-ink-light">
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7 animate-fade-up">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">
                {SITE.tagline}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink-light sm:text-5xl lg:text-[54px]">
                Luxury homes &amp; prime plots in DHA Islamabad.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-light/80 sm:text-lg">
                Designer houses, corner plots and commercial property across DHA
                Phase 1, 2 &amp; 5, with direct deals with owners, guided by
                senior realtors working in DHA 2 since 2007.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Button asChild size="lg">
                  <Link href="/listings">
                    <span>Browse Listings</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outlineDark" size="lg">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-gold" />
                    <span>WhatsApp Us</span>
                  </a>
                </Button>
              </div>

              <HeroSearch />
            </div>

            <div className="lg:col-span-5">
              <Link
                href={`/listings/${heroListing.slug}`}
                className="group relative block overflow-hidden rounded-md border border-hairline-dark bg-charcoal"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    style={{ objectPosition: "50% 15%" }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                    Featured Residence · {heroListing.size}
                  </p>
                  <p className="mt-1 font-serif text-lg font-medium text-ink-light">
                    {heroListing.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-light/75">
                    {heroListing.area}, {heroListing.city}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Slim Trust Strip */}
        <div className="border-t border-hairline-dark bg-charcoal/60">
          <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6">
            <ul className="flex flex-col items-start justify-between gap-2.5 text-xs tracking-[0.06em] text-ink-light/85 sm:flex-row sm:items-center">
              {SITE.trustStrip.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Featured Listings (Ivory) */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
                Selected Portfolio
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Featured Properties
              </h2>
            </div>
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-text hover:underline"
            >
              <span>View all listings</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services (Ivory, bordered top) */}
      <section className="border-t border-hairline bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
              Advisory &amp; Brokerage
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
              How We Help You
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-md border border-hairline bg-white p-6 transition-shadow duration-200 hover:shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-ivory text-gold-text">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-warm">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why WAM (Dark band) */}
      <section className="bg-obsidian py-20 text-ink-light lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Why WAM
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ink-light sm:text-4xl">
                Trusted in DHA Phase 2 since 2007.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-light/75">
                Led by {SITE.leadAgent} from {SITE.address.short}, our focus is
                straightforward: verified properties, direct owner meetings, and
                accurate market advice.
              </p>
              <div className="mt-7">
                <Button asChild variant="outlineDark">
                  <Link href="/about">About Our Team</Link>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {WHY_WAM.map((item) => (
                <div
                  key={item.title}
                  className="rounded-md border border-hairline-dark bg-charcoal p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <TrendingUp className="h-4 w-4 text-gold shrink-0" />
                    <h3 className="font-serif text-lg font-medium text-ink-light">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-light/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Areas We Cover (Ivory) */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
              Locations
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
              Areas We Cover
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS.map((area) => (
              <Link
                key={area.name}
                href={area.href}
                className="group flex items-center justify-between rounded-md border border-hairline bg-white p-6 transition-all duration-200 hover:border-gold/60 hover:shadow-sm"
              >
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink group-hover:text-gold-text transition-colors">
                    {area.name}
                  </h3>
                  <p className="mt-1 text-xs text-muted-warm">{area.subtitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-warm transition-transform duration-200 group-hover:translate-x-1 group-hover:text-gold-text" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Sell CTA + Contact / Map Band */}
      <section className="border-t border-hairline bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
                Direct Advisory
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Looking to buy or sell in DHA? Message us on WhatsApp.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-warm">
                Visit our office at {SITE.address.full} or reach{" "}
                {SITE.leadAgent} directly by phone or WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Button asChild variant="whatsapp" size="lg">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>WhatsApp {SITE.phone.display}</span>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/sell">List Your Property</Link>
                </Button>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 border-t border-hairline pt-6 text-sm text-muted-warm">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-text shrink-0" />
                  <span>{SITE.address.full}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gold-text shrink-0" />
                  <a
                    href={SITE.phone.tel}
                    className="font-medium text-ink hover:text-gold-text"
                  >
                    {SITE.phone.display}
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-md border border-hairline bg-ivory">
                <iframe
                  title="WAM Builders & Realtors Office Location"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
