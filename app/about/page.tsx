import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { TEAM } from "@/data/team";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "About WAM Builders & Realtors",
  description:
    "WAM Builders & Realtors, based at Plaza 43, Sector D Commercial, DHA Phase 2, Islamabad. Led by Syed Mubashar with senior realtors working in DHA 2 since 2007.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-obsidian py-16 text-ink-light lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {SITE.tagline}
              </p>
              <h1 className="mt-3 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
                About {SITE.name}
              </h1>
              <p className="mt-6 text-base leading-relaxed text-ink-light/85">
                WAM Builders &amp; Realtors, based at Plaza 43, Sector D
                Commercial, DHA Phase 2, offers professional property solutions
                for buying, selling and investment. Led by Syed Mubashar, our
                team of senior realtors has worked in DHA 2 Islamabad since
                2007, dealing in quality properties and providing reliable
                guidance for secure real estate transactions. From designer 1
                Kanal houses to corner plots and commercial shops, we arrange
                direct, transparent deals with owners, so you buy with
                confidence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button asChild>
                  <Link href="/listings">Browse Listings</Link>
                </Button>
                <Button asChild variant="outlineDark">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-gold" />
                    <span>Message on WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-md border border-hairline-dark bg-charcoal p-8 sm:p-10">
                <Image
                  src="/brand/wam-logo-full.png"
                  alt={SITE.name}
                  width={280}
                  height={345}
                  className="mx-auto h-64 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-hairline bg-white py-6">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <ul className="flex flex-col justify-between gap-3 text-sm text-ink sm:flex-row sm:items-center">
            {SITE.trustStrip.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-gold-text shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
              Our Realtors
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
              Team
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-4 rounded-md border border-hairline bg-white p-6"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-gold/40 bg-obsidian font-serif text-lg font-medium text-gold">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-ink">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-muted-warm">
                    {member.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
