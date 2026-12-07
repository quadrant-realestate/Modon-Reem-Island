import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, CtaBand, Words } from "@/components/PageParts";
import { Section, Faq } from "@/components/Sections";
import { enquiryTypes } from "@/content/pages";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";

export const metadata: Metadata = {
  title: "Contact | Modon Reem Island, Abu Dhabi",
  description: "Contact Quadrant about the Modon Reem Island pre-launch. Send an enquiry as a buyer or investor.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const { contact, parent, images } = site;

  const tiles: { label: string; node: React.ReactNode }[] = [];
  if (contact.phone) tiles.push({ label: "Phone", node: <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a> });
  if (contact.email) tiles.push({ label: "Email", node: <a href={`mailto:${contact.email}`}>{contact.email}</a> });
  if (contact.whatsapp) tiles.push({ label: "WhatsApp", node: <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">Message us</a> });
  tiles.push({ label: "Enquiries", node: <Link href="#enquire">Use the form below</Link> });
  if (contact.website) tiles.push({ label: "Website", node: <a href={contact.website}>{contact.website.replace(/^https?:\/\//, "")}</a> });
  tiles.push({ label: "Marketing by", node: <a href={parent.url} target="_blank" rel="noopener noreferrer">quadrant.ae</a> });

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Get in Touch"
        lead="Tell us whether you are a buyer or an investor and we will keep you informed as verified information becomes available."
        image={images.contactHero}
      />

      <section className="section">
        <div className="container">
          <Reveal>
            <ul className="tiles">
              {tiles.map((t) => (
                <li key={t.label}><span>{t.label}</span>{t.node}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand" id="enquire">
        <div className="container">
          <Reveal className="formcard">
            <div className="formcard__img">
              <Image src={images.contactForm.src} alt={images.contactForm.alt} fill placeholder="blur" blurDataURL={blurFor(images.contactForm.src)} quality={70} sizes="(min-width: 900px) 1100px, 100vw" className="pl" />
              <div className="formcard__cap">
                <p className="kicker">Pre-Launch Enquiries</p>
                <h2><Words text="Send Us an Enquiry" /></h2>
              </div>
            </div>
            <div className="formcard__body">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>
      </section>

      <Section kicker="How Can We Help" title="Choose Your Enquiry">
        <div className="aud">
          {enquiryTypes.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.12}>
              <div className="aud__card">
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <Link href="#enquire" className="textlink">Send an enquiry</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section kicker="Common Questions" title="Before You Get in Touch" className="section--sand">
        <Faq limit={5} />
      </Section>
      <CtaBand />
    </>
  );
}
