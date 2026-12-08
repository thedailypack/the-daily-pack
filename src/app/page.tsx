import type { Metadata } from "next";
import { HomePageContent } from "@/components/HomePageContent";
import { getInstagramPosts } from "@/lib/instagram";

export const metadata: Metadata = {
  title: "Premium Honden Service Amsterdam | The Daily Pack",
  description:
    "Upgrade de dag van jouw hond. Wandelen, socialiseren en — bij kou, regen of veel energie — de loopband. In kleine groepen. Amsterdam.",
};

export default async function HomePage() {
  const instagramPosts = await getInstagramPosts();
  return <HomePageContent instagramPosts={instagramPosts} />;
}
