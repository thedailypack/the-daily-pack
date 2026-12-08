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

export function LoopbandContent() {
  const { p, t } = useLocale();
  const c = p.loopband;
  const cta = p.ctaDefaults.readyStart;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/loopband.jpg"
      />

      <Sectie>
        <Blokken items={c.blocks} />
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        text={c.ctaText}
        button={t.header.bookIntro}
        href={site.collar.kennismaking}
      />
    </Pagina>
  );
}
