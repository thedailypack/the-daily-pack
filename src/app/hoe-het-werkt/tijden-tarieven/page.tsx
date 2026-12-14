import type { Metadata } from "next";
import { TijdenTarievenContent } from "@/components/pages/TijdenTarievenContent";

export const metadata: Metadata = {
  title: "Tijden en tarieven",
  description:
    "Prijzen en beschikbare tijden van Pack Ronde, Eigen Ronde en Kennismaking bij The Daily Pack Amsterdam.",
};

export default function TijdenTarievenPage() {
  return <TijdenTarievenContent />;
}
