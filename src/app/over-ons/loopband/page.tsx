import type { Metadata } from "next";
import { LoopbandContent } from "@/components/pages/LoopbandContent";

export const metadata: Metadata = {
  title: "De loopband",
  description:
    "Gecontroleerde beweging en stoom afblazen: de loopband van The Daily Pack, een aanvulling op de wandeling voor honden tot 60 cm schofthoogte.",
};

export default function LoopbandPage() {
  return <LoopbandContent />;
}
