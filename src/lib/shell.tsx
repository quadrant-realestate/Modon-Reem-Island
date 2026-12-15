import type { Metadata, Viewport } from "next";
import { Jost, Inter, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { site } from "@/content/site";
import { getContent, href, type Lang } from "@/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import Analytics from "@/components/Analytics";
import TrackEvents from "@/components/TrackEvents";
import CookieBanner from "@/components/CookieBanner";
import GsapLoader from "@/components/GsapLoader";
import SlowZoom from "@/components/SlowZoom";
import ImagePrefetch from "@/components/ImagePrefetch";
import JsonLd from "@/components/JsonLd";
import { graph, organization, website } from "@/lib/schema";
import { siteName } from "@/lib/seo";
import "@/app/globals.css";

// Headings: Jost (a simple geometric sans). The variable keeps its old name so the stylesheet is unchanged.
const serif = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
// Arabic: a classic serif for headings and a clean sans for text. They only load on the Arabic pages.
const serifAr = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-serif-ar", display: "swap", preload: false });
const sansAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], variable: "--font-sans-ar", display: "swap", preload: false });

/** Site-wide metadata for one language (root layout of that language). Pages override title, description and canonical. */
export function rootMetadata(lang: Lang): Metadata {
  const { site: s } = getContent(lang);
  return {
    metadataBase: new URL(site.url),
    title: s.seo.title,
    description: s.seo.description,
    keywords: s.seo.keywords,
    alternates: {
      canonical: href(lang, "/"),
      languages: { en: site.url, ar: `${site.url}/ar`, "x-default": site.url },
    },
    openGraph: {
      type: "website",
      url: lang === "ar" ? `${site.url}/ar` : site.url,
      siteName: siteName(lang),
      locale: lang === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: lang === "ar" ? "en_AE" : "ar_AE",
      title: s.seo.title,
      description: s.seo.description,
    },
    twitter: { card: "summary_large_image", title: s.seo.title, description: s.seo.description },
    robots: { index: true, follow: true },
    // Google Search Console "HTML tag" verification. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the code Google gives you.
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

export const rootViewport: Viewport = { themeColor: "#0d0d0f", width: "device-width", initialScale: 1, viewportFit: "cover" };

// The main picture of each page, fetched ahead of time so page changes show their image straight away.
const { images } = site;
const heroImages = [
  ...images.heroSlides.map((s) => s.src),
  images.residencesHero.src,
  images.aboutHero.src,
  images.locationHero.src,
  images.galleryHero.src,
  images.registerHero.src,
  images.contactHero.src,
];

/** The html/body frame shared by both languages: direction, fonts, header, footer and site-wide scripts. */
export function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const { t } = getContent(lang);
  const fonts = lang === "ar" ? `${serifAr.variable} ${sansAr.variable} ${serif.variable} ${sans.variable}` : `${serif.variable} ${sans.variable}`;
  return (
    <html lang={lang} dir={t.dir} className={fonts} data-scroll-behavior="smooth">
      <body>
        <JsonLd data={graph(organization(), website(lang))} />
        <a href="#main" className="skip">{t.nav.skip}</a>
        <div className="progress" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <StickyCta />
        <Analytics />
        <TrackEvents />
        <CookieBanner copy={t.footer.cookie} />
        <GsapLoader />
        <SlowZoom />
        <ImagePrefetch srcs={heroImages} />
      </body>
    </html>
  );
}
