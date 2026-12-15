"use client";

import {
  Afsluiter,
  Blokken,
  Pagina,
  PaginaIntro,
  Pill,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

// Zelfde opbouw als de pagina Eigen Ronde: intro, blokken, de knop naar Tijden en tarieven en de afsluiter
export function OvernachtingContent() {
  const { p, t } = useLocale();
  const c = p.overnachting;
  const cta = p.ctaDefaults.readyStart;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/hond.jpg"
      />

      <Sectie>
        <Blokken items={c.blocks} />
      </Sectie>

      {/* Zelfde knop (tekst en bestemming) als op de pagina's Pack Ronde en Eigen Ronde */}
      <Sectie>
        <Pill href="/hoe-het-werkt/tijden-tarieven" className="bg-sand px-8 py-4 text-dark">
          {p.packRonde.noSubscription.ratesLinkLabel}
        </Pill>
      </Sectie>

      {/* Een Overnachting kan alleen na een Kennismaking: dezelfde knop en link als op de pagina Pack Ronde */}
      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.portal.aanmelden}
      />
    </Pagina>
  );
}
