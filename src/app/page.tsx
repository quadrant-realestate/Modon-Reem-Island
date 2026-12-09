import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { CtaBand, Words, StillGrid } from "@/components/PageParts";
import { Section, Benefits, Process, Faq } from "@/components/Sections";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";

const delay = (s: string) => ({ "--d": s }) as React.CSSProperties;
const ticker = ["PRE-LAUNCH", "REEM ISLAND", "ABU DHABI", "REGISTER YOUR INTEREST", "COMING SOON"];

const cards = [
  { n: "01", href: "/about", title: "The Opportunity", text: "Why Reem Island is being watched, and how early registration works." },
  { n: "02", href: "/gallery", title: "Gallery", text: "Architectural inspiration from across Abu Dhabi and Dubai." },
  { n: "03", href: "/location", title: "Location", text: "The Reem Island, Abu Dhabi location reference, with details added as verified." },
  { n: "04", href: "/register", title: "Register Interest", text: "Be first to receive updates and launch announcements." },
];

export default function Home() {
  const { hero, intro, images, masterplan } = site;
  return (
    <>
      <section className="hero" id="top">
        <div className="hero__media">
          <Image src={images.hero.src} alt={images.hero.alt} fill priority fetchPriority="high" quality={70} placeholder="blur" blurDataURL={blurFor(images.hero.src)} sizes="100vw" className="hero__img" />
          <video className="hero__vid hero__vid--bg" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
            <source src={masterplan.video.src} type="video/mp4" />
          </video>
          <video className="hero__vid hero__vid--main" autoPlay muted loop playsInline preload="auto" poster={masterplan.video.poster} aria-hidden="true">
            <source src={masterplan.video.src} type="video/mp4" />
          </video>
        </div>
        <div className="hero__shade" />
        <div className="container hero__content">
          <p className="eyebrow up" style={delay(".1s")}><span className="dot" />{hero.eyebrow}</p>
          <h1 className="load" style={delay(".15s")}><Words text={hero.title} /></h1>
          <div className="hero__line" />
          <p className="hero__sub up" style={delay(".45s")}>{hero.subtitle}</p>
          <p className="hero__desc up" style={delay(".55s")}>{hero.description}</p>
          <div className="hero__cta up" style={delay(".65s")}>
            <Link href="/register" className="btn btn--gold">{hero.primaryCta}</Link>
            <Link href="/location" className="btn btn--outline">{hero.secondaryCta}</Link>
          </div>
        </div>
        <p className="hero__adgm up" style={delay(".8s")}>ADGM</p>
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
            <h2><Words text={intro.heading} /></h2>
            <p className="lead">{intro.paragraphs[0]}</p>
            <Link href="/about" className="textlink">Read more</Link>
          </Reveal>
          <div className="cards">
            {cards.map((c, i) => (
              <Reveal key={c.href} delay={i * 0.12}>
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

      <section className="section section--dark vision">
        <div className="container vision__grid">
          <Reveal className="wipe vision__media">
            <figure className="vision__frame">
              <Image src={images.vision.src} alt={images.vision.alt} width={338} height={601} placeholder="blur" blurDataURL={blurFor(images.vision.src)} sizes="(min-width: 900px) 338px, 80vw" />
              <figcaption>{images.vision.caption}</figcaption>
            </figure>
          </Reveal>
          <Reveal className="vision__text">
            <p className="kicker">A Glimpse of the Vision</p>
            <h2><Words text="Waterfront Architecture, Illustrated" /></h2>
            <p className="lead">
              This illustrative view gives a sense of the waterfront architecture associated with the area. It is shown for inspiration only
              and is not an official render of the project.
            </p>
            <p className="lead">Official project visuals will be published here as soon as they are released. Register to see them first.</p>
            <Link href="/register" className="btn btn--gold">REGISTER YOUR INTEREST</Link>
          </Reveal>
        </div>
      </section>

      <Section kicker="The Masterplan" title="What Next Looks Like">
        <Reveal>
          <p className="lead">{masterplan.lead}</p>
          <StillGrid items={masterplan.pages.home} cols={2} />
          <figure className="mpgrid__item mpgrid__item--banner mpbanner">
            <Image src={masterplan.logo.src} alt={masterplan.logo.alt} fill quality={75} sizes="(min-width: 900px) 820px, 100vw" />
          </figure>
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>

      <Section kicker="Why Register" title="Why Register Your Interest" className="section--sand">
        <Benefits />
      </Section>

      <section className="band">
        <Image src={images.band.src} alt={images.band.alt} fill quality={70} placeholder="blur" blurDataURL={blurFor(images.band.src)} sizes="100vw" className="band__img" />
        <div className="band__shade" />
        <Reveal className="container band__inner">
          <p className="kicker">Island Living</p>
          <h2><Words text="Elevated living, waterside." /></h2>
          <p className="band__note">Illustrative imagery. Official project visuals will be published when released.</p>
        </Reveal>
      </section>

      <Section kicker="How It Works" title="From Interest to Launch">
        <Process />
      </Section>

      <Section kicker="Common Questions" title="Good to Know" className="section--sand">
        <Faq limit={4} />
        <p className="faq__more"><Link href="/about#faq" className="textlink">View all questions</Link></p>
      </Section>

      <CtaBand />
    </>
  );
}
