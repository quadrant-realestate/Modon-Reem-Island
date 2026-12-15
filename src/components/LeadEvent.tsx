"use client";

import { useEffect } from "react";

type Win = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };

/** Fires a single lead conversion event on the thank-you page (ad platforms count this URL as a lead). */
export default function LeadEvent() {
  useEffect(() => {
    const w = window as Win;
    w.gtag?.("event", "generate_lead", { language: document.documentElement.lang });
    w.fbq?.("track", "Lead");
  }, []);
  return null;
}
