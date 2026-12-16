"use client";

import {
  Afsluiter,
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
          {/* Vaste opbouw: uitleg, Inbegrepen (vinkjes zoals op de dienstkaarten van de homepage) en Voorwaarden, met
              een dunne lijn ertussen. De oude regel "notice" wordt niet meer getoond. */}
          <div className="mt-6 border-t border-sand pt-6">
            <p className="mb-3 font-bold">{c.subscription.includedLabel}</p>
            <ul className="flex flex-col gap-1.5">
              {c.subscription.included.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden className="font-bold text-green-deep">
                    ✓
                  </span>
                  <span className="min-w-0">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 border-t border-sand pt-6">
            <p className="mb-3 font-bold">{c.subscription.termsLabel}</p>
            <dl className="flex flex-col gap-3 sm:gap-1.5">
              {c.subscription.terms.map((regel) => (
                <div
                  key={regel.label}
                  className="grid grid-cols-1 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-x-6"
                >
                  <dt className="font-bold">{regel.label}</dt>
                  <dd>{regel.value}</dd>
                </div>
              ))}
            </dl>
          </div>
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
        href={site.portal.aanmelden}
      />
    </Pagina>
  );
}
