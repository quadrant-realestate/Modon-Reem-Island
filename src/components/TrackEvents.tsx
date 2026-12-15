"use client";

import { useEffect } from "react";

type Gtag = (...a: unknown[]) => void;

/**
 * Sends small Google Analytics 4 events for the actions that show what works: waitlist button clicks (and where they were),
 * the first touch of the enquiry form (named enquiry_form_start, since GA already uses form_start itself), WhatsApp / phone / email taps, FAQ questions opened, language switches and
 * clicks to the two news and guide pages. One listener on the document; does nothing when Analytics is not loaded.
 */
export default function TrackEvents() {
  useEffect(() => {
    const send = (name: string, params: Record<string, string>) => {
      (window as Window & { gtag?: Gtag }).gtag?.("event", name, { page: location.pathname, ...params });
    };

    const place = (el: Element) =>
      el.closest("header") ? "header" : el.closest("footer") ? "footer" : el.closest(".sticky-cta") ? "sticky_bar" : el.closest(".cta") ? "page_band" : "page";

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const url = a.getAttribute("href") ?? "";
      const label = (a.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 60);
      if (a.classList.contains("langswitch")) return send("language_switch", { to: a.getAttribute("hreflang") ?? "" });
      if (/^(tel:|mailto:|https:\/\/wa\.me)/.test(url)) {
        return send("contact_click", { method: url.startsWith("tel:") ? "phone" : url.startsWith("mailto:") ? "email" : "whatsapp", location: place(a) });
      }
      if (/\/register\/?$/.test(url)) return send("waitlist_click", { location: place(a), label });
      if (/\/(next-launches|equinox-residences-sold-out)\/?$/.test(url)) return send("guide_click", { destination: url, location: place(a) });
    };

    let formStarted = false;
    const onFocus = (e: FocusEvent) => {
      if (formStarted || !(e.target as Element | null)?.closest?.("form.form")) return;
      formStarted = true;
      send("enquiry_form_start", { language: document.documentElement.lang });
    };

    // "toggle" does not bubble, so it is caught in the capture phase.
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d.tagName !== "DETAILS" || !d.open || !d.closest(".faq")) return;
      send("faq_open", { question: (d.querySelector("summary")?.textContent ?? "").trim().slice(0, 80) });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return null;
}
