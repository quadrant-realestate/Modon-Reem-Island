import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { blurFor } from "@/content/blur";

/** Splits a heading into words that slide up from behind a mask. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span className="w" key={i}>
          <span style={{ "--i": i } as React.CSSProperties}>{w}</span>{" "}
        </span>
      ))}
    </>
  );
}

/** Dark banner at the top of every inner page, optionally over a photograph. */
export function PageHero({
  kicker,
  title,
  lead,
  image,
}: {
  kicker: string;
  title: string;
  lead?: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section className={`pagehero ${image ? "pagehero--img" : ""}`}>
      {image && (
        <div className="pagehero__media">
          <Image src={image.src} alt={image.alt} fill priority fetchPriority="high" quality={85} placeholder="blur" blurDataURL={blurFor(image.src)} sizes="100vw" className="kb" />
        </div>
      )}
      <div className="container">
        <p className="kicker up" style={{ "--d": ".05s" } as React.CSSProperties}>{kicker}</p>
        <h1 className="load" style={{ "--d": ".12s" } as React.CSSProperties}><Words text={title} /></h1>
        <div className="hero__line" />
        {lead && <p className="pagehero__lead up" style={{ "--d": ".35s" } as React.CSSProperties}>{lead}</p>}
      </div>
    </section>
  );
}

/** Closing call-to-action shown at the bottom of pages. */
export function CtaBand() {
  return (
    <section className="cta">
      <Reveal className="container cta__inner">
        <p className="kicker">Equinox Residences Enquiries</p>
        <h2><Words text="Reserve Your Place in Abu Dhabi" /></h2>
        <p className="lead">Register your interest today to receive the official brochure, floor plans, pricing and the 40/60 payment plan.</p>
        <Link href="/register" className="btn btn--gold">SUBMIT YOUR ENQUIRY</Link>
      </Reveal>
    </section>
  );
}

type Still = { src: string; alt: string; caption: string };

/** Grid of official portrait stills. `cols` is the desktop column count. */
export function StillGrid({ items, cols = 3 }: { items: Still[]; cols?: 2 | 3 }) {
  return (
    <div className={`mpgrid mpgrid--${cols}`}>
      {items.map((m) => (
        <figure key={m.src} className="mpgrid__item">
          <Image src={m.src} alt={m.alt} fill quality={85} sizes="(min-width: 900px) 600px, 100vw" />
          {m.caption && <figcaption>{m.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
