"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

type Props = {
  slides: Slide[];
  /** Woord voor de bolletjes, bijv. "Foto" → "Foto 1" */
  label: string;
  floatGroups: string[];
  floatGps: string[];
};

const INTERVAL_MS = 5000;

export function HeroSlider({ slides, label, floatGroups, floatGps }: Props) {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(true);

  // Niet automatisch wisselen als iemand "reduce motion" aan heeft staan.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Na elke wissel (ook na een klik) start de 5 seconden opnieuw.
  useEffect(() => {
    if (reduceMotion || slides.length < 2) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, reduceMotion, slides.length]);

  return (
    <div className="relative h-[440px] min-w-0 flex-[1_1_440px] sm:h-[540px]">
      {/* Boogvormige foto */}
      <div className="absolute left-[12%] top-0 h-[390px] w-[76%] overflow-hidden rounded-[240px_240px_32px_32px] bg-sand sm:h-[480px]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="(max-width: 1024px) 76vw, 460px"
            className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i === active ? undefined : true}
          />
        ))}
      </div>

      <div className="absolute left-0 top-[240px] box-border flex h-[130px] w-[130px] items-center justify-center rounded-full bg-clay p-3 text-center text-[12px] font-bold leading-snug text-clay-ink sm:top-[300px] sm:h-[170px] sm:w-[170px] sm:p-4 sm:text-[13px]">
        <span>
          {floatGroups.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      </div>

      <div className="absolute right-0 top-[310px] box-border flex h-[100px] w-[100px] items-center justify-center rounded-[30px] bg-green p-3 text-center text-[12px] font-bold leading-snug text-white sm:top-[380px] sm:h-[120px] sm:w-[120px] sm:rounded-[36px] sm:text-[13px]">
        <span>
          {floatGps.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      </div>

      {/* Bolletjes: zichtbaar klein, maar het tikdoel is 44 × 44 px */}
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${label} ${i + 1}`}
            aria-current={i === active ? "true" : undefined}
            className="group flex h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
          >
            <span
              className={`block h-[10px] rounded-full transition-all duration-300 motion-reduce:transition-none ${
                i === active
                  ? "w-7 bg-green"
                  : "w-[10px] bg-sand-dot group-hover:bg-green/60"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
