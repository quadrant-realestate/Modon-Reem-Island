import { site as siteEn } from "./site";
import { siteAr } from "./site.ar";
import * as pagesEn from "./pages";
import * as pagesAr from "./pages.ar";
import { ui, meta, type Lang } from "./ui";

export type { Lang };
export const LANGS: Lang[] = ["en", "ar"];

/** All copy for one language: project facts, page content, interface text and per-page metadata. */
export function getContent(lang: Lang) {
  const p = lang === "ar" ? pagesAr : pagesEn;
  return { lang, site: lang === "ar" ? siteAr : siteEn, pages: p, t: ui[lang], meta: meta[lang] };
}

/** Path inside a language: "/ar" is the Arabic home, "/ar/faq" the Arabic FAQ. English stays at the root. */
export function href(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/ar" : `/ar${path}`;
}

/** Same page in the other language, from a pathname. */
export function switchPath(pathname: string) {
  if (pathname === "/ar") return "/";
  if (pathname.startsWith("/ar/")) return pathname.slice(3);
  return pathname === "/" ? "/ar" : `/ar${pathname}`;
}

export const langOf = (pathname: string): Lang => (pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en");
