import Link from "next/link";
import Reveal from "./Reveal";
import { Words } from "./PageParts";
import { getContent, href, type Lang } from "@/content";

type Props = { kicker: string; title: string; className?: string; children: React.ReactNode };

/** Standard section wrapper with kicker + animated heading. */
export function Section({ kicker, title, className = "", children }: Props) {
  return (
    <section className={`section ${className}`}>
      <div className="container">
        <Reveal className="sec-head">
          <p className="kicker">{kicker}</p>
          <h2><Words text={title} /></h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export function Benefits({ lang = "en" }: { lang?: Lang }) {
  const { benefits } = getContent(lang).pages;
  return (
    <div className="feats">
      {benefits.map((b, i) => (
        <Reveal key={b.title} delay={i * 0.1}>
          <div className="feat">
            <span className="feat__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Process({ lang = "en" }: { lang?: Lang }) {
  const { process } = getContent(lang).pages;
  return (
    <ol className="timeline">
      {process.map((s, i) => (
        <li key={s.n}>
          <Reveal delay={i * 0.12}>
            <b>{s.n}</b>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Audiences({ lang = "en" }: { lang?: Lang }) {
  const { pages, t } = getContent(lang);
  const { audiences } = pages;
  return (
    <div className="aud">
      {audiences.map((a, i) => (
        <Reveal key={a.title} delay={i * 0.12}>
          <div className="aud__card">
            <h3>{a.title}</h3>
            <ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <Link href={href(lang, "/register")} className="textlink">{t.about.audienceCta[i] ?? t.cta.registerShort}</Link>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Principles({ lang = "en" }: { lang?: Lang }) {
  const { principles } = getContent(lang).pages;
  return (
    <div className="feats feats--3">
      {principles.map((b, i) => (
        <Reveal key={b.title} delay={i * 0.1}>
          <div className="feat">
            <span className="feat__n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Faq({ limit, lang = "en" }: { limit?: number; lang?: Lang }) {
  const { faqs } = getContent(lang).pages;
  const items = limit ? faqs.slice(0, limit) : faqs;
  return (
    <div className="faq">
      {items.map((f) => (
        <Reveal key={f.q}>
          <details>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
