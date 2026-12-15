import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, CtaBand, Words } from "@/components/PageParts";
import { Section, Faq } from "@/components/Sections";
import { getContent, type Lang } from "@/content";
import { blurFor } from "@/content/blur";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, faqPage } from "@/lib/schema";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.contact, path: "/contact", lang });
}

export default function Contact({ lang }: { lang: Lang }) {
  const { site, t, pages, meta } = getContent(lang);
  const { contact, images } = site;
  const c = t.contact;
  const m = meta.contact;

  const tiles: { label: string; node: React.ReactNode }[] = [];
  if (contact.phone) tiles.push({ label: c.phone, node: <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} dir="ltr">{contact.phone}</a> });
  if (contact.email) tiles.push({ label: c.email, node: <a href={`mailto:${contact.email}`}>{contact.email}</a> });
  if (contact.whatsapp) tiles.push({ label: c.whatsapp, node: <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{c.messageUs}</a> });
  tiles.push({ label: c.enquiries, node: <Link href="#enquire">{c.useForm}</Link> });
  if (contact.website) tiles.push({ label: c.website, node: <a href={contact.website}>{contact.website.replace(/^https?:\/\//, "")}</a> });

  return (
    <>
      <JsonLd data={graph(webPage(lang, "/contact", m.title, m.description, "ContactPage"), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.contact, path: "/contact" }]), faqPage(pages.faqs.slice(0, 5), lang))} />
      <PageHero kicker={c.kicker} title={c.title} lead={c.lead} image={images.contactHero} />

      <section className="section">
        <div className="container">
          <Reveal>
            <ul className="tiles">
              {tiles.map((x) => (
                <li key={x.label}><span>{x.label}</span>{x.node}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand" id="enquire">
        <div className="container">
          <Reveal className="formcard">
            <div className="formcard__img">
              <Image src={images.contactForm.src} alt={images.contactForm.alt} fill placeholder="blur" blurDataURL={blurFor(images.contactForm.src)} quality={75} sizes="(min-width: 900px) 1100px, 100vw" className="pl" />
              <div className="formcard__cap">
                <p className="kicker">{c.formKicker}</p>
                <h2><Words text={c.formTitle} /></h2>
              </div>
            </div>
            <div className="formcard__body">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      <Section kicker={c.helpKicker} title={c.helpTitle}>
        <div className="aud">
          {pages.enquiryTypes.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.12}>
              <div className="aud__card">
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <Link href="#enquire" className="textlink">{c.sendEnquiry}</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section kicker={c.faqKicker} title={c.faqTitle} className="section--sand">
        <Faq limit={5} lang={lang} />
      </Section>
      <CtaBand lang={lang} />
    </>
  );
}
