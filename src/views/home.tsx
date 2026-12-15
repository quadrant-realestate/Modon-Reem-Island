import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroSlides from "@/components/HeroSlides";
import HeroIntro from "@/components/HeroIntro";
import { CtaBand, Words, StillGrid } from "@/components/PageParts";
import { Section, Benefits, Process, Faq } from "@/components/Sections";
import { KeyFacts } from "@/components/Residences";
import { getContent, href, type Lang } from "@/content";
import { blurFor } from "@/content/blur";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, faqPage, project, listing } from "@/lib/schema";

export function metadata(lang: Lang) {
  const { site } = getContent(lang);
  return pageMeta({ title: site.seo.title, description: site.seo.description, path: "/", lang });
}

const delay = (s: string) => ({ "--d": s }) as React.CSSProperties;

export default function Home({ lang }: { lang: Lang }) {
  const { site, t, pages } = getContent(lang);
  const { hero, intro, images, masterplan } = site;
  const h = t.home;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/", site.seo.title, site.seo.description), project(lang), listing(lang), faqPage(pages.faqs.slice(0, 4), lang))} />
      <section className="hero" id="top">
        <div className="hero__media">
          <HeroSlides slides={images.heroSlides} />
        </div>
        <div className="hero__shade" />
        <HeroIntro />
        <div className="container hero__content">
          <p className="eyebrow up" style={delay("0.55s")}><span className="dot" />{hero.eyebrow}</p>
          <h1 className="load" style={delay("0.3s")}><Words text={hero.title} /></h1>
          <div className="hero__line" />
          <p className="hero__sub up" style={delay("0.9s")}>{hero.subtitle}</p>
          <p className="hero__desc up" style={delay("1s")}>{hero.description}</p>
          <div className="hero__cta up" style={delay("1.1s")}>
            <Link href={href(lang, "/register")} className="btn btn--gold">{hero.primaryCta}</Link>
            <Link href={href(lang, "/residences")} className="btn btn--outline">{hero.secondaryCta}</Link>
          </div>
        </div>
        <p className="hero__adgm up" style={delay("1.25s")}>ADGM</p>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((n) => (
            <div className="ticker__set" key={n}>
              {h.ticker.map((x, i) => <span key={i}>{x}<i>·</i></span>)}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Reveal className="home-intro">
            <p className="kicker">{h.introKicker}</p>
            <h2><Words text={intro.heading} /></h2>
            <p className="lead">{intro.paragraphs[0]}</p>
            <Link href={href(lang, "/residences")} className="textlink">{h.exploreLink}</Link>
          </Reveal>
          <KeyFacts lang={lang} />
          <div className="cards">
            {h.cards.map((c, i) => (
              <Reveal key={c.href} delay={i * 0.12}>
                <Link href={href(lang, c.href)} className="card">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span aria-hidden="true">{t.arrow}</span>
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
              <Image src={images.vision.src} alt={images.vision.alt} width={338} height={452} placeholder="blur" blurDataURL={blurFor(images.vision.src)} sizes="(min-width: 900px) 338px, 80vw" />
              <figcaption>{images.vision.caption}</figcaption>
            </figure>
          </Reveal>
          <Reveal className="vision__text">
            <p className="kicker">{h.visionKicker}</p>
            <h2><Words text={h.visionTitle} /></h2>
            <p className="lead">{intro.paragraphs[1]}</p>
            <p className="lead">{h.visionText}</p>
            <Link href={href(lang, "/register")} className="btn btn--gold">{t.cta.register}</Link>
          </Reveal>
        </div>
      </section>

      <Section kicker={h.masterKicker} title={h.masterTitle}>
        <Reveal>
          <p className="lead">{masterplan.lead}</p>
          <StillGrid items={masterplan.pages.home} cols={2} />
          <figure className="mpgrid__item mpgrid__item--banner mpbanner">
            <Image src={masterplan.logo.src} alt={masterplan.logo.alt} fill quality={75} sizes="(min-width: 900px) 820px, 100vw" />
          </figure>
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>

      <Section kicker={h.whyKicker} title={h.whyTitle} className="section--sand">
        <Benefits lang={lang} />
      </Section>

      <Section kicker={h.howKicker} title={h.howTitle}>
        <Process lang={lang} />
      </Section>

      <Section kicker={h.faqKicker} title={h.faqTitle} className="section--sand">
        <Faq limit={4} lang={lang} />
        <p className="faq__more"><Link href={href(lang, "/faq")} className="textlink">{h.faqMore}</Link></p>
      </Section>

      <CtaBand lang={lang} />
    </>
  );
}
