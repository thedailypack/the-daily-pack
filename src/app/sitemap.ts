import type { MetadataRoute } from "next";
import { blogSlugs } from "@/lib/i18n/page-content";

// Alle openbare pagina's (/sitemap.xml). De taal (NL/EN) wordt met een cookie gekozen en heeft geen eigen adressen,
// dus elke pagina staat er één keer in. Blogberichten komen uit dezelfde lijst als de blogpagina's zelf.
const basis = "https://thedailypack.nl";

const paginas = [
  "/",
  "/diensten/pack-ronde",
  "/diensten/eigen-ronde",
  "/diensten/overnachting",
  "/hoe-het-werkt/werkwijze",
  "/hoe-het-werkt/tijden-tarieven",
  "/hoe-het-werkt/pack-regels",
  "/hoe-het-werkt/faq",
  "/over-ons",
  "/over-ons/loopband",
  "/contact",
  "/blog",
  "/algemene-voorwaarden",
  "/privacy",
  "/bedrijfsinformatie",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paginas.map((pad) => ({ url: pad === "/" ? basis : `${basis}${pad}` })),
    ...blogSlugs.map((slug) => ({ url: `${basis}/blog/${slug}` })),
  ];
}
