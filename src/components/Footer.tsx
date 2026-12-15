import Image from "next/image";
import Link from "next/link";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import { getContent, href, type Lang } from "@/content";
import { blurFor } from "@/content/blur";
import { CookieSettingsLink } from "./CookieBanner";

const links = [
  { href: "/residences", key: "residences" },
  { href: "/about", key: "opportunity" },
  { href: "/gallery", key: "gallery" },
  { href: "/location", key: "location" },
  { href: "/faq", key: "faq" },
  { href: "/next-launches", key: "nextLaunches" },
  { href: "/equinox-residences-sold-out", key: "soldOutNews" },
  { href: "/register", key: "register" },
  { href: "/contact", key: "contact" },
] as const;

export default function Footer({ lang = "en" }: { lang?: Lang }) {
  const { site, t } = getContent(lang);
  const { legal, equinox } = site;
  const year = new Date().getFullYear();
  const [, from, split, hand] = equinox.keyFacts.map((f) => f.value);
  return (
    <footer className="footer">
      {/* Image band: used only here (the footer is shared by every page) */}
      <div className="footer__hero">
        <Parallax strength={60} className="footer__parallax">
          <Image src="/images/eq-tower-night.jpg" alt={lang === "ar" ? "برج إكوينوكس ريزيدنسز في المركز ADGM ليلًا" : "Equinox Residences tower at AlMarkaz ADGM at night"} fill quality={75} sizes="100vw" placeholder="blur" blurDataURL={blurFor("/images/eq-tower-night.jpg")} className="footer__img" />
        </Parallax>
        <div className="footer__shade" aria-hidden="true" />
        <Reveal className="container footer__heroin">
          <p className="kicker">{t.footer.kicker}</p>
          <h2>{t.footer.tagline}</h2>
          <p className="footer__facts">{t.footer.facts(from, split.replace(/ /g, ""), hand)}</p>
          <Link href={href(lang, "/register")} className="btn btn--gold">{t.cta.register}</Link>
        </Reveal>
      </div>

      <div className="container footer__grid">
        <div className="footer__col">
          <p className="footer__brand">{site.shortName}</p>
          <p className="footer__tag">{t.footer.brandTag1}</p>
          <p className="footer__tag">{t.footer.brandTag2}</p>
        </div>
        <nav aria-label={t.nav.footer} className="footer__col footer__nav">
          <h3>{t.footer.explore}</h3>
          {links.map((l) => <Link key={l.href} href={href(lang, l.href)}>{t.nav[l.key]}</Link>)}
        </nav>
        <div id="privacy" className="footer__col footer__privacy">
          <h3>{t.footer.privacyTitle}</h3>
          <p>{t.footer.privacy}</p>
        </div>
      </div>

      <div className="container footer__bar">
        <p>{legal.disclaimer}</p>
        <div className="footer__meta">
          <span>{t.footer.copyright(year)}</span>
          <CookieSettingsLink label={t.footer.cookie.settings} />
          <a href="#top" className="footer__top">{t.footer.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
