"use client";

import {
  Afsluiter,
  Blokken,
  Pagina,
  PaginaIntro,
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

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={cta.buttonLabel}
        href={site.collar.eigenRonde}
      />
    </Pagina>
  );
}
