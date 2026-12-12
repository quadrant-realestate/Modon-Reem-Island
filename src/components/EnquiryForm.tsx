"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { usePathname, useRouter } from "next/navigation";
import { getContent, href, langOf } from "@/content";
import { BUDGETS, COUNTRIES, PROFILES, UNITS, validate, type EnquiryInput, type FieldErrors } from "@/lib/enquiry";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const empty: EnquiryInput = { name: "", email: "", phone: "", country: "", profile: "", unit: "", budget: "", message: "", consent: false };

type Status = "idle" | "loading" | "success" | "error";

export default function EnquiryForm() {
  const router = useRouter();
  const lang = langOf(usePathname());
  const { t } = getContent(lang);
  const f = t.form;
  const [values, setValues] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = <K extends keyof EnquiryInput>(k: K, v: EnquiryInput[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (status === "loading") return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          website: honeypot.current?.value ?? "",
          startedAt: startedAt.current,
          turnstileToken: document.querySelector<HTMLInputElement>(".cf-turnstile input")?.value,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(empty);
        router.push(href(lang, "/thank-you"));
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(lang === "ar" ? f.serverError : data.error || f.serverError);
      setStatus("error");
    } catch {
      setServerError(f.networkError);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <div className="form-success__mark" aria-hidden="true">✓</div>
        <h3>{f.successTitle}</h3>
        <p>{f.successText}</p>
        <button suppressHydrationWarning className="btn btn--ghost" onClick={() => setStatus("idle")}>{f.again}</button>
      </div>
    );
  }

  const field = (id: keyof EnquiryInput) => ({
    id: `f-${id}`,
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `e-${id}` : undefined,
  });
  // Arabic field messages (the shared validator returns English).
  const localError = (id: keyof EnquiryInput) => (f.errors as Record<string, string>)[id === "unit" || id === "budget" ? "option" : id] ?? "";
  const err = (id: keyof EnquiryInput) =>
    errors[id] ? <p className="field__error" id={`e-${id}`} role="alert">{lang === "ar" ? localError(id) : errors[id]}</p> : null;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-name">{f.name}</label>
        <input suppressHydrationWarning {...field("name")} type="text" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} />
        {err("name")}
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-email">{f.email}</label>
          <input suppressHydrationWarning {...field("email")} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="f-phone">{f.phone}</label>
          <input suppressHydrationWarning {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder={f.phonePh} dir="ltr" value={values.phone} onChange={(e) => set("phone", e.target.value)} />
          {err("phone")}
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-country">{f.country}</label>
          <select suppressHydrationWarning {...field("country")} autoComplete="country-name" value={values.country} onChange={(e) => set("country", e.target.value)}>
            <option value="">{f.selectCountry}</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{f.countries[c] ?? c}</option>)}
          </select>
          {err("country")}
        </div>
        <div className="field">
          <label htmlFor="f-profile">{f.profile}</label>
          <select suppressHydrationWarning {...field("profile")} value={values.profile} onChange={(e) => set("profile", e.target.value)}>
            <option value="">{f.select}</option>
            {PROFILES.map((p) => <option key={p} value={p}>{f.profiles[p] ?? p}</option>)}
          </select>
          {err("profile")}
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="f-unit">{f.unit} <span className="muted">{f.optional}</span></label>
          <select suppressHydrationWarning {...field("unit")} value={values.unit} onChange={(e) => set("unit", e.target.value)}>
            <option value="">{f.select}</option>
            {UNITS.map((u) => <option key={u} value={u}>{f.units[u] ?? u}</option>)}
          </select>
          {err("unit")}
        </div>
        <div className="field">
          <label htmlFor="f-budget">{f.budget} <span className="muted">{f.optional}</span></label>
          <select suppressHydrationWarning {...field("budget")} value={values.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">{f.select}</option>
            {BUDGETS.map((b) => <option key={b} value={b}>{f.budgets[b] ?? b}</option>)}
          </select>
          {err("budget")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="f-message">{f.message} <span className="muted">{f.optional}</span></label>
        <textarea suppressHydrationWarning {...field("message")} rows={4} maxLength={2000} value={values.message} onChange={(e) => set("message", e.target.value)} />
        {err("message")}
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="hp" aria-hidden="true">
        <label>Website<input suppressHydrationWarning ref={honeypot} type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {SITE_KEY && (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="dark" />
        </>
      )}

      <div className="field field--check">
        <input suppressHydrationWarning {...field("consent")} type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} />
        <label htmlFor="f-consent">
          {f.consentPre}{" "}
          <a href="#privacy">{f.consentLink}</a>.
        </label>
      </div>
      {err("consent")}

      {status === "error" && <p className="form__error" role="alert">{serverError}</p>}

      <button suppressHydrationWarning type="submit" className="btn btn--gold btn--block" disabled={status === "loading"}>
        {status === "loading" ? f.sending : f.submit}
      </button>
    </form>
  );
}
