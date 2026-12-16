"use client";

import Link from "next/link";
import {
  Afsluiter,
  Blokken,
  Kop2,
  Pagina,
  PaginaIntro,
  Paneel,
  Rijen,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function TijdenTarievenContent() {
  const { p, t } = useLocale();
  const c = p.tijden;
  const cta = p.ctaDefaults.readyStart;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/laadruimte.jpg"
      />

      <Sectie>
        <Kop2>{c.ratesHeading}</Kop2>
        <Rijen rows={c.rates} />
      </Sectie>

      <Sectie>
        {/* Annuleren staat na Overnachting (het derde blok) en vóór Kennismaking; de link in de tekstkleur van het blok */}
        <Blokken
          items={[
            ...c.blocks.slice(0, 3),
            {
              title: c.cancel.title,
              text: (
                <>
                  {/* Drie punten, daaronder ziekte en de link naar de voorwaarden. Spans met de rol van een lijst, omdat de
                      tekst van een blok in een <p> staat (daarin mag geen <ul>). */}
                  <span role="list" className="mb-4 block list-disc space-y-2 pl-5">
                    {c.cancel.points.map((punt) => (
                      <span key={punt} role="listitem" className="list-item">
                        {punt}
                      </span>
                    ))}
                  </span>
                  <span className="block">{c.cancel.illness}</span>
                  {c.cancel.textBefore}
                  <Link
                    href="/algemene-voorwaarden"
                    className="font-bold underline underline-offset-4 hover:decoration-2"
                  >
                    {c.cancel.linkLabel}
                  </Link>
                  {c.cancel.textAfter}
                </>
              ),
            },
            ...c.blocks.slice(3),
          ]}
        />
      </Sectie>

      <Sectie>
        <Paneel>
          <Kop2>{c.availabilityHeading}</Kop2>
          <Rijen rows={c.rounds} />
          <p className="mt-7 max-w-[860px]">
            {c.areaNoteBefore}
            <Link
              href="/contact"
              className="font-bold text-green-deep underline underline-offset-4 hover:text-green"
            >
              {c.areaNoteLink}
            </Link>
            {c.areaNoteAfter}
          </p>
          <p className="mt-3.5 max-w-[860px]">{c.closedNote}</p>
        </Paneel>
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.portal.aanmelden}
      />
    </Pagina>
  );
}
