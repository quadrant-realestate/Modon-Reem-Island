import Link from "next/link";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { PageHero, CtaBand } from "@/components/PageParts";
import { Section, Faq } from "@/components/Sections";
import { getContent, href, type Lang } from "@/content";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage } from "@/lib/schema";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.faq, path: "/faq", lang });
}

export default function FaqPage({ lang }: { lang: Lang }) {
  const { t, pages, meta } = getContent(lang);
  const f = t.faqPage;
  const m = meta.faq;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/faq", m.title, m.description), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.faq, path: "/faq" }]), faqPage(pages.faqs, lang))} />
      <PageHero kicker={f.kicker} title={f.title} lead={f.lead} />
      <Section kicker={f.sectionKicker} title={f.sectionTitle}>
        <Faq lang={lang} />
        <Reveal>
          <p className="note">
            {f.see} <Link href={href(lang, "/residences")} className="textlink">{f.residencesLink}</Link>{lang === "ar" ? "،" : ","} {f.theLocation}{" "}
            <Link href={href(lang, "/location")} className="textlink">{f.locationLink}</Link>{lang === "ar" ? "،" : ","} {f.or}{" "}
            <Link href={href(lang, "/register")} className="textlink">{f.registerLink}</Link>. {f.note}
          </p>
        </Reveal>
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
