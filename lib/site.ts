export const SITE = {
  name: "WAM Builders & Realtors",
  shortName: "WAM",
  tagline: "DHA Islamabad · Since 2007",
  leadAgent: "Syed Mubashar",
  address: {
    street: "Plaza 43, Sector D Commercial",
    area: "DHA Phase 2",
    city: "Islamabad",
    country: "Pakistan",
    full: "Plaza 43, Sector D Commercial, DHA Phase 2, Islamabad, Pakistan",
    short: "Plaza 43, Sector D Commercial, DHA Phase 2, Islamabad",
    mapQuery: "Plaza 43 Sector D Commercial DHA Phase 2 Islamabad",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plaza+43+Sector+D+Commercial+DHA+Phase+2+Islamabad",
  },
  phone: {
    display: "0331 4111145",
    tel: "tel:+923314111145",
    raw: "923314111145",
  },
  whatsapp: {
    baseUrl: "https://wa.me/923314111145",
    generalPrefill:
      "Assalam o Alaikum, mujhe DHA mein property ke baare mein baat karni hai.",
    listingPrefill: (title: string) =>
      `Assalam o Alaikum, mujhe ${title} ki details chahiyein.`,
  },
  trustStrip: [
    "120+ listings on Zameen.com",
    "Titanium+ Trusted Agent on Zameen.com",
    "DHA Phase 2 specialists since 2007",
  ] as const,
  seo: {
    defaultTitle:
      "WAM Builders & Realtors | DHA Phase 2 Islamabad Property: Houses & Plots for Sale",
    defaultDescription:
      "Buy and sell designer houses, plots and commercial property in DHA Phase 1, 2 & 5 Islamabad with WAM Builders & Realtors, Plaza 43 Sector D DHA 2. Call/WhatsApp 0331 4111145.",
  },
} as const;

export function getWhatsAppUrl(message?: string): string {
  const text = message ?? SITE.whatsapp.generalPrefill;
  return `${SITE.whatsapp.baseUrl}?text=${encodeURIComponent(text)}`;
}
