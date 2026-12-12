import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Search engines and the main AI answer engines are all welcome: being quoted by them is the point of the site.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  const blocked = ["/api/", "/thank-you", "/ar/thank-you"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: blocked },
      ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: blocked })),
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
