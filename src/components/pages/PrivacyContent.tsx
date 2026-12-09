"use client";

import { Pagina, PaginaIntro, Sectie } from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function PrivacyContent() {
  const { p } = useLocale();
  const c = p.privacy;

  return (
    <Pagina>
      <PaginaIntro title={c.title} intro={c.intro} />
      <Sectie>
        <div className="max-w-3xl space-y-4">
          {c.paragraphs.map((text) => (
            <p key={text.slice(0, 40)}>{text}</p>
          ))}
          <p>
            {c.questionsBefore}{" "}
            <a href={site.emailHref} className="font-bold text-green-deep underline underline-offset-4 hover:text-green">
              {site.email}
            </a>
            {c.questionsAfter}
          </p>
        </div>
      </Sectie>
    </Pagina>
  );
}
