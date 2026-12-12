import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  const { legal } = site;
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="footer__brand">{site.shortName}</p>
          <p className="footer__tag">ABU DHABI</p>
          <p className="footer__tag">ALMARKAZ ADGM</p>
          <nav aria-label="Footer" className="footer__nav">
            <Link href="/residences">Residences</Link>
            <Link href="/about">The Opportunity</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/location">Location</Link>
            <Link href="/register">Register</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
        <div id="privacy" className="footer__privacy">
          <h3>Privacy Notice</h3>
          <p>
            Details you submit are used only to respond to your enquiry and to send you information about this project. They are
            sent securely and are not sold to third parties. You may ask us to access, correct or delete your data at any time by replying to any message we send you.
          </p>
          <p>{legal.disclaimer}</p>
        </div>
      </div>
      <div className="container footer__bar">Modon, Equinox and AlMarkaz are referenced for project information purposes only.</div>
    </footer>
  );
}
