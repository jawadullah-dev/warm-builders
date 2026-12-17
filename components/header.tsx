"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const NAV_LINKS = [
  { label: "Buy", href: "/listings?purpose=sale" },
  { label: "Rent", href: "/listings?purpose=rent" },
  { label: "Sell", href: "/sell" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline-dark bg-obsidian/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-4 sm:px-6 lg:h-[72px]">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
          aria-label={SITE.name}
        >
          <Image
            src="/brand/wam-logo-mark.png"
            alt="WAM Builders & Realtors"
            width={48}
            height={44}
            priority
            className="h-10 w-auto md:h-11 object-contain"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/listings?purpose=sale"
                ? pathname === "/listings"
                : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 hover:text-gold",
                  isActive ? "text-gold" : "text-ink-light/85"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={SITE.phone.tel}
            className="flex items-center gap-2 text-sm font-medium text-ink-light/90 transition-colors hover:text-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold" />
            <span>{SITE.phone.display}</span>
          </a>
          <Button asChild size="sm">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghostDark"
                size="icon"
                aria-label="Open menu"
                className="text-ink-light"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-obsidian text-ink-light">
              <SheetHeader className="border-b border-hairline-dark pb-4 text-left">
                <SheetTitle className="flex items-center gap-3">
                  <Image
                    src="/brand/wam-logo-mark.png"
                    alt="WAM Builders & Realtors"
                    width={44}
                    height={40}
                    className="h-10 w-auto object-contain"
                  />
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="mt-4 flex flex-col gap-1"
              >
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-medium uppercase tracking-[0.14em] text-ink-light/90 transition-colors hover:bg-charcoal hover:text-gold"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 border-t border-hairline-dark pt-5">
                <a
                  href={SITE.phone.tel}
                  className="flex items-center justify-center gap-2 rounded-md border border-hairline-dark py-3 text-sm font-medium text-ink-light hover:border-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  <span>{SITE.phone.display}</span>
                </a>
                <Button asChild variant="whatsapp" className="w-full">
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
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
