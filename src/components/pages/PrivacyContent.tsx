"use client";

import { Pagina, Sectie } from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function PrivacyContent() {
  const { p } = useLocale();
  const c = p.privacy;

  return (
    <Pagina>
      <Sectie>
        {/* Kop, inleiding en tekst in één kolom in het midden, met dezelfde linkerrand */}
        <div className="mx-auto max-w-3xl">
          <header className="pb-14 pt-6 md:pb-16">
            <h1 className="kop kop-pagina my-6 text-dark">{c.title}</h1>
            <p className="text-[18px] sm:text-[19px]">{c.intro}</p>
          </header>
          <div className="space-y-4">
            {c.paragraphs.map((text) => (
              <p key={text.slice(0, 40)}>{text}</p>
            ))}
            <p>
              {c.questionsBefore}{" "}
              <a
                href={site.emailHref}
                className="font-bold text-green-deep underline underline-offset-4 hover:text-green"
              >
                {site.email}
              </a>
              {c.questionsAfter}
            </p>
          </div>
        </div>
      </Sectie>
    </Pagina>
  );
}
