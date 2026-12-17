import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export const metadata: Metadata = {
  title: "Contact WAM Builders & Realtors",
  description: `Visit WAM Builders & Realtors at ${SITE.address.full} or call/WhatsApp ${SITE.phone.display}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-obsidian py-16 text-ink-light">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-light/80">
            Speak directly with {SITE.leadAgent} and our team at{" "}
            {SITE.address.short}.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-md border border-hairline-dark bg-obsidian p-6 text-ink-light sm:p-8">
                <Image
                  src="/brand/wam-logo-full.png"
                  alt={SITE.name}
                  width={200}
                  height={246}
                  className="h-36 w-auto object-contain"
                />

                <div className="mt-6 space-y-4 border-t border-hairline-dark pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <p className="text-ink-light/85">{SITE.address.full}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-gold" />
                    <a
                      href={SITE.phone.tel}
                      className="font-medium text-ink-light hover:text-gold"
                    >
                      {SITE.phone.display}
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Button asChild variant="whatsapp" className="w-full">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      <span>WhatsApp {SITE.phone.display}</span>
                    </a>
                  </Button>
                  <Button asChild variant="outlineDark" className="w-full">
                    <a href={SITE.phone.tel}>
                      <Phone className="h-4 w-4 text-gold" />
                      <span>Call Now</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <ContactForm />

              <div className="overflow-hidden rounded-md border border-hairline bg-white">
                <iframe
                  title="WAM Builders & Realtors Office Map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-[320px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex items-center justify-between border-t border-hairline px-5 py-3.5 text-sm">
                  <span className="text-muted-warm">{SITE.address.short}</span>
                  <a
                    href={SITE.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-gold-text hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
