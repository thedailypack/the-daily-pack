import type { MetadataRoute } from "next";

// Zoekmachines mogen de hele website lezen (/robots.txt), met een verwijzing naar de sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://thedailypack.nl/sitemap.xml",
  };
}
