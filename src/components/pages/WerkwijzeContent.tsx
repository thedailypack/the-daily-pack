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
        <Stappen steps={c.sessionSteps} />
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
