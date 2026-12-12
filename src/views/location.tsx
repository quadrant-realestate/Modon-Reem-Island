import Link from "next/link";
import HeroSound from "@/components/HeroSound";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { getContent, href, type Lang } from "@/content";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage } from "@/lib/schema";
import { Section, Faq } from "@/components/Sections";
import { Distances } from "@/components/Residences";
import CountUp from "@/components/CountUp";
import LazyVideo from "@/components/LazyVideo";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.location, path: "/location", lang });
}

export default function Location({ lang }: { lang: Lang }) {
  const { site, t, pages, meta } = getContent(lang);
  const { location, images, masterplan } = site;
  const l = t.location;
  const m = meta.location;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/location", m.title, m.description), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.location, path: "/location" }]), faqPage(pages.faqs.slice(0, 4), lang))} />
      <PageHero kicker={l.kicker} title={location.heading} image={images.locationHero} />
      <section className="section">
        <div className="container location location--solo">
          <Reveal>
            {location.body.map((p) => <p key={p} className="lead">{p}</p>)}
            <dl className="facts">
              {location.points.map((p) => (
                <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
      <Section kicker={masterplan.kicker} title={masterplan.title}>
        <Reveal>
          <p className="lead">{masterplan.lead}</p>
          <StillGrid items={masterplan.pages.location} cols={2} />
          <div className="mpfeature">
            <div className="mpfeature__text">
              <p className="kicker">{masterplan.modelVideo.kicker}</p>
              <h3>{masterplan.modelVideo.title}</h3>
              <p className="lead">{masterplan.modelVideo.text}</p>
              <ul className="mpfeature__points">
                {masterplan.modelVideo.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <Link href={href(lang, "/register")} className="btn btn--gold">{t.cta.register}</Link>
            </div>
            <figure className="mpvideo">
              <LazyVideo src={masterplan.modelVideo.src} poster={masterplan.modelVideo.poster} />
              <HeroSound selector=".mpvideo video" className="mpvideo__sound" />
              <figcaption>{masterplan.modelVideo.caption}</figcaption>
            </figure>
          </div>
          <ul className="stats">
            {masterplan.stats.map((s) => (
              <li key={s.label}><b><CountUp value={s.value} /></b><span>{s.label}</span></li>
            ))}
          </ul>
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>
      <Section kicker={l.mapKicker} title={l.mapTitle} className="section--sand">
        <Reveal className="mapbox">
          <iframe
            title={l.mapFrameTitle}
            src="https://www.openstreetmap.org/export/embed.html?bbox=54.375%2C24.47%2C54.435%2C24.525&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </Reveal>
        <p className="note">{l.mapNote}</p>
      </Section>
      <Section kicker={l.aroundKicker} title={l.aroundTitle}>
        <Distances lang={lang} />
        <p className="note">{l.aroundNote}</p>
      </Section>
      <Section kicker={l.faqKicker} title={l.faqTitle} className="section--sand">
        <Faq limit={4} lang={lang} />
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
