import type { Metadata } from "next";
import Link from "next/link";
import LeadEvent from "@/components/LeadEvent";
import { PageHero } from "@/components/PageParts";
import { getContent, href, type Lang } from "@/content";

export function metadata(lang: Lang): Metadata {
  return { title: getContent(lang).meta.thanks.title, robots: { index: false, follow: false } };
}

export default function ThankYou({ lang }: { lang: Lang }) {
  const { t } = getContent(lang);
  const k = t.thanks;
  return (
    <>
      <LeadEvent />
      <PageHero kicker={k.kicker} title={k.title} lead={k.lead} />
      <section className="section">
        <div className="container thanks__mark">
          <svg className="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="M14 27l8 8 16-17" /></svg>
        </div>
        <div className="container thanks">
          <Link href={href(lang, "/")} className="btn btn--ghost">{k.home}</Link>
          <Link href={href(lang, "/gallery")} className="btn btn--ghost">{k.gallery}</Link>
        </div>
      </section>
    </>
  );
}
