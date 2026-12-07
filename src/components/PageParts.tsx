import Link from "next/link";
import Reveal from "./Reveal";

/** Dark banner at the top of every inner page. */
export function PageHero({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <section className="pagehero">
      <div className="container">
        <p className="kicker up" style={{ "--d": ".1s" } as React.CSSProperties}>{kicker}</p>
        <h1 className="up" style={{ "--d": ".25s" } as React.CSSProperties}>{title}</h1>
        <div className="hero__line" />
        {lead && <p className="pagehero__lead up" style={{ "--d": ".5s" } as React.CSSProperties}>{lead}</p>}
      </div>
    </section>
  );
}

/** Closing call-to-action shown at the bottom of pages. */
export function CtaBand() {
  return (
    <section className="cta">
      <Reveal className="container cta__inner">
        <p className="kicker">Pre-Launch Enquiries</p>
        <h2>Be Among the First to Know</h2>
        <p className="lead">Register your interest today and receive updates, project information and launch announcements as they become available.</p>
        <Link href="/register" className="btn btn--gold">SUBMIT YOUR ENQUIRY</Link>
      </Reveal>
    </section>
  );
}
