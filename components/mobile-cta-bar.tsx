import { Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

export function MobileCtaBar() {
  return (
    <>
      {/* Mobile sticky bottom bar: Call + WhatsApp */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-hairline-dark bg-obsidian p-2.5 gap-2.5 md:hidden">
        <a
          href={SITE.phone.tel}
          className="flex h-11 items-center justify-center gap-2 rounded-md border border-gold/40 bg-charcoal text-sm font-medium text-ink-light transition-colors hover:border-gold"
        >
          <Phone className="h-4 w-4 text-gold" />
          <span>Call</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-md bg-whatsapp text-sm font-semibold text-obsidian transition-colors hover:bg-[#20BD5A]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop floating WhatsApp button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message WAM Builders & Realtors on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 rounded-md bg-whatsapp px-4 py-3 text-sm font-semibold text-obsidian shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
