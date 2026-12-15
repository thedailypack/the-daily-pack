import type { Metadata } from "next";
import { EigenRondeContent } from "@/components/pages/EigenRondeContent";

export const metadata: Metadata = {
  title: "Eigen Ronde",
  description:
    "Privéwandeling voor één adres in Amsterdam-Noord, op afspraak. We lopen in de buurt van het ophaaladres. Maximaal twee honden.",
};

export default function EigenRondePage() {
  return <EigenRondeContent />;
}
