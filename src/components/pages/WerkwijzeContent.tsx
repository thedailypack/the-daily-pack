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
import { useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function WerkwijzeContent() {
  const { p, t } = useLocale();
  const c = p.werkwijze;
  const cta = p.ctaDefaults.readyStart;
  // Voorbeeld van het Wandelverslag: open of dicht via het woord "voorbeeld" in de laatste stap
  const [voorbeeldOpen, setVoorbeeldOpen] = useState(false);
  const laatste = c.sessionSteps.length - 1;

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
            i === laatste && c.reportExample
              ? {
                  ...step,
                  afterTitle: (
                    <button
                      type="button"
                      aria-expanded={voorbeeldOpen}
                      aria-controls="wandelverslag-voorbeeld"
                      onClick={() => setVoorbeeldOpen((open) => !open)}
                      className="cursor-pointer text-green-deep underline underline-offset-4 hover:text-green"
                    >
                      {c.reportExample.summary}
                    </button>
                  ),
                }
              : step,
          )}
        />
        {/* Het voorbeeld zelf, onder de stappen over de volle breedte; standaard dicht */}
        {c.reportExample && (
          <div
            id="wandelverslag-voorbeeld"
            hidden={!voorbeeldOpen}
            className="mt-7 rounded-[32px] bg-sand px-6 py-8 sm:px-8"
          >
            <p>{c.reportExample.placeholder}</p>
          </div>
        )}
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
