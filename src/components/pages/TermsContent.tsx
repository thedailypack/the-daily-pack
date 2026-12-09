"use client";

import Link from "next/link";
import { Kop2, Pagina, PaginaIntro, Sectie } from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function TermsContent() {
  const { p } = useLocale();
  const c = p.terms;

  return (
    <Pagina>
      <PaginaIntro title={c.title} intro={c.intro} />

      <Sectie>
        <div className="max-w-3xl space-y-12">
          {c.articles.map((article) => (
            <section key={article.title}>
              <Kop2>{article.title}</Kop2>
              <ul className="space-y-4">
                {article.clauses.map((clause) => (
                  <li key={clause.n} className="grid grid-cols-1 gap-2 sm:grid-cols-[3.5rem_minmax(0,1fr)]">
                    <span className="font-bold">{clause.n}</span>
                    {/* Lange woorden mogen afbreken, zodat de tekst nooit uit beeld loopt */}
                    <span className="min-w-0 hyphens-auto [overflow-wrap:anywhere]">{clause.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <p className="border-t-2 border-sand pt-8">
            {c.seeAlsoBefore}{" "}
            <Link href="/hoe-het-werkt/pack-regels" className="font-bold text-green-deep underline underline-offset-4 hover:text-green">
              {c.packRulesLabel}
            </Link>{" "}
            · {c.questionsLabel}{" "}
            <a href={site.emailHref} className="font-bold text-green-deep underline underline-offset-4 hover:text-green">
              {site.email}
            </a>
          </p>
        </div>
      </Sectie>
    </Pagina>
  );
}
