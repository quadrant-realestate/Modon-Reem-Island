import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import { Section, Faq } from "@/components/Sections";
import { enquiryTypes } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact | Modon Reem Island, Abu Dhabi",
  description: "Contact Quadrant about the Modon Reem Island pre-launch.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const { contact, parent } = site;
  const hasContact = contact.phone || contact.email || contact.whatsapp;
  return (
    <>
      <PageHero kicker="Contact" title="Get in Touch" />
      <section className="section">
        <div className="container">
          <Reveal>
            <ul className="contact">
              {contact.phone && <li><span>Phone</span><a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a></li>}
              {contact.email && <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
              {contact.whatsapp && <li><span>WhatsApp</span><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>}
              {contact.website && <li><span>Website</span><a href={contact.website}>{contact.website.replace(/^https?:\/\//, "")}</a></li>}
              <li><span>Marketing by</span><a href={parent.url} target="_blank" rel="noopener noreferrer">{parent.name} · quadrant.ae</a></li>
            </ul>
            {!hasContact && (
              <p className="note">Direct contact details will be published shortly. In the meantime, please <Link href="/register">register your interest</Link>.</p>
            )}
          </Reveal>
        </div>
      </section>
      <Section kicker="How Can We Help" title="Choose Your Enquiry" className="section--sand">
        <div className="aud">
          {enquiryTypes.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.12}>
              <div className="aud__card">
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <Link href="/register" className="textlink">Register your interest</Link>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section kicker="Common Questions" title="Before You Get in Touch">
        <Faq limit={5} />
      </Section>
      <CtaBand />
    </>
  );
}
