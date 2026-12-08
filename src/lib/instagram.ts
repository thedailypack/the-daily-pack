import { site } from "@/lib/site";

/** Eén Instagram-post zoals de homepage hem toont. */
export type InstagramPost = {
  id: string;
  permalink: string;
  imageUrl: string;
  alt: string;
};

/** Velden uit de Behold-feed die we gebruiken (gecontroleerd met een echte fetch). */
type BeholdPost = {
  id?: string;
  permalink?: string;
  caption?: string;
  prunedCaption?: string;
  sizes?: { medium?: { mediaUrl?: string } };
};

const MAX_POSTS = 5;
const MAX_ALT = 100;
const FALLBACK_ALT = "Instagram-post van The Daily Pack";

/** Korte alt-tekst uit het bijschrift: hooguit ongeveer 100 tekens, afgebroken op een woord. */
function altFromCaption(caption: string | undefined): string {
  const text = (caption ?? "").replace(/\s+/g, " ").trim();
  if (!text) return FALLBACK_ALT;
  if (text.length <= MAX_ALT) return text;
  const cut = text.slice(0, MAX_ALT);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

/**
 * Haalt de laatste posts op uit de Behold-feed, server-side.
 * Elke 6 uur opnieuw (revalidate), zodat we ruim onder het gratis Behold-limiet blijven.
 * Bij een fout of een lege feed: een lege lijst; de pagina toont dan alleen kop en volg-knop.
 */
export async function getInstagramPosts(): Promise<InstagramPost[]> {
  try {
    const res = await fetch(site.instagram.feedUrl, {
      next: { revalidate: 21600 },
    });
    if (!res.ok) {
      throw new Error(`Behold-feed gaf HTTP ${res.status}`);
    }
    const data = (await res.json()) as { posts?: BeholdPost[] };
    const posts = Array.isArray(data.posts) ? data.posts : [];

    return posts
      .filter(
        (p): p is BeholdPost & { id: string; permalink: string } =>
          Boolean(p.id && p.permalink && p.sizes?.medium?.mediaUrl),
      )
      .slice(0, MAX_POSTS)
      .map((p) => ({
        id: p.id,
        permalink: p.permalink,
        imageUrl: p.sizes!.medium!.mediaUrl!,
        alt: altFromCaption(p.prunedCaption ?? p.caption),
      }));
  } catch (error) {
    console.error("Instagram-feed ophalen mislukt:", error);
    return [];
  }
}
