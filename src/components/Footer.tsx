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
  // vanuit de voettekst bereikbaar is. In groepen met een kopje.
  const groups = [
    {
      title: t.nav.services,
      links: [
        { href: "/diensten/pack-ronde", label: t.nav.packRonde },
        { href: "/diensten/eigen-ronde", label: t.nav.eigenRonde },
        { href: "/diensten/overnachting", label: t.nav.overnachting },
        { href: "/over-ons/loopband", label: t.nav.loopband },
      ],
    },
    {
      title: t.nav.howItWorks,
      links: [
        { href: "/hoe-het-werkt/tijden-tarieven", label: t.nav.tijdenTarieven },
        { href: "/hoe-het-werkt/werkwijze", label: t.nav.werkwijze },
        { href: "/hoe-het-werkt/pack-regels", label: t.nav.packRegels },
        { href: "/hoe-het-werkt/faq", label: t.nav.faq },
      ],
    },
    {
      title: t.footer.more,
      links: [
        { href: "/blog", label: t.nav.blog },
        { href: "/contact", label: t.nav.contact },
      ],
    },
    {
      title: t.footer.legal,
      links: footerLegal.map((item) => ({
        href: item.href,
        label: legalLabelsByHref[item.href] ?? item.label,
      })),
    },
  ];

  const linkClass =
    "inline-flex min-h-11 items-center transition-colors hover:text-white";

  return (
    <footer className="bg-dark px-5 py-10 text-[15px] text-sand sm:px-8">
      <div className="mx-auto max-w-[1240px]">
        <Link href="/" className="kop flex min-h-11 items-center text-[22px] text-white">
          {site.name}
        </Link>
        {/* Contact: elk onderdeel op een eigen regel, zonder losse puntjes. KvK en btw-id samen; is de regel te
            smal, dan komt het btw-id eronder */}
        <div className="mt-2 flex flex-col items-start">
          <a href={site.emailHref} className={linkClass}>
            {site.email}
          </a>
          <a href={site.phoneHref} className={linkClass}>
            {site.phone}
          </a>
          <a
            href={site.instagram.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {site.instagramHandle}
          </a>
          <p className="flex min-h-11 flex-wrap items-center gap-x-4">
            <span>
              {t.footer.kvk} {site.kvk}
            </span>
            <span>
              {t.footer.vat} {site.vatId}
            </span>
          </p>
        </div>
      </div>

      {/* De links in groepen: op een telefoon onder elkaar, op een breder scherm naast elkaar */}
      <div className="mx-auto mt-6 grid max-w-[1240px] grid-cols-1 gap-x-6 gap-y-6 border-t border-sand/15 pt-6 text-[14px] text-sand/75 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="font-bold text-white">{group.title}</p>
            <ul>
              {group.links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-6 max-w-[1240px] border-t border-sand/15 pt-4 text-[14px] text-sand/75">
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
