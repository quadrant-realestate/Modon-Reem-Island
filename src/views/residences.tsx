import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import { Section } from "@/components/Sections";
import { KeyFacts, Typologies, Interiors, PaymentPlan, Distances } from "@/components/Residences";
import AmenityShowcase from "@/components/AmenityShowcase";
import { getContent, href, type Lang } from "@/content";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, project, listing } from "@/lib/schema";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.residences, path: "/residences", lang });
}

const sqft = (sqm: string) => Math.round(Number(sqm) * 10.7639).toLocaleString("en-US");

export default function Residences({ lang }: { lang: Lang }) {
  const { site, t, meta } = getContent(lang);
  const { equinox, images } = site;
  const r = t.residences;
  const m = meta.residences;
  const summary = r.summary(equinox.units.map((u) => ({ name: u.name, type: u.type, avgGsa: u.avgGsa, sqft: sqft(u.avgGsa), from: u.from })));
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/residences", m.title, m.description), project(lang), listing(lang), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.residences, path: "/residences" }]))} />
      <PageHero kicker={equinox.kicker} title={equinox.tagline} lead={equinox.lead} image={images.residencesHero} />

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="kicker">{r.glanceKicker}</p>
            <p className="lead">{site.intro.paragraphs[0]}</p>
            <p className="lead">{summary}</p>
          </Reveal>
          <KeyFacts lang={lang} />
        </div>
      </section>

      <Section kicker={r.interiorsKicker} title={r.interiorsTitle}>
        <Interiors lang={lang} />
      </Section>

      <Section kicker={r.typeKicker} title={r.typeTitle} className="section--sand">
        <Typologies lang={lang} />
        <p className="note">{equinox.note}</p>
      </Section>

      <section className="section section--dark show-section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="kicker">{r.amenKicker}</p>
            <h2>{r.amenTitle}</h2>
            <p className="lead">{equinox.amenitiesLead}</p>
          </Reveal>
        </div>
        <AmenityShowcase items={equinox.amenities} />
        <div className="container">
          <ul className="mpfeature__points amen__links">
            {equinox.connections.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </section>

      <Section kicker={r.payKicker} title={r.payTitle}>
        <PaymentPlan lang={lang} />
        <p className="note">{r.payNote}</p>
        <Link href={href(lang, "/register")} className="btn btn--gold">{t.cta.register}</Link>
      </Section>

      <Section kicker={r.locKicker} title={r.locTitle} className="section--sand">
        <Distances lang={lang} />
        <p className="note">{r.locNote}</p>
        <Link href={href(lang, "/location")} className="textlink">{r.locLink}</Link>
      </Section>

      <CtaBand lang={lang} />
    </>
  );
}
