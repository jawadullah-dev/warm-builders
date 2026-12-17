import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Handshake,
  Home,
  KeyRound,
  Landmark,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Real Estate Services in DHA Islamabad",
  description:
    "Buy a home, sell your property, plots & investment, commercial property, rentals, and investment guidance in DHA Phase 1, 2 & 5 Islamabad.",
};

const SERVICES_DETAIL = [
  {
    title: "Buy a Home",
    description:
      "Designer houses in DHA Phase 2 & 5, 5 Marla to 2 Kanal, ready to move.",
    cta: { label: "Browse Houses", href: "/listings?type=house" },
    icon: Home,
  },
  {
    title: "Sell Your Property",
    description:
      "Marketed to serious buyers across property portals and our own buyer network.",
    cta: { label: "List Your Property", href: "/sell" },
    icon: Handshake,
  },
  {
    title: "Plots & Investment",
    description:
      "Corner, boulevard and park-facing plots in Sectors A–J, plus DHA 1 & 5, with honest price guidance.",
    cta: { label: "View Plots", href: "/listings?type=plot" },
    icon: Landmark,
  },
  {
    title: "Commercial Property",
    description: "Shops and buildings in DHA and Saddar Rawalpindi.",
    cta: { label: "View Commercial", href: "/listings?type=commercial" },
    icon: Building2,
  },
  {
    title: "Rentals",
    description:
      "Houses, portions and commercial space in DHA 2 and Rawalpindi.",
    cta: { label: "View Rentals", href: "/listings?purpose=rent" },
    icon: KeyRound,
  },
  {
    title: "Investment Guidance",
    description:
      "Which sector, which street, what price, from realtors who work these streets daily.",
    cta: { label: "Speak With Us", href: "/contact" },
    icon: Compass,
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-obsidian py-16 text-ink-light">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Advisory &amp; Brokerage
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            Our Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-light/75">
            Focused property brokerage across DHA Phase 1, 2 &amp; 5, Gulberg
            Greens, Bani Gala, and Saddar Rawalpindi.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] space-y-6 px-4 sm:px-6">
          {SERVICES_DETAIL.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 1;
            return (
              <div
                key={service.title}
                className={cn(
                  "grid items-center gap-6 rounded-md border border-hairline bg-white p-6 sm:p-10 lg:grid-cols-12",
                  isEven && "bg-obsidian text-ink-light border-hairline-dark"
                )}
              >
                <div className="lg:col-span-8 flex items-start gap-5">
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-md border",
                      isEven
                        ? "border-gold/30 bg-charcoal text-gold"
                        : "border-hairline bg-ivory text-gold-text"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl font-medium">
                      {service.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed sm:text-base",
                        isEven ? "text-ink-light/80" : "text-muted-warm"
                      )}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end">
                  <Button
                    asChild
                    variant={isEven ? "default" : "outline"}
                    className="w-full sm:w-auto"
                  >
                    <Link href={service.cta.href}>
                      <span>{service.cta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-hairline bg-white py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6">
          <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
            Looking to buy or sell in DHA? Message us on WhatsApp.
          </h2>
          <div className="mt-6 flex justify-center">
            <Button asChild variant="whatsapp" size="lg">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
