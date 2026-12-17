import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { AREAS } from "@/data/listings";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function Footer() {
  return (
    <footer className="border-t border-hairline-dark bg-obsidian text-ink-light pb-20 md:pb-0">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/wam-logo-mark.png"
                alt={SITE.name}
                width={52}
                height={48}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-ink-light/75">
              Senior realtors in DHA Phase 2 Islamabad since 2007. Direct,
              transparent deals with owners for luxury homes, prime plots, and
              commercial property.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-light/80">
              <li>
                <Link
                  href="/listings?purpose=sale"
                  className="hover:text-gold transition-colors"
                >
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link
                  href="/listings?purpose=rent"
                  className="hover:text-gold transition-colors"
                >
                  Properties for Rent
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-gold transition-colors">
                  Sell Your Property
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-gold transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-gold">
              Areas Covered
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-light/80">
              {AREAS.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="hover:text-gold transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-sans font-semibold uppercase tracking-[0.16em] text-gold">
              Office & Direct Line
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ink-light/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{SITE.address.full}</span>
              </p>
              <p>
                <a
                  href={SITE.phone.tel}
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" />
                  <span>{SITE.phone.display}</span>
                </a>
              </p>
              <p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-gold hover:underline"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Message on WhatsApp</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-hairline-dark pt-8 text-xs text-ink-light/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.address.short}</p>
        </div>
      </div>
    </footer>
  );
}
