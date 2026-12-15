import type { Metadata } from "next";
import { OvernachtingContent } from "@/components/pages/OvernachtingContent";

export const metadata: Metadata = {
  title: "Overnachting",
  description:
    "Jouw hond logeert bij ons thuis in Amsterdam-Noord. Brengen vanaf 17:00 uur, ophalen tot 10:00 uur. Alleen na een Kennismaking.",
};

export default function OvernachtingPage() {
  return <OvernachtingContent />;
}
