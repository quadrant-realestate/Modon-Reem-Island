import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { href } from "@/content";

const routes = [
  { path: "/", priority: 1 },
  { path: "/residences", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/gallery", priority: 0.6 },
  { path: "/location", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/register", priority: 0.9 },
  { path: "/contact", priority: 0.6 },
];

const abs = (lang: "en" | "ar", path: string) => {
  const p = href(lang, path);
  return p === "/" ? site.url : `${site.url}${p}`;
};

/** Every page in English and Arabic, each entry listing both versions so search engines pair them. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((r) =>
    (["en", "ar"] as const).map((lang) => ({
      url: abs(lang, r.path),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      // Arabic is a secondary version of each page; English stays slightly ahead until Arabic is established.
      priority: lang === "en" ? r.priority : Math.max(0.5, r.priority - 0.1),
      alternates: { languages: { en: abs("en", r.path), ar: abs("ar", r.path) } },
    })),
  );
}
