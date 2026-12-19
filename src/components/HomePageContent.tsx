"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HeroSlider } from "@/components/HeroSlider";
import { useLocale } from "@/lib/i18n/locale-context";
import type { InstagramPost } from "@/lib/instagram";
import { site } from "@/lib/site";

const slideImages = [
  "/images/home/hond.jpg",
  "/images/home/bus.jpg",
  "/images/home/loopband.jpg",
  "/images/home/laadruimte.jpg",
];

/** Afgeronde knop; externe links (zoals het portaal) openen in een nieuw tabblad, zoals voorheen. */
function Pill({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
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

/** Kleur, hoeken en breedte per "Waarom"-blok, zoals in het ontwerp. */
const whyBlocks = [
  {
    box: "bg-green text-white rounded-[48px_48px_120px_48px] flex-[2_1_520px]",
    kop: "kop-3-groot",
  },
  {
    box: "bg-sand text-dark rounded-[120px_48px_48px_48px] flex-[1_1_300px]",
    kop: "kop-3",
  },
  {
    box: "bg-soft-green text-dark rounded-[48px_120px_48px_48px] flex-[1_1_300px]",
    kop: "kop-3",
  },
  {
    box: "bg-clay text-clay-ink rounded-[48px_48px_48px_120px] flex-[2_1_520px]",
    kop: "kop-3-groot",
  },
];

export function HomePageContent({
  instagramPosts,
}: {
  instagramPosts: InstagramPost[];
}) {
  const { t } = useLocale();
  const { home } = t;

  const slides = slideImages.map((src, i) => ({
    src,
    alt: home.slides[i]?.alt ?? "",
  }));

  // Elke kaart gaat naar de eigen pagina van de dienst
  const offerStyles = [
    {
      href: "/diensten/pack-ronde",
      box: "bg-green text-white",
      label: "text-soft-green",
      button: "bg-white text-green-deep",
    },
    {
      href: "/diensten/eigen-ronde",
      box: "bg-sand text-dark",
      label: "text-sand-ink",
      button: "bg-dark text-white",
    },
    {
      href: "/diensten/overnachting",
      box: "bg-soft-green text-dark",
      label: "text-green-deep",
      button: "bg-dark text-white",
    },
  ];

  return (
    <div className="overflow-hidden bg-cream pt-[88px] text-[17px] leading-[1.6] text-dark md:pt-24">
      {/* HERO: 16 px minder ruimte boven dan voorheen, omdat de kop met het logo 16 px hoger is; zo staat de titel op
          dezelfde plek als eerst */}
      <section className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-12 px-5 pb-16 pt-4 sm:px-8 md:pb-[72px]">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="inline-block rounded-full bg-soft-green px-[18px] py-2 text-[15px] font-bold text-green-deep">
            {home.badge}
          </p>
          <h1 className="kop kop-1 my-6 text-dark">
            {home.heroTitleBefore} <em>{home.heroTitleEm}</em>
          </h1>
          <p className="mb-8 max-w-[520px] text-[18px] sm:text-[19px]">
            {home.heroText}
          </p>
          <div className="flex flex-wrap gap-4">
            <Pill
              href={site.portal.aanmelden}
              className="bg-green px-8 py-4 text-white"
            >
              {home.bookIntro}
            </Pill>
            <Pill
              href="/hoe-het-werkt/werkwijze"
              className="bg-sand px-8 py-4 text-dark"
            >
              {home.howItWorks}
            </Pill>
          </div>
        </div>

        <HeroSlider
          slides={slides}
          label={home.slideLabel}
          floatGroups={home.floatGroups}
          floatGps={home.floatGps}
        />
      </section>

      {/* DIENSTEN: klikbare labels naar de dienstpagina's */}
      <ul className="mx-auto flex max-w-[1240px] flex-wrap justify-center gap-3 px-5 pb-16 sm:px-8 md:pb-[72px]">
        {home.highlights.map((item) => (
          <li key={item.href}>
            <Pill
              href={item.href}
              className="border-2 border-sand bg-white px-[22px] py-2.5 transition-colors hover:border-green hover:bg-soft-green hover:text-green-deep"
            >
              {item.label}
            </Pill>
          </li>
        ))}
      </ul>

      {/* WAAROM */}
      <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 md:pb-[88px]">
        <h2 className="kop kop-2 mb-8">{home.whyTitle}</h2>
        <div className="flex flex-wrap items-stretch gap-5">
          {home.reasons.map((reason, i) => {
            const style = whyBlocks[i % whyBlocks.length];
            return (
              <div
                key={reason.title}
                className={`min-w-0 p-8 sm:p-11 ${style.box}`}
              >
                <h3 className={`kop mb-3 ${style.kop}`}>{reason.title}</h3>
                <p className="max-w-[520px]">{reason.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOE HET WERKT */}
      <div className="px-5 sm:px-8 xl:px-0">
        <section className="mx-auto box-border max-w-[1240px] rounded-[48px] bg-soft-green px-6 py-14 sm:px-10 md:rounded-[80px] md:px-14 md:py-[72px]">
          <h2 className="kop kop-2 mb-10">{home.stepsTitle}</h2>
          <ol className="flex flex-wrap gap-7">
            {home.steps.map((step, i) => (
              <li
                key={step.title}
                className="flex min-w-0 flex-[1_1_max(320px,40%)] gap-[18px]"
              >
                <span
                  aria-hidden
                  className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full bg-green font-bold text-white"
                >
                  {i + 1}
                </span>
                <p>
                  <span className="sr-only">{i + 1}. </span>
                  <b>{step.title}.</b> {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* AANBOD */}
      <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-[88px]">
        <h2 className="kop kop-2 mb-8">{home.offersTitle}</h2>
        <div className="flex flex-wrap gap-6">
          {home.offers.map((offer, i) => {
            const style = offerStyles[i % offerStyles.length];
            return (
              <div
                key={offer.title}
                className={`box-border min-w-0 flex-[1_1_460px] rounded-[40px] p-8 sm:rounded-[56px] sm:p-12 ${style.box}`}
              >
                <p className={`text-[15px] font-bold ${style.label}`}>
                  {offer.label}
                </p>
                <h3 className="kop kop-aanbod mb-4 mt-2">{offer.title}</h3>
                <p className="mb-7">{offer.text}</p>
                <p className="kop mb-7 text-[34px]">
                  {offer.price}{" "}
                  <span className="font-sans text-[16px] font-normal">
                    {offer.priceUnit}
                  </span>
                </p>
                {/* Inbegrepen: kopje en vinkjeslijst (het vinkje zoals op Over ons) */}
                <p className={`mb-2 text-[15px] font-bold ${style.label}`}>
                  {offer.includedLabel}
                </p>
                <ul className="mb-7 flex flex-col gap-1.5">
                  {offer.includedList.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className={`font-bold ${style.label}`}>
                        ✓
                      </span>
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
                <Pill
                  href={style.href}
                  className={`px-7 py-3.5 ${style.button}`}
                >
                  {offer.button}
                </Pill>
              </div>
            );
          })}
        </div>
      </section>

      {/* REVIEWS: altijd de Nederlandse originele tekst; in het Engels met de vertaling eronder */}
      <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 md:pb-[88px]">
        <h2 className="kop kop-2 mb-8">{home.reviewsTitle}</h2>
        <ul className="mb-8 grid gap-6 lg:grid-cols-3">
          {home.reviews.map((review) => (
            <li
              key={review.name}
              className="flex min-w-0 flex-col rounded-[40px] border-2 border-sand bg-white p-8"
            >
              <p
                role="img"
                aria-label={home.reviewsStars}
                className="mb-4 text-[22px] leading-none tracking-[2px] text-green"
              >
                ★★★★★
              </p>
              <p lang="nl">{review.text}</p>
              {review.translation && (
                <p className="mt-4 text-[15px] text-dark/70">
                  {review.translation}
                </p>
              )}
              <p className="mt-auto pt-6 font-bold">{review.name}</p>
            </li>
          ))}
        </ul>
        <Pill
          href={site.googleReviewsUrl}
          className="bg-green px-7 py-3.5 text-white"
        >
          {home.reviewsLink}
        </Pill>
      </section>

      {/* INSTAGRAM */}
      <section className="mx-auto max-w-[1240px] px-5 pb-20 sm:px-8 md:pb-[88px]">
        <h2 className="kop kop-sectie mb-8">{home.instagramTitle}</h2>
        {instagramPosts.length > 0 && (
          <ul className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {instagramPosts.map((post, i) => (
              <li key={post.id} className={i === 4 ? "hidden md:block" : undefined}>
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-[24px] bg-sand transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
                >
                  <Image
                    src={post.imageUrl}
                    alt={post.alt}
                    width={394}
                    height={394}
                    sizes="(min-width: 768px) 20vw, 50vw"
                    loading="lazy"
                    className="aspect-square h-auto w-full object-cover"
                  />
                </a>
              </li>
            ))}
          </ul>
        )}
        <Pill
          href={site.instagram.profileUrl}
          className="bg-green px-7 py-3.5 text-white"
        >
          {home.instagramFollow}
        </Pill>
      </section>

      {/* AFSLUITER */}
      <section className="mx-auto mb-[72px] max-w-[1240px] px-5 sm:px-8">
        <div className="rounded-[64px_32px_64px_32px] bg-clay px-6 py-14 text-center text-clay-ink sm:px-12 md:rounded-[120px_56px_120px_56px] md:py-[72px]">
          <h2 className="kop kop-2 mb-3">{home.ctaTitle}</h2>
          <p className="mb-7 text-[18px] sm:text-[19px]">{home.ctaText}</p>
          <Pill
            href={site.portal.aanmelden}
            className="bg-dark px-9 py-4 text-white"
          >
            {home.bookIntro}
          </Pill>
        </div>
      </section>
    </div>
  );
}
