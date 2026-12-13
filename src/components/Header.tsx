"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { UitklapMenu } from "./UitklapMenu";

export function Header() {
  const pathname = usePathname();
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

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
      {
        href: "/hoe-het-werkt/tijden-tarieven",
        label: t.header.tijdenTarieven,
      },
      { href: "/hoe-het-werkt/pack-regels", label: t.nav.packRegels },
      { href: "/hoe-het-werkt/faq", label: t.nav.faq },
    ],
  };
  const links = [
    { href: "/over-ons", label: t.header.about },
    { href: "/contact", label: t.nav.contact },
  ];

  // Zolang het menu open is: pagina eronder niet laten scrollen, en Escape sluit het menu.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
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
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Vervaging alleen op de balk, niet op <header>: backdrop-filter maakt van een element het
          kader voor vaste (fixed) kinderen, waardoor het uitklapmenu dan 0 px hoog werd. */}
      <div className="bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 md:h-20">
          {/* Logo met de naam ernaast, naar de homepage. De naam staat ook in de alt-tekst van het logo; de tekst is
              daarom voor schermlezers verborgen. Tussen 1200 en 1279 pixels (volledig menu, smalste breedte) staat
              alleen het logo, zodat het menu op één regel past. */}
          <Link
            href="/"
            className="kop relative z-50 flex min-h-11 items-center gap-2 whitespace-nowrap text-[22px] text-green sm:text-[26px]"
            onClick={() => setOpen(false)}
          >
            <Logo size={36} priority className="shrink-0" />
            <span aria-hidden="true" className="min-[1200px]:max-[1279px]:hidden">
              {site.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-6 min-[1200px]:flex">
            <UitklapMenu
              label={services.label}
              links={services.links}
              pathname={pathname}
            />
            <UitklapMenu
              label={howItWorks.label}
              links={howItWorks.links}
              pathname={pathname}
            />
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
            {/* 24 px extra ruimte tussen het menu en de taalkeuze, Inloggen en de knop */}
            <div className="ml-6 flex items-center gap-3">
              <LanguageSwitcher />
              {login}
              {cta}
            </div>
          </nav>

          <button
            ref={menuButton}
            type="button"
            aria-controls="mobiel-menu"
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
      </div>

      {open ? (
        <div
          id="mobiel-menu"
          className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain bg-cream md:top-20 min-[1200px]:hidden"
        >
          <nav className="flex flex-col px-5 pb-10 pt-4 sm:px-8">
            {[services, howItWorks].map((group) => (
              <div key={group.label} className="mb-4">
                <p className="pb-1 pt-3 text-[13px] font-bold uppercase tracking-[0.12em] text-dark/60">
                  {group.label}
                </p>
                {group.links.map((link) => (
                  <MobielLink
                    key={link.href}
                    href={link.href}
                    active={pathname === link.href}
                    onPick={() => setOpen(false)}
                  >
                    {link.label}
                  </MobielLink>
                ))}
              </div>
            ))}
            {links.map((link) => (
              <MobielLink
                key={link.href}
                href={link.href}
                active={pathname === link.href}
                onPick={() => setOpen(false)}
              >
                {link.label}
              </MobielLink>
            ))}

            <div className="mt-6 [&>a]:w-full">{login}</div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <LanguageSwitcher />
            </div>

            <div className="mt-6 [&>a]:w-full">{cta}</div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function MobielLink({
  href,
  active,
  onPick,
  children,
}: {
  href: string;
  active: boolean;
  onPick: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onPick}
      className="kop flex min-h-12 items-center border-b border-sand text-xl text-dark aria-[current=page]:text-green"
    >
      {children}
    </Link>
  );
}
