"use client";

import Link from "next/link";
import {
  Afsluiter,
  Blokken,
  Pagina,
  PaginaIntro,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function PackRegelsContent() {
  const { p, t } = useLocale();
  const c = p.packRegels;
  const cta = p.ctaDefaults.readyStart;

  const items = [
    ...c.blocks,
    {
      title: c.fullTerms.title,
      text: (
        <>
          {c.fullTerms.textBefore}
          <Link
            href="/algemene-voorwaarden"
            className="font-bold underline underline-offset-4 hover:text-green"
          >
            {c.fullTerms.linkLabel}
          </Link>
          {c.fullTerms.textAfter}
        </>
      ),
    },
  ];

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/hond.jpg"
      />

      <Sectie>
        <Blokken items={items} />
      </Sectie>

      <Afsluiter
        title={`${cta.titleBefore}${cta.titleEm}`}
        button={t.header.bookIntro}
        href={site.collar.kennismaking}
      />
    </Pagina>
  );
}
