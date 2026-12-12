import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import { Section } from "@/components/Sections";
import { KeyFacts, Typologies, Interiors, PaymentPlan, Distances } from "@/components/Residences";
import AmenityShowcase from "@/components/AmenityShowcase";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "The Residences | Equinox Residences Abu Dhabi | From AED 3.1M",
  description:
    "Meridian 1 bedroom from AED 3.1M, Solstice and Aurora 2 bedrooms from AED 4.9M. 40/60 payment plan, handover September 2030. Equinox Residences on AlMarkaz ADGM, Abu Dhabi.",
  alternates: { canonical: "/residences" },
};

export default function Residences() {
  const { equinox, images } = site;
  return (
    <>
      <PageHero kicker={equinox.kicker} title={equinox.tagline} lead={equinox.lead} image={images.residencesHero} />

      <section className="section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="kicker">At a Glance</p>
            <p className="lead">{site.intro.paragraphs[0]}</p>
          </Reveal>
          <KeyFacts />
        </div>
      </section>

      <Section kicker="Interiors" title="Designed for Living Without Compromise">
        <Interiors />
      </Section>

      <Section kicker="Typologies" title="Meridian, Solstice and Aurora" className="section--sand">
        <Typologies />
        <p className="note">{equinox.note}</p>
      </Section>

      <section className="section section--dark show-section">
        <div className="container">
          <Reveal className="sec-head">
            <p className="kicker">Amenities and Services</p>
            <h2>Thoughtfully Curated, Exclusively Yours</h2>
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

      <Section kicker="Payment Plan" title="40 / 60 Payment Plan">
        <PaymentPlan />
        <p className="note">Prices, availability and the payment plan are subject to confirmation at reservation.</p>
        <Link href="/register" className="btn btn--gold">REGISTER YOUR INTEREST</Link>
      </Section>

      <Section kicker="Location" title="Minutes from Everything" className="section--sand">
        <Distances />
        <p className="note">Travel times are approximate and taken from the Modon fact sheet.</p>
        <Link href="/location" className="textlink">Explore the location</Link>
      </Section>

      <CtaBand />
    </>
  );
}
