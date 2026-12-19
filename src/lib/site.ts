// Het klantportaal: Inloggen en alle boekknoppen ("Plan een Kennismaking", "Plan een Eigen Ronde") gaan hierheen.
const portaalUrl = "https://dailypack-portaal.vercel.app";

export const site = {
  name: "The Daily Pack",
  shortName: "TDP",
  tagline: "Premium hondenuitlaatservice Amsterdam",
  email: "info@thedailypack.nl",
  emailHref: "mailto:info@thedailypack.nl",
  // Alle reviews op Google (link onder de reviews op de homepage)
  googleReviewsUrl: "https://share.google/FjyAbRvRJF4B3kVVF",
  instagram: {
    profileUrl: "https://www.instagram.com/thedailypack.dog",
    // Publieke Behold-feed (geen geheim), voor de Instagram-sectie op de homepage.
    feedUrl:
      process.env.BEHOLD_FEED_URL ??
      "https://feeds.behold.so/uXM3xNAT681BQMSvib2b",
  },
  instagramHandle: "@thedailypack.dog",
  phone: "+31 6 2131 7772",
  phoneHref: "tel:+31621317772",
  kvk: "70835225",
  vatId: "NL002249850B76",
  // Klantportaal: Inloggen (header) en Aanmelden (alle boekknoppen)
  portal: {
    login: `${portaalUrl}/inloggen`,
    aanmelden: `${portaalUrl}/aanmelden`,
  },
  contact: {
    // Web3Forms (gratis plan): publieke sleutel, mag in de code. Het formulier stuurt vanuit de browser.
    web3formsKey:
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
      "3f7a22e9-34a6-4795-98a9-c9f74001a48e",
  },
} as const;

export const nav = [
  {
    label: "Diensten",
    href: "/diensten/pack-ronde",
    children: [
      { label: "Pack Ronde", href: "/diensten/pack-ronde" },
      { label: "Eigen Ronde", href: "/diensten/eigen-ronde" },
    ],
  },
  {
    label: "Hoe het werkt",
    href: "/hoe-het-werkt/werkwijze",
    children: [
      { label: "Werkwijze", href: "/hoe-het-werkt/werkwijze" },
      { label: "Tijden & Tarieven", href: "/hoe-het-werkt/tijden-tarieven" },
      { label: "Pack Regels", href: "/hoe-het-werkt/pack-regels" },
      { label: "Veelgestelde vragen", href: "/hoe-het-werkt/faq" },
    ],
  },
  {
    label: "Over ons",
    href: "/over-ons",
    children: [
      { label: "The Daily Pack", href: "/over-ons" },
      { label: "Loopband", href: "/over-ons/loopband" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
    children: [] as { label: string; href: string }[],
  },
] as const;

export const footerLegal = [
  { label: "Algemene Voorwaarden", href: "/algemene-voorwaarden" },
  { label: "Privacy", href: "/privacy" },
  { label: "Bedrijfsinformatie", href: "/bedrijfsinformatie" },
] as const;
