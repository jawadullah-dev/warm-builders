import type { Metadata } from "next";
import { SellForm } from "@/components/sell-form";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Your Property in DHA Islamabad",
  description:
    "List your house, plot, or commercial property in DHA Phase 1, 2 & 5 Islamabad with WAM Builders & Realtors. Direct deals with serious buyers.",
};

const STEPS = [
  {
    step: "01",
    title: "Share Property Details",
    description:
      "Send us the location, size, and demand price via the form or WhatsApp.",
  },
  {
    step: "02",
    title: "Valuation & Marketing",
    description:
      "We advise on current market demand and market your property across portals and our buyer network.",
  },
  {
    step: "03",
    title: "Direct Owner Deal",
    description:
      "We arrange viewings with serious buyers and facilitate a transparent deal directly with you.",
  },
];

export default function SellPage() {
  return (
    <>
      <section className="bg-obsidian py-16 text-ink-light">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            For Property Owners
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium sm:text-4xl lg:text-5xl">
            Sell Your Property
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-light/80 sm:text-base">
            Marketed to serious buyers across property portals and our own buyer
            network, with direct, transparent deals guided by {SITE.leadAgent}.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-text">
                  How It Works
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink sm:text-3xl">
                  Three straightforward steps
                </h2>
              </div>

              <div className="space-y-4">
                {STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-md border border-hairline bg-white p-5"
                  >
                    <span className="text-xs font-semibold tracking-[0.16em] text-gold-text">
                      {item.step}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-medium text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-warm">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <SellForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
