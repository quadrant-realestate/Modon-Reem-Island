import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageParts";
import { getContent, type Lang } from "@/content";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage } from "@/lib/schema";
import { Section, Benefits, Process, Faq } from "@/components/Sections";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.register, path: "/register", lang });
}

export default function Register({ lang }: { lang: Lang }) {
  const { site, t, pages, meta } = getContent(lang);
  const r = t.register;
  const m = meta.register;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/register", m.title, m.description), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.register, path: "/register" }]), faqPage(pages.faqs.slice(0, 5), lang))} />
      <PageHero kicker={r.kicker} title={r.title} lead={r.lead} image={site.images.registerHero} />
      <section className="section section--sand">
        <div className="container">
          <Reveal className="register__form register__form--center">
            <div className="form-head">
              <h2>{r.formTitle}</h2>
              <p>{r.formLead}</p>
            </div>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
      <Section kicker={r.receiveKicker} title={r.receiveTitle}>
        <Benefits lang={lang} />
      </Section>
      <Section kicker={r.nextKicker} title={r.nextTitle} className="section--dark">
        <Process lang={lang} />
      </Section>
      <Section kicker={r.faqKicker} title={r.faqTitle} className="section--sand">
        <Faq limit={5} lang={lang} />
      </Section>
    </>
  );
}
