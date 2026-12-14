/**
 * Bouwstenen voor de pagina's in het nieuwe ontwerp, in dezelfde stijl als
 * de homepage (klei, zand, crème, zacht groen, Fraunces-koppen, afgeronde vormen).
 */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const container = "mx-auto max-w-[1240px] px-5 sm:px-8";

/** Pagina-omhulsel: crème achtergrond en ruimte voor de vaste header. */
export function Pagina({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden bg-cream pt-[88px] text-[17px] leading-[1.6] text-dark md:pt-24">
      {children}
    </div>
  );
}

/** Afgeronde knop; externe links (zoals het portaal) openen in een nieuw tabblad. */
export function Pill({
  href,
  className = "bg-green px-7 py-3.5 text-white",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-full text-center font-bold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

/** Bovenste deel van een pagina: label, kop, introtekst en een boogvormige foto. Label en foto zijn optioneel
 *  (zonder: alleen kop en intro, zoals bij de voorwaarden en privacy). */
export function PaginaIntro({
  badge,
  title,
  intro,
  image,
}: {
  badge?: string;
  title: ReactNode;
  intro: ReactNode;
  image?: string;
}) {
  return (
    <section
      className={`${container} flex flex-wrap items-center gap-12 pb-14 pt-6 md:pb-16`}
    >
      <div className="min-w-0 flex-[1_1_440px]">
        {badge && (
          <p className="inline-block rounded-full bg-soft-green px-[18px] py-2 text-[15px] font-bold text-green-deep">
            {badge}
          </p>
        )}
        <h1 className="kop kop-pagina my-6 text-dark">{title}</h1>
        <p className="max-w-[540px] text-[18px] sm:text-[19px]">{intro}</p>
      </div>
      {image && <Boogfoto src={image} />}
    </section>
  );
}

/** Boogvormige foto (zoals in de hero). Lege alt: de foto is sfeer, geen inhoud. */
export function Boogfoto({
  src,
  className = "h-[320px] flex-[1_1_380px] rounded-[160px_160px_32px_32px] sm:h-[380px] sm:rounded-[190px_190px_32px_32px]",
  priority = true,
}: {
  src: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative min-w-0 overflow-hidden bg-sand ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 560px"
        className="object-cover"
      />
    </div>
  );
}

export function Kop2({ children, className = "mb-5" }: { children: ReactNode; className?: string }) {
  return <h2 className={`kop kop-sectie ${className}`}>{children}</h2>;
}

/** Witte afgeronde labels, zoals de kernpunten op de homepage. */
export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border-2 border-sand bg-white px-5 py-2.5 font-bold"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

const blokStijlen = [
  "bg-green text-white rounded-[48px_48px_120px_48px]",
  "bg-sand text-dark rounded-[120px_48px_48px_48px]",
  "bg-soft-green text-dark rounded-[48px_120px_48px_48px]",
  "bg-clay text-clay-ink rounded-[48px_48px_48px_120px]",
];

/** Gekleurde blokken met verschillende hoeken (groen, zand, zacht groen, klei). */
export function Blokken({
  items,
  basis = "flex-[1_1_400px]",
}: {
  items: { title: string; text: ReactNode }[];
  basis?: string;
}) {
  return (
    <div className="flex flex-wrap gap-5">
      {items.map((item, i) => (
        <div
          key={item.title}
          className={`min-w-0 p-8 sm:p-10 ${basis} ${blokStijlen[i % blokStijlen.length]}`}
        >
          <h3 className="kop kop-3 mb-2.5">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

/** Witte rijen met links een vetgedrukt label (met eventueel een kleine toevoeging eronder, in normaal gewicht) en
 *  rechts de waarde; een waarde met meerdere regels (bijvoorbeeld per regio) staat onder elkaar. */
export function Rijen({
  rows,
}: {
  rows: { label: string; note?: string; value: string | string[] }[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {rows.map((row) => (
        <li
          key={row.label}
          className="flex flex-wrap justify-between gap-x-6 gap-y-2 rounded-[32px] border-2 border-sand bg-white px-6 py-5 sm:px-7"
        >
          <span className="min-w-0 flex-[2_1_300px]">
            <span className="font-bold">{row.label}</span>
            {row.note ? <span className="block">{row.note}</span> : null}
          </span>
          <span className="min-w-0 flex-[3_1_300px]">
            {Array.isArray(row.value)
              ? row.value.map((regel) => (
                  <span key={regel} className="block">
                    {regel}
                  </span>
                ))
              : row.value}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Afgerond vlak in zacht groen of zand. */
export function Paneel({
  tone = "soft",
  children,
}: {
  tone?: "soft" | "sand";
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-[40px] px-6 py-10 sm:px-[52px] sm:py-12 md:rounded-[64px] ${
        tone === "soft" ? "bg-soft-green" : "bg-sand"
      }`}
    >
      {children}
    </div>
  );
}

/** Een sectie met de standaard breedte en ruimte eronder. */
export function Sectie({ children }: { children: ReactNode }) {
  return <section className={`${container} mb-14`}>{children}</section>;
}

/** Afsluitend blok in klei, met kop, optionele tekst en een knop. */
export function Afsluiter({
  title,
  text,
  button,
  href,
}: {
  title: string;
  text?: string;
  button: string;
  href: string;
}) {
  return (
    <section className={`${container} mb-[72px] mt-4`}>
      <div className="rounded-[64px_32px_64px_32px] bg-clay px-6 py-14 text-center text-clay-ink sm:px-12 md:rounded-[120px_56px_120px_56px] md:py-[72px]">
        <h2 className="kop kop-2 mb-3">{title}</h2>
        {text ? (
          <p className="mb-7 text-[18px] sm:text-[19px]">{text}</p>
        ) : (
          <div className="h-4" />
        )}
        <Pill href={href} className="bg-dark px-9 py-4 text-white">
          {button}
        </Pill>
      </div>
    </section>
  );
}

/** Genummerde stappen met ronde cijfers. */
export function Stappen({
  steps,
}: {
  // afterText: optioneel iets (zoals een knop) direct achter de tekst van een stap
  steps: { title: string; text: string; afterText?: ReactNode }[];
}) {
  return (
    <ol className="flex flex-wrap gap-7">
      {steps.map((step, i) => (
        <li key={step.title} className="flex min-w-0 flex-[1_1_max(320px,40%)] gap-[18px]">
          <span
            aria-hidden
            className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full bg-green font-bold text-white"
          >
            {i + 1}
          </span>
          <p>
            <span className="sr-only">{i + 1}. </span>
            <b>{step.title}.</b> {step.text}
            {step.afterText && <> {step.afterText}</>}
          </p>
        </li>
      ))}
    </ol>
  );
}
