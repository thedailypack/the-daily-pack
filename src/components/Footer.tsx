"use client";

import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { footerLegal, site } from "@/lib/site";

export function Footer() {
  const { t, p } = useLocale();

  const legalLabelsByHref: Record<string, string> = {
    "/algemene-voorwaarden": p.legalLabels.terms,
    "/privacy": p.legalLabels.privacy,
    "/bedrijfsinformatie": p.legalLabels.company,
  };

  // De belangrijkste pagina's (diensten, tarieven, uitleg en contact) en de juridische pagina's, zodat alles ook
  // vanuit de voettekst bereikbaar is.
  const pageLinks = [
    { href: "/diensten/pack-ronde", label: t.nav.packRonde },
    { href: "/diensten/eigen-ronde", label: t.nav.eigenRonde },
    { href: "/hoe-het-werkt/tijden-tarieven", label: t.nav.tijdenTarieven },
    { href: "/hoe-het-werkt/werkwijze", label: t.nav.werkwijze },
    { href: "/hoe-het-werkt/pack-regels", label: t.nav.packRegels },
    { href: "/hoe-het-werkt/faq", label: t.nav.faq },
    { href: "/over-ons/loopband", label: t.nav.loopband },
    { href: "/blog", label: t.nav.blog },
    { href: "/contact", label: t.nav.contact },
    ...footerLegal.map((item) => ({
      href: item.href,
      label: legalLabelsByHref[item.href] ?? item.label,
    })),
  ];

  const linkClass =
    "inline-flex min-h-11 items-center transition-colors hover:text-white";

  return (
    <footer className="bg-dark px-5 py-10 text-[15px] text-sand sm:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4">
        <Link href="/" className="kop flex min-h-11 items-center text-[22px] text-white">
          {site.name}
        </Link>
        {/* Twee regels: eerst e-mail, telefoon en Instagram, daaronder KvK en btw-id */}
        <div className="flex flex-col">
          <p className="flex flex-wrap items-center gap-x-2">
            <a href={site.emailHref} className={linkClass}>
              {site.email}
            </a>
            <span aria-hidden>·</span>
            <a href={site.phoneHref} className={linkClass}>
              {site.phone}
            </a>
            <span aria-hidden>·</span>
            <a
              href={site.instagram.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {site.instagramHandle}
            </a>
          </p>
          <p className="flex flex-wrap items-center gap-x-2">
            <span>
              {t.footer.kvk} {site.kvk}
            </span>
            <span aria-hidden>·</span>
            <span>
              {t.footer.vat} {site.vatId}
            </span>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-sand/15 pt-4 text-[14px] text-sand/75">
        <ul className="flex flex-wrap gap-x-5">
          {pageLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>
          {t.common.developedBy}{" "}
          <a
            href="https://www.blablabuild.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} underline-offset-4 hover:underline`}
          >
            blablabuild
          </a>
        </p>
      </div>
    </footer>
  );
}
