import Link from "next/link";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { PageHero, CtaBand } from "@/components/PageParts";
import { Section } from "@/components/Sections";
import { getContent, href, type Lang } from "@/content";
import { articles, labels, type ArticleKey } from "@/content/articles";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage, article } from "@/lib/schema";

export function metadata(lang: Lang, key: ArticleKey) {
  const a = articles[lang][key];
  return pageMeta({ ...a.meta, path: a.path, lang });
}

/** Long-form page: a hero, headed text blocks, a short FAQ and links to related pages. */
export default function ArticlePage({ lang, k }: { lang: Lang; k: ArticleKey }) {
  const { t } = getContent(lang);
  const a = articles[lang][k];
  const l = labels[lang];
  return (
    <>
      <JsonLd
        data={graph(
          webPage(lang, a.path, a.meta.title, a.meta.description),
          ...(k === "soldOut" ? [article(lang, a.path, a.title, a.meta.description, a.published, a.modified)] : []),
          breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: a.kicker.split(" · ")[0], path: a.path }]),
          faqPage(a.faqs, lang),
        )}
      />
      <PageHero kicker={a.kicker} title={a.title} lead={a.lead} />
      <section className="section">
        <div className="container article">
          {a.blocks.map((b) => (
            <Reveal key={b.h}>
              <h2 className="article__h">{b.h}</h2>
              {b.p?.map((para) => <p key={para}>{para}</p>)}
              {b.list && <ul className="article__list">{b.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </Reveal>
          ))}
          <Reveal>
            <p className="note">{l.updated}: {l.date(a.modified)}. {l.source}</p>
          </Reveal>
        </div>
      </section>
      <Section kicker={l.faqKicker} title={l.faqTitle}>
        <div className="faq">
          {a.faqs.map((f) => (
            <Reveal key={f.q}>
              <details>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="note article__related">
            <strong>{l.related}:</strong>{" "}
            {l.relatedLinks.filter((r) => r.path !== a.path).map((r, i) => (
              <span key={r.path}>{i > 0 && " · "}<Link href={href(lang, r.path)} className="textlink">{r.text}</Link></span>
            ))}
          </p>
        </Reveal>
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
