"use client";

import {
  Afsluiter,
  Chips,
  Kop2,
  Pagina,
  PaginaIntro,
  Paneel,
  Sectie,
  Stappen,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function WerkwijzeContent() {
  const { p, t } = useLocale();
  const c = p.werkwijze;
  const cta = p.ctaDefaults.readyStart;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/bus.jpg"
      />

      <Sectie>
        <Paneel>
          <Kop2>{c.introMeeting.title}</Kop2>
          <p className="max-w-[860px]">{c.introMeeting.text}</p>
        </Paneel>
      </Sectie>

      <Sectie>
        <Paneel tone="sand">
          <Kop2>{c.portal.title}</Kop2>
          <p className="max-w-[860px]">{c.portal.text}</p>
        </Paneel>
      </Sectie>

      <Sectie>
        <Kop2>{c.sessionHeading}</Kop2>
        <Stappen
          steps={c.sessionSteps.map((step, i) =>
            // Onder de laatste stap (Wandelverslag): de uitklapper met een voorbeeld, als die tekst er is
            i === c.sessionSteps.length - 1 && c.reportExample
              ? {
                  ...step,
                  extra: (
                    <details className="group mt-3">
                      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-3 font-bold text-green-deep [&::-webkit-details-marker]:hidden">
                        <span
                          aria-hidden
                          className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-soft-green text-xl leading-none text-green-deep transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                        >
                          +
                        </span>
                        {c.reportExample.summary}
                      </summary>
                      <div className="mt-3 rounded-[32px] bg-sand px-6 py-8 sm:px-8">
                        <p>{c.reportExample.placeholder}</p>
                      </div>
                    </details>
                  ),
                }
              : step,
          )}
        />
      </Sectie>

      <Sectie>
        <Kop2>{c.busHeading}</Kop2>
        <Chips items={c.busFeatures} />
      </Sectie>

      <Sectie>
        <Paneel tone="sand">
          <Kop2>{c.treadmill.title}</Kop2>
          <p className="max-w-[860px]">{c.treadmill.text}</p>
        </Paneel>
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.collar.kennismaking}
      />
    </Pagina>
  );
}
