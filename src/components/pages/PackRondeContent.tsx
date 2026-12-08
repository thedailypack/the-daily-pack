"use client";

import {
  Afsluiter,
  Chips,
  Kop2,
  Pagina,
  PaginaIntro,
  Paneel,
  Pill,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function PackRondeContent() {
  const { p, t } = useLocale();
  const c = p.packRonde;
  const cta = p.ctaDefaults.readyJoin;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/loopband.jpg"
      />

      <Sectie>
        <Kop2>{c.howTitle}</Kop2>
        <p className="max-w-[860px]">{c.howText}</p>
      </Sectie>

      <Sectie>
        <Paneel>
          <Kop2>{c.subscription.title}</Kop2>
          <p className="max-w-[860px]">{c.subscription.text}</p>
          <p className="mb-3 mt-5 font-bold">{c.subscription.includedLabel}</p>
          <Chips items={c.subscription.included} />
          <p className="mt-5 max-w-[860px]">{c.subscription.notice}</p>
        </Paneel>
      </Sectie>

      <Sectie>
        <Kop2>{c.noSubscription.title}</Kop2>
        <p className="mb-4 max-w-[860px]">{c.noSubscription.text}</p>
        <Pill href="/hoe-het-werkt/tijden-tarieven">
          {c.noSubscription.ratesLinkLabel}
        </Pill>
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.collar.kennismaking}
      />
    </Pagina>
  );
}
