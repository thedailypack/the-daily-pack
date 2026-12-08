"use client";

import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Pagina, PaginaIntro, Sectie } from "@/components/ontwerp/Ontwerp";
import { useLocale } from "@/lib/i18n/locale-context";

export function ContactPageContent() {
  const { t } = useLocale();

  return (
    <Pagina>
      <PaginaIntro
        badge={t.contact.title}
        title={`${t.contact.title}.`}
        intro={
          <>
            {t.contact.intro}{" "}
            <Link
              href="/hoe-het-werkt/faq"
              className="font-bold text-green-deep underline underline-offset-4 hover:text-green"
            >
              {t.contact.faqLink}
            </Link>
          </>
        }
        image="/images/home/bus.jpg"
      />

      <Sectie>
        <ContactForm />
      </Sectie>
    </Pagina>
  );
}
