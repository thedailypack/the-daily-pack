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

    if (!name || !email || !message) {
      setStatus("error");
      return;
    }

    try {
      // Prefer our API (server-side FormSubmit), fall back to direct FormSubmit ajax
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        const json = (await res.json().catch(() => null)) as {
          ok?: boolean;
        } | null;
        if (json?.ok) {
          setStatus("success");
          form.reset();
          return;
        }
      }

      // Fallback: FormSubmit ajax from the browser
      const direct = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `The Daily Pack — bericht van ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!direct.ok) throw new Error("Failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-[640px] space-y-[18px] rounded-[40px] border-2 border-sand bg-white p-6 sm:rounded-[48px] sm:p-10">
      <input
        type="text"
        name="_honey"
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
