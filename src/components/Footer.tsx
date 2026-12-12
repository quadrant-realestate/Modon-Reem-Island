import Image from "next/image";
import Link from "next/link";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";

const links = [
  { href: "/residences", label: "Residences" },
  { href: "/about", label: "The Opportunity" },
  { href: "/gallery", label: "Gallery" },
  { href: "/location", label: "Location" },
  { href: "/register", label: "Register Interest" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const { legal, equinox } = site;
  const year = new Date().getFullYear();
  const [, from, split, hand] = equinox.keyFacts.map((f) => f.value);
  return (
    <footer className="footer">
      {/* Image band: decorative, used only here (the footer is shared by every page) */}
      <div className="footer__hero">
        <Parallax strength={60} className="footer__parallax">
          <Image src="/images/eq-tower-night.jpg" alt="" fill quality={85} sizes="100vw" placeholder="blur" blurDataURL={blurFor("/images/eq-tower-night.jpg")} className="footer__img" />
        </Parallax>
        <div className="footer__shade" aria-hidden="true" />
        <Reveal className="container footer__heroin">
          <p className="kicker">Equinox Residences / AlMarkaz ADGM</p>
          <h2>Vitality is the new currency.</h2>
          <p className="footer__facts">From {from} · {split.replace(/ /g, "")} payment plan · Handover {hand}</p>
          <Link href="/register" className="btn btn--gold">REGISTER YOUR INTEREST</Link>
        </Reveal>
      </div>

      <div className="container footer__grid">
        <div className="footer__col">
          <p className="footer__brand">{site.shortName}</p>
          <p className="footer__tag">ABU DHABI</p>
          <p className="footer__tag">ALMARKAZ ADGM</p>
        </div>
        <nav aria-label="Footer" className="footer__col footer__nav">
          <h3>Explore</h3>
          {links.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div id="privacy" className="footer__col footer__privacy">
          <h3>Privacy Notice</h3>
          <p>
            Details you submit are used only to respond to your enquiry and to send you information about this project. They
            are sent securely and are not sold to third parties. You may ask us to access, correct or delete your data at any
            time by replying to any message we send you.
          </p>
        </div>
      </div>

      <div className="container footer__bar">
        <p>{legal.disclaimer}</p>
        <div className="footer__meta">
          <span>© {year} Quadrant. Modon, Equinox and AlMarkaz are referenced for project information purposes only.</span>
          <a href="#top" className="footer__top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
