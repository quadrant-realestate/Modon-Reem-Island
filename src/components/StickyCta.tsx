"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { getContent, href, langOf } from "@/content";

/** Mobile bottom bar: always-reachable Register button, plus WhatsApp when a number is configured. */
export default function StickyCta() {
  const pathname = usePathname();
  const lang = langOf(pathname);
  const { t } = getContent(lang);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname === href(lang, "/register") || pathname === href(lang, "/thank-you")) return null;
  const wa = site.contact.whatsapp.replace(/\D/g, "");

  return (
    <div className={`sticky-cta ${show ? "sticky-cta--show" : ""}`} role="region" aria-label={t.nav.quickActions}>
      <Link href={href(lang, "/register")} className="btn btn--gold">{t.cta.register}</Link>
      {wa && (
        <a href={`https://wa.me/${wa}`} className="btn btn--wa" target="_blank" rel="noopener noreferrer" aria-label={t.nav.chatWhatsapp}>
          {t.nav.whatsapp}
        </a>
      )}
    </div>
  );
}
