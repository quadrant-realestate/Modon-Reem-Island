import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { Section, Benefits, Process, Audiences, Principles, Faq } from "@/components/Sections";
import LazyVideo from "@/components/LazyVideo";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";

export const metadata: Metadata = {
  title: "The Opportunity | Equinox Residences Abu Dhabi",
  description: "Why Equinox Residences on AlMarkaz ADGM, Abu Dhabi: a branded residence from Modon with a 40/60 payment plan and handover in September 2030.",
  alternates: { canonical: "/about" },
};

const steps = ["Register your interest", "Receive the official details", "Choose and reserve your residence"];

export default function About() {
  const { intro, images, masterplan } = site;
  return (
    <>
      <PageHero kicker="The Opportunity" title={intro.heading} lead="Branded residences by Modon, set in the heart of AlMarkaz ADGM." image={images.aboutHero} />
      <section className="section">
        <div className="container intro">
          <Reveal className="wipe">
            <figure className="photo photo--wide">
              <Image src={images.intro.src} alt={images.intro.alt} fill placeholder="blur" blurDataURL={blurFor(images.intro.src)} quality={85} sizes="(min-width: 900px) 560px, 100vw" className="pl" />
            </figure>
          </Reveal>
          <Reveal className="intro__body">
            {intro.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s}><b>{String(i + 1).padStart(2, "0")}</b><span>{s}</span></li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
      <Section kicker="The Masterplan" title="Live, Work and Thrive">
        <Reveal>
          <p className="lead">14,000+ homes, 2,000+ headquarters, 3 healthcare facilities and 5 schools and early learning centres, designed as one community.</p>
          <StillGrid items={masterplan.pages.about} />
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>
      <Section kicker="AlMarkaz ADGM" title="What Next Looks Like" className="section--dark">
        <Reveal>
          <div className="mpfeature">
            <div className="mpfeature__text">
              <p className="lead">A short film of AlMarkaz ADGM, the district Equinox Residences call home.</p>
              <ul className="mpfeature__points">
                <li>1.3 million sqm of waterfront district</li>
                <li>2,000+ headquarters and 40,000+ employees</li>
                <li>AlMarkaz railway station and a 70-berth marina</li>
              </ul>
              <Link href="/residences" className="btn btn--gold">VIEW THE RESIDENCES</Link>
            </div>
            <figure className="mpvideo">
              <LazyVideo src={masterplan.video.src} poster={masterplan.video.poster} />
              <figcaption>{masterplan.video.caption}</figcaption>
            </figure>
          </div>
        </Reveal>
      </Section>
      <Section kicker="Why Register" title="What Registering Gives You" className="section--sand">
        <Benefits />
      </Section>
      <Section kicker="Who It Is For" title="Buyers and Investors">
        <Audiences />
      </Section>
      <Section kicker="How It Works" title="From Interest to Handover" className="section--dark">
        <Process />
      </Section>
      <Section kicker="Our Approach" title="Clear, Official Information" className="section--sand">
        <Principles />
      </Section>
      <div id="faq">
        <Section kicker="Common Questions" title="Frequently Asked Questions">
          <Faq />
        </Section>
      </div>
      <CtaBand />
    </>
  );
}
