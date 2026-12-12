import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/residences", priority: 0.9 },
  { path: "/about", priority: 0.8 },
  { path: "/gallery", priority: 0.6 },
  { path: "/location", priority: 0.7 },
  { path: "/register", priority: 0.9 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r.path}`, lastModified: new Date(), changeFrequency: "weekly", priority: r.priority }));
}
