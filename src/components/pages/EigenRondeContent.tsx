"use client";

import {
  Afsluiter,
  Blokken,
  Kop2,
  Pagina,
  PaginaIntro,
  Pill,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function EigenRondeContent() {
  const { p } = useLocale();
  const c = p.eigenRonde;
  const cta = p.ctaDefaults.readyEigen;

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

      {/* Zelfde knop (tekst en bestemming) als onder "Liever geen abonnement?" op de pagina Pack Ronde */}
      <Sectie>
        {c.ratesTitle && <Kop2>{c.ratesTitle}</Kop2>}
        {c.ratesText && <p className="mb-4 max-w-[860px]">{c.ratesText}</p>}
        <Pill href="/hoe-het-werkt/tijden-tarieven" className="bg-sand px-8 py-4 text-dark">
          {p.packRonde.noSubscription.ratesLinkLabel}
        </Pill>
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={cta.buttonLabel}
        href={site.collar.eigenRonde}
      />
    </Pagina>
  );
}
