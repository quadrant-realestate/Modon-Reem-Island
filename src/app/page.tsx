import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/PageParts";
import { site } from "@/content/site";

const delay = (s: string) => ({ "--d": s }) as React.CSSProperties;
const ticker = ["PRE-LAUNCH", "REEM ISLAND", "ABU DHABI", "REGISTER YOUR INTEREST", "COMING SOON"];

const cards = [
  { n: "01", href: "/about", title: "The Opportunity", text: "Why Reem Island is being watched, and how early registration works." },
  { n: "02", href: "/gallery", title: "Gallery", text: "Architectural inspiration from across Abu Dhabi and Dubai." },
  { n: "03", href: "/location", title: "Location", text: "The Reem Island, Abu Dhabi location reference, with details added as verified." },
  { n: "04", href: "/register", title: "Register Interest", text: "Be first to receive updates and launch announcements." },
];

export default function Home() {
  const { hero, intro, images } = site;
  return (
    <>
      <section className="hero" id="top">
        <Image src={images.hero.src} alt={images.hero.alt} fill priority sizes="100vw" className="hero__img" />
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow up" style={delay(".3s")}><span className="dot" />{hero.eyebrow}</p>
          <h1 className="up" style={delay(".5s")}>{hero.title}</h1>
          <div className="hero__line" />
          <p className="hero__sub up" style={delay(".8s")}>{hero.subtitle}</p>
          <p className="hero__desc up" style={delay("1s")}>{hero.description}</p>
          <div className="hero__cta up" style={delay("1.2s")}>
            <Link href="/register" className="btn btn--gold">{hero.primaryCta}</Link>
            <Link href="/location" className="btn btn--outline">{hero.secondaryCta}</Link>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((n) => (
            <div className="ticker__set" key={n}>
              {ticker.map((t, i) => <span key={i}>{t}<i>·</i></span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Reveal className="home-intro">
            <p className="kicker">The Opportunity</p>
            <h2>{intro.heading}</h2>
            <p className="lead">{intro.paragraphs[0]}</p>
            <Link href="/about" className="textlink">Read more</Link>
          </Reveal>
          <div className="cards">
            {cards.map((c) => (
              <Reveal key={c.href}>
                <Link href={c.href} className="card">
                  <b>{c.n}</b>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
