"use client";

import {
  Afsluiter,
  Pagina,
  PaginaIntro,
  Sectie,
} from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";

export function FaqContent() {
  const { p } = useLocale();
  const c = p.faq;

  return (
    <Pagina>
      <PaginaIntro
        badge={c.badge}
        title={c.title}
        intro={c.intro}
        image="/images/home/bus.jpg"
      />

      <Sectie>
        {/* Elke vraag klapt open en dicht (native <details>, werkt ook met toetsenbord). */}
        <ul className="flex flex-col gap-3">
          {c.items.map((item) => (
            <li key={item.q}>
              <details className="group rounded-[32px] border-2 border-sand bg-white">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 font-bold sm:px-7 [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span
                    aria-hidden
                    className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-soft-green text-xl leading-none text-green-deep transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[860px] px-6 pb-6 sm:px-7">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </Sectie>

      <Afsluiter title={c.ctaTitle} button={c.ctaButton} href="/contact" />
    </Pagina>
  );
}
