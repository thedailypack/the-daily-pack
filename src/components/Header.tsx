"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UitklapMenu } from "./UitklapMenu";

export function Header() {
  const pathname = usePathname();
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);

  const services = {
    label: t.nav.services,
    links: [
      { href: "/diensten/pack-ronde", label: t.header.packRonde },
      { href: "/diensten/eigen-ronde", label: t.header.eigenRonde },
      { href: "/over-ons/loopband", label: t.nav.loopband },
    ],
  };
  const howItWorks = {
    label: t.nav.howItWorks,
    links: [
      { href: "/hoe-het-werkt/werkwijze", label: t.nav.werkwijze },
      { href: "/hoe-het-werkt/tijden-tarieven", label: t.header.tijdenTarieven },
      { href: "/hoe-het-werkt/pack-regels", label: t.nav.packRegels },
      { href: "/hoe-het-werkt/faq", label: t.nav.faq },
    ],
  };
  const links = [
    { href: "/over-ons", label: t.header.about },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Menu sluiten na een paginawissel (zonder effect, zoals React aanraadt).
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const cta = (
    <a
      href={site.collar.kennismaking}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full bg-green px-6 py-3 text-[16px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
    >
      {t.header.bookIntro}
    </a>
  );

  // Rustige knop naar het klantportaal, in hetzelfde tabblad.
  const login = (
    <a
      href={site.portal.login}
      className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border-2 border-sand bg-white px-5 py-2.5 text-[16px] font-semibold text-dark transition-colors hover:border-green hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
    >
      {t.header.login}
    </a>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 md:h-20">
        <Link
          href="/"
          className="kop relative z-50 flex min-h-11 items-center whitespace-nowrap text-[22px] text-green sm:text-[26px]"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-6 min-[1200px]:flex">
          <UitklapMenu label={services.label} links={services.links} pathname={pathname} />
          <UitklapMenu label={howItWorks.label} links={howItWorks.links} pathname={pathname} />
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="flex min-h-11 items-center whitespace-nowrap text-[16px] font-semibold text-dark transition-colors hover:text-green aria-[current=page]:text-green"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            {login}
            {cta}
          </div>
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-11 w-11 items-center justify-center text-dark min-[1200px]:hidden"
          aria-label={
            open
              ? locale === "en"
                ? "Close menu"
                : "Menu sluiten"
              : locale === "en"
                ? "Open menu"
                : "Menu openen"
          }
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex w-6 flex-col gap-1.5">
            <span
              className={`block h-0.5 w-full rounded bg-current transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-current transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-current transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <div className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-cream md:top-20 min-[1200px]:hidden">
          <nav className="flex flex-col px-5 py-6 sm:px-8">
            {[...services.links, ...howItWorks.links, ...links].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="kop flex min-h-14 items-center border-b border-sand text-2xl text-dark"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-8 flex items-center justify-between gap-4">
              <p className="text-[15px] font-semibold text-dark/70">
                {t.header.language}
              </p>
              <LanguageSwitcher />
            </div>

            <div className="mt-6 flex flex-col gap-3 [&>a]:w-full">
              {login}
              {cta}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
