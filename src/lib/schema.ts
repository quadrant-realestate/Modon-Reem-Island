import { site } from "@/content/site";
import { getContent, href, type Lang } from "@/content";
import { siteName } from "@/lib/seo";

/**
 * schema.org structured data. Every fact here is taken from the site content (the official Modon fact sheet and brochure),
 * so the markup always matches what is visible on the page. Each function takes the language of the page it describes.
 */
type Json = Record<string, unknown>;

/** Absolute URL of a page in a language. */
export const abs = (path: string, lang: Lang = "en") => {
  if (path.startsWith("http")) return path;
  const p = href(lang, path);
  return p === "/" ? site.url : `${site.url}${p}`;
};
const suffix = (lang: Lang) => (lang === "ar" ? "-ar" : "");
export const ids = (lang: Lang = "en") => ({
  org: `${site.url}/#organization`,
  web: `${site.url}/#website${suffix(lang)}`,
  project: `${site.url}/residences#project${suffix(lang)}`,
});

export const graph = (...nodes: Json[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const organization = (): Json => ({ "@type": "Organization", "@id": ids().org, name: site.parent.name, url: site.parent.url });

export const website = (lang: Lang = "en"): Json => ({
  "@type": "WebSite",
  "@id": ids(lang).web,
  url: abs("/", lang),
  name: siteName(lang),
  inLanguage: lang,
  publisher: { "@id": ids().org },
});

export const webPage = (lang: Lang, path: string, name: string, description: string, type = "WebPage"): Json => ({
  "@type": type,
  "@id": `${abs(path, lang)}#webpage`,
  url: abs(path, lang),
  name,
  description,
  inLanguage: lang,
  isPartOf: { "@id": ids(lang).web },
  about: { "@id": ids(lang).project },
});

export const breadcrumb = (lang: Lang, items: { name: string; path: string }[]): Json => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path, lang) })),
});

export const faqPage = (list: { q: string; a: string }[], lang: Lang = "en"): Json => ({
  "@type": "FAQPage",
  inLanguage: lang,
  mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const priceNumber = (from: string) => Math.round(parseFloat(from) * 1_000_000); // "3.1" -> 3100000

const PROJECT_DESC = {
  en: "Branded 1 and 2 bedroom residences by Modon on AlMarkaz ADGM, Abu Dhabi, beside the twin L'IMAD Towers and connected to Equinox Hotel Abu Dhabi. Sold out at launch (225 residences, December 2026); launch prices started from AED 3.1M with a 40/60 payment plan and handover in September 2030.",
  ar: "شقق بعلامة إكوينوكس بغرفة وغرفتين نوم من مدن في المركز ADGM بأبوظبي، بجوار برجي L'IMAD التوأم ومتصلة بفندق إكوينوكس أبوظبي. نفدت عند الإطلاق (225 شقة، ديسمبر 2026)، وبدأت أسعار الإطلاق من 3.1 مليون درهم بخطة دفع 40/60 والتسليم في سبتمبر 2030.",
};

/** The development itself, with its three layouts and amenities. */
export const project = (lang: Lang = "en"): Json => {
  const { site: s } = getContent(lang);
  const { equinox } = s;
  return {
    "@type": "ApartmentComplex",
    "@id": ids(lang).project,
    name: equinox.name,
    description: PROJECT_DESC[lang],
    url: abs("/residences", lang),
    image: [abs(site.images.residencesHero.src), abs("/images/eq-tower.jpg"), abs("/images/eq-living.jpg")],
    address: { "@type": "PostalAddress", streetAddress: "AlMarkaz ADGM", addressLocality: "Abu Dhabi", addressRegion: "Abu Dhabi", addressCountry: "AE" },
    amenityFeature: equinox.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a.title, value: true })),
    containsPlace: equinox.units.map((u, i) => ({
      "@type": "Apartment",
      name: `${u.name} (${u.type})`,
      numberOfBedrooms: i === 0 ? 1 : 2,
      floorSize: { "@type": "QuantitativeValue", value: Number(u.avgGsa), unitCode: "MTK", unitText: "sqm average gross area" },
    })),
  };
};

/** The listing: launch price per layout. All 225 units sold out at launch (15 December 2026), so availability is SoldOut. */
export const listing = (lang: Lang = "en"): Json => {
  const { site: s } = getContent(lang);
  return {
    "@type": "RealEstateListing",
    "@id": `${abs("/residences", lang)}#listing`,
    url: abs("/residences", lang),
    inLanguage: lang,
    name: lang === "ar" ? `${siteName(lang)}: نفدت الوحدات، أسعار الإطلاق من 3.1 مليون درهم` : `${siteName(lang)}: sold out, launch prices from AED 3.1M`,
    about: { "@id": ids(lang).project },
    offers: s.equinox.units.map((u, i) => ({
      "@type": "Offer",
      name: `${u.name}, ${u.type}`,
      url: abs("/residences", lang),
      price: priceNumber(u.from),
      priceCurrency: "AED",
      availability: "https://schema.org/SoldOut",
      itemOffered: {
        "@type": "Apartment",
        name: u.name,
        numberOfBedrooms: i === 0 ? 1 : 2,
        floorSize: { "@type": "QuantitativeValue", value: Number(u.avgGsa), unitCode: "MTK" },
      },
    })),
  };
};

/** A dated news article. Author and publisher are the Quadrant organisation, which operates this independent site. */
export const article = (lang: Lang, path: string, headline: string, description: string, published: string, modified: string): Json => ({
  "@type": "NewsArticle",
  "@id": `${abs(path, lang)}#article`,
  headline,
  description,
  inLanguage: lang,
  datePublished: published,
  dateModified: modified,
  mainEntityOfPage: { "@id": `${abs(path, lang)}#webpage` },
  author: { "@id": ids().org },
  publisher: { "@id": ids().org },
  about: { "@id": ids(lang).project },
  image: [abs("/images/eq-tower.jpg")],
});

export const imageGallery = (lang: Lang, items: { src: string; alt: string }[]): Json => ({
  "@type": "ImageGallery",
  "@id": `${abs("/gallery", lang)}#gallery`,
  url: abs("/gallery", lang),
  name: `${siteName(lang)} ${lang === "ar" ? "- المعرض" : "gallery"}`,
  inLanguage: lang,
  image: items.map((i) => ({ "@type": "ImageObject", contentUrl: abs(i.src), caption: i.alt, name: i.alt })),
});
