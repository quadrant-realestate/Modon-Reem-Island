import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { Section, Benefits, Process, Audiences, Principles, Faq } from "@/components/Sections";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";

export const metadata: Metadata = {
  title: "The Opportunity | Modon Reem Island, Abu Dhabi",
  description: "Why buyers and investors are watching Reem Island, Abu Dhabi, and how to receive verified pre-launch updates.",
  alternates: { canonical: "/about" },
};

const steps = ["Register your interest", "Receive verified updates", "Hear launch news first"];

export default function About() {
  const { intro, images, masterplan } = site;
  return (
    <>
      <PageHero kicker="The Opportunity" title={intro.heading} lead="Verified information only, shared the moment it is released." image={images.aboutHero} />
      <section className="section">
        <div className="container intro">
          <Reveal className="wipe">
            <figure className="photo photo--tall">
              <Image src={images.intro.src} alt={images.intro.alt} fill placeholder="blur" blurDataURL={blurFor(images.intro.src)} quality={70} sizes="(min-width: 900px) 40vw, 100vw" className="pl" />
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
      <Section kicker="Why Register" title="What Registering Gives You" className="section--sand">
        <Benefits />
      </Section>
      <Section kicker="Who It Is For" title="Buyers and Investors">
        <Audiences />
      </Section>
      <Section kicker="How It Works" title="From Interest to Launch" className="section--dark">
        <Process />
      </Section>
      <Section kicker="Our Approach" title="Verified Information Only" className="section--sand">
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
