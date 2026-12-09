"use client";

import { FormEvent, useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { site } from "@/lib/site";

export function ContactForm() {
  const { t } = useLocale();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const botcheck = String(data.get("botcheck") ?? "");

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    // Honeypot gevuld: waarschijnlijk een bot. Niets versturen, wel de succesmelding tonen.
    if (botcheck) {
      setStatus("success");
      form.reset();
      return;
    }

    try {
      // Web3Forms (gratis plan) accepteert alleen aanroepen vanuit de browser.
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: site.contact.web3formsKey,
          name,
          email,
          message,
          subject: "Nieuw bericht via thedailypack.nl",
          from_name: "The Daily Pack website",
          botcheck: "",
        }),
      });

      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (res.ok && json?.success === true) {
        setStatus("success");
        form.reset();
        return;
      }

      // Geen persoonsgegevens loggen, alleen de status.
      console.error("Contactformulier: versturen mislukt", {
        status: res.status,
        success: json?.success ?? null,
      });
      setStatus("error");
    } catch (error) {
      console.error(
        "Contactformulier: netwerkfout",
        error instanceof Error ? error.name : "onbekend",
      );
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-[640px] space-y-[18px] rounded-[40px] border-2 border-sand bg-white p-6 sm:rounded-[48px] sm:p-10">
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block font-bold"
        >
          {t.contact.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="h-[52px] w-full rounded-full border-2 border-sand bg-white px-5 text-[16px] outline-none transition-colors focus:border-green"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block font-bold"
        >
          {t.contact.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="h-[52px] w-full rounded-full border-2 border-sand bg-white px-5 text-[16px] outline-none transition-colors focus:border-green"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block font-bold"
        >
          {t.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="min-h-[140px] w-full resize-y rounded-[28px] border-2 border-sand bg-white px-5 py-3.5 text-[16px] outline-none transition-colors focus:border-green"
        />
      </div>

      {status === "success" ? (
        <p className="font-bold text-green-deep">{t.contact.success}</p>
      ) : null}
      {status === "error" ? (
        <p className="font-bold text-red-700">{t.contact.error}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-green px-8 py-3.5 font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2 disabled:opacity-50"
      >
        {status === "loading" ? t.contact.sending : t.contact.send}
      </button>
    </form>
  );
}
