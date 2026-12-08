"use client";

import {
  Afsluiter,
  Blokken,
  Boogfoto,
  Pagina,
  PaginaIntro,
  container,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

// PLEK VOOR FOTO'S: het ontwerp heeft hier nog geen echte foto's.
// Tot die er zijn staan hier placeholders (zonder mensen) uit de overdrachtmap.
const fotoBovenaan = "/images/home/hond.jpg"; // later: Tim met honden bij het water
const fotoOverTim = "/images/home/bus.jpg"; // later: portret van Tim bij de bus

export function OverOnsContent() {
  const { p, t } = useLocale();
  const c = p.overOns;
  const cta = p.ctaDefaults.readyHappy;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={
          <>
            {c.titleBefore}
            <em>{c.titleEm}</em>
          </>
        }
        intro={c.intro}
        image={fotoBovenaan}
      />

      <section className={`${container} mb-[88px]`}>
        <h2 className="kop kop-2 mb-8">{c.valuesHeading}</h2>
        <Blokken items={c.values} basis="flex-[1_1_440px]" />
      </section>

      <div className="mb-[88px] px-5 sm:px-8 xl:px-0">
        <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 rounded-[48px] bg-soft-green px-6 py-12 sm:px-10 md:rounded-[80px] md:px-14 md:py-16">
          <Boogfoto
            src={fotoOverTim}
            priority={false}
            className="h-[300px] flex-[1_1_320px] rounded-[48px_160px_48px_160px] sm:h-[380px]"
          />
          <div className="min-w-0 flex-[1_1_440px]">
            <h2 className="kop kop-2 mb-5">{c.aboutHeading}</h2>
            {c.aboutParagraphs.map((text, i) => (
              <p
                key={text.slice(0, 40)}
                className={i === c.aboutParagraphs.length - 1 ? "mb-6" : "mb-4"}
              >
                {text}
              </p>
            ))}
            <ul className="flex flex-wrap gap-3">
              {c.credentials.map((item) => (
                <li
                  key={item}
                  className="rounded-full border-2 border-sand bg-white px-[22px] py-2.5 font-bold"
                >
                  <span aria-hidden>✓ </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.collar.kennismaking}
      />
    </Pagina>
  );
}
