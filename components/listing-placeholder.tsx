import Image from "next/image";
import { cn } from "@/lib/utils";

export function ListingPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 overflow-hidden border-b border-gold/20 bg-obsidian p-6 text-center",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-3 rounded-sm border border-gold/20" />
      <Image
        src="/brand/wam-logo-mark.png"
        alt="WAM Builders & Realtors"
        width={48}
        height={44}
        className="h-10 w-auto object-contain opacity-90"
      />
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold/85">
        Photos on request
      </p>
    </div>
  );
}
