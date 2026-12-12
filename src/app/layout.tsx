import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { site } from "@/content/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCta from "@/components/StickyCta";
import Analytics from "@/components/Analytics";
import GsapLoader from "@/components/GsapLoader";
import SlowZoom from "@/components/SlowZoom";
import ImagePrefetch from "@/components/ImagePrefetch";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: site.url, siteName: site.shortName, locale: "en_AE",
    title: site.seo.title, description: site.seo.description,
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  robots: { index: true, follow: true },
  // Google Search Console "HTML tag" verification. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the code Google gives you.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#0d0d0f", width: "device-width", initialScale: 1, viewportFit: "cover" };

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <div className="progress" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCta />
        <Analytics />
        <GsapLoader />
        <SlowZoom />
        <ImagePrefetch srcs={heroImages} />
      </body>
    </html>
  );
}
