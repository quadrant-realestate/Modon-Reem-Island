"use client";

import { useEffect, useState } from "react";

type Win = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
type Copy = { text: string; privacy: string; accept: string; decline: string; aria: string; settings: string };

const KEY = "cookie-consent";
const tracking = !!(process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID);

function store(value: "granted" | "denied") {
  try { localStorage.setItem(KEY, value); } catch { /* private mode: the choice just lasts this visit */ }
}

/** Analytics consent (Google Consent Mode): nothing is stored until the visitor accepts, and the choice can be changed from the footer. */
export default function CookieBanner({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!tracking) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch { /* ignore */ }
    if (!saved) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("cookie-settings", reopen);
    return () => window.removeEventListener("cookie-settings", reopen);
  }, []);

  if (!tracking || !open) return null;

  const choose = (granted: boolean) => {
    const w = window as Win;
    store(granted ? "granted" : "denied");
    w.gtag?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    w.fbq?.("consent", granted ? "grant" : "revoke");
    setOpen(false);
  };

  return (
    <div className="cookie" role="dialog" aria-label={copy.aria}>
      <p>{copy.text} <a href="#privacy">{copy.privacy}</a></p>
      <div className="cookie__actions">
        <button type="button" className="cookie__btn" onClick={() => choose(false)}>{copy.decline}</button>
        <button type="button" className="cookie__btn" onClick={() => choose(true)}>{copy.accept}</button>
      </div>
    </div>
  );
}

/** Footer link that reopens the banner so a visitor can change their mind. Hidden when no analytics is configured. */
export function CookieSettingsLink({ label }: { label: string }) {
  if (!tracking) return null;
  return <button type="button" className="footer__top" onClick={() => window.dispatchEvent(new Event("cookie-settings"))}>{label}</button>;
}
