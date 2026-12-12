"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContent, href, langOf, switchPath } from "@/content";

const NAV = [
  { href: "/", key: "home" },
  { href: "/residences", key: "residences" },
  { href: "/about", key: "opportunity" },
  { href: "/gallery", key: "gallery" },
  { href: "/location", key: "location" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const lang = langOf(pathname);
  const { t } = getContent(lang);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll behind the full-screen menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`header ${open ? "header--open" : solid ? "header--solid" : ""}`}>
      <div className="container header__inner">
        <Link href={href(lang, "/")} className="brand" aria-label={t.nav.homeAria}>
          EQUINOX <span>|</span> RESIDENCES
        </Link>
        <nav aria-label={t.nav.primary} className={`nav ${open ? "nav--open" : ""}`} id="primary-nav">
          {NAV.map((l) => (
            <Link key={l.href} href={href(lang, l.href)} aria-current={pathname === href(lang, l.href) ? "page" : undefined}>
              {t.nav[l.key]}
            </Link>
          ))}
          <Link href={href(lang, "/register")} className="btn btn--gold btn--sm">
            {t.nav.register}
          </Link>
          <Link href={switchPath(pathname)} className="langswitch" hrefLang={lang === "ar" ? "en" : "ar"} lang={lang === "ar" ? "en" : "ar"} aria-label={t.switchTo.aria}>
            {t.switchTo.label}
          </Link>
        </nav>
        <button
          suppressHydrationWarning
          className="menu-btn"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
