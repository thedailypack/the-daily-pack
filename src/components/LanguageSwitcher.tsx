"use client";

import { useLocale } from "@/lib/i18n/locale-context";
import type { Locale } from "@/lib/i18n/dictionaries";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  function toggle(next: Locale) {
    if (next === locale) return;
    setLocale(next);
  }

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-full border border-dark/15 p-0.5 text-[13px] font-semibold tracking-wide text-dark/70"
      role="group"
      aria-label="Language"
    >
      {(["nl", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => toggle(code)}
          className={`flex h-11 min-w-11 items-center justify-center rounded-full px-2 uppercase transition-colors ${
            locale === code ? "bg-green text-white" : "hover:text-green"
          }`}
          aria-pressed={locale === code}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
