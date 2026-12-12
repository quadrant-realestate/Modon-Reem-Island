import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { Section, Benefits, Process, Audiences, Principles, Faq } from "@/components/Sections";
import LazyVideo from "@/components/LazyVideo";
import { getContent, href, type Lang } from "@/content";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage } from "@/lib/schema";
import { blurFor } from "@/content/blur";

export function metadata(lang: Lang) {
  const m = getContent(lang).meta.about;
  return pageMeta({ ...m, path: "/about", lang });
}

export default function About({ lang }: { lang: Lang }) {
  const { site, t, pages, meta } = getContent(lang);
  const { intro, images, masterplan } = site;
  const a = t.about;
  const m = meta.about;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/about", m.title, m.description), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: a.kicker, path: "/about" }]), faqPage(pages.faqs, lang))} />
      <PageHero kicker={a.kicker} title={intro.heading} lead={a.lead} image={images.aboutHero} />
      <section className="section">
        <div className="container intro">
          <Reveal className="wipe">
            <figure className="photo photo--wide">
              <Image src={images.intro.src} alt={images.intro.alt} fill placeholder="blur" blurDataURL={blurFor(images.intro.src)} quality={85} sizes="(min-width: 900px) 560px, 100vw" className="pl" />
            </figure>
          </Reveal>
          <Reveal className="intro__body">
            {intro.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <ol className="steps">
              {a.steps.map((s, i) => (
                <li key={s}><b>{String(i + 1).padStart(2, "0")}</b><span>{s}</span></li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
      <Section kicker={a.liveKicker} title={a.liveTitle}>
        <Reveal>
          <p className="lead">{a.liveLead}</p>
          <StillGrid items={masterplan.pages.about} />
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>
      <Section kicker={a.filmKicker} title={a.filmTitle} className="section--dark">
        <Reveal>
          <div className="mpfeature">
            <div className="mpfeature__text">
              <p className="lead">{a.filmLead}</p>
              <ul className="mpfeature__points">
                {a.filmPoints.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <Link href={href(lang, "/residences")} className="btn btn--gold">{t.cta.viewResidences}</Link>
            </div>
            <figure className="mpvideo">
              <LazyVideo src={masterplan.video.src} poster={masterplan.video.poster} />
              <figcaption>{masterplan.video.caption}</figcaption>
            </figure>
          </div>
        </Reveal>
      </Section>
      <Section kicker={a.whyKicker} title={a.whyTitle} className="section--sand">
        <Benefits lang={lang} />
      </Section>
      <Section kicker={a.whoKicker} title={a.whoTitle}>
        <Audiences lang={lang} />
      </Section>
      <Section kicker={a.howKicker} title={a.howTitle} className="section--dark">
        <Process lang={lang} />
      </Section>
      <Section kicker={a.approachKicker} title={a.approachTitle} className="section--sand">
        <Principles lang={lang} />
      </Section>
      <div id="faq">
        <Section kicker={a.faqKicker} title={a.faqTitle}>
          <Faq lang={lang} />
        </Section>
      </div>
      <CtaBand lang={lang} />
    </>
  );
}
