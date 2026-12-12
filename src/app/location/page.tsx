import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSound from "@/components/HeroSound";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";
import { Section, Faq } from "@/components/Sections";
import { Distances } from "@/components/Residences";
import CountUp from "@/components/CountUp";
import LazyVideo from "@/components/LazyVideo";

export const metadata: Metadata = {
  title: "Location | AlMarkaz ADGM, Abu Dhabi | Equinox Residences",
  description: "Equinox Residences at AlMarkaz ADGM, Abu Dhabi: 3 minutes to The Galleria, 5 minutes to Louvre Abu Dhabi, 25 minutes to Zayed International Airport.",
  alternates: { canonical: "/location" },
};

export default function Location() {
  const { location, images, masterplan } = site;
  return (
    <>
      <PageHero kicker="Location" title={location.heading} image={images.locationHero} />
      <section className="section">
        <div className="container location">
          <Reveal>
            {location.body.map((p) => <p key={p} className="lead">{p}</p>)}
            <dl className="facts">
              {location.points.map((p) => (
                <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>
              ))}
            </dl>
          </Reveal>
          <Reveal className="wipe">
            <figure className="photo photo--wide">
              <Image src={images.location.src} alt={images.location.alt} fill placeholder="blur" blurDataURL={blurFor(images.location.src)} quality={85} sizes="(min-width: 900px) 40vw, 100vw" className="pl" />
            </figure>
          </Reveal>
        </div>
      </section>
      <Section kicker={masterplan.kicker} title={masterplan.title}>
        <Reveal>
          <p className="lead">{masterplan.lead}</p>
          <StillGrid items={masterplan.pages.location} cols={2} />
          <div className="mpfeature">
            <div className="mpfeature__text">
              <p className="kicker">{masterplan.modelVideo.kicker}</p>
              <h3>{masterplan.modelVideo.title}</h3>
              <p className="lead">{masterplan.modelVideo.text}</p>
              <ul className="mpfeature__points">
                {masterplan.modelVideo.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <Link href="/register" className="btn btn--gold">REGISTER YOUR INTEREST</Link>
            </div>
            <figure className="mpvideo">
              <LazyVideo src={masterplan.modelVideo.src} poster={masterplan.modelVideo.poster} />
              <HeroSound selector=".mpvideo video" className="mpvideo__sound" />
              <figcaption>{masterplan.modelVideo.caption}</figcaption>
            </figure>
          </div>
          <ul className="stats">
            {masterplan.stats.map((s) => (
              <li key={s.label}><b><CountUp value={s.value} /></b><span>{s.label}</span></li>
            ))}
          </ul>
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>
      <Section kicker="On the Map" title="AlMarkaz ADGM, Abu Dhabi" className="section--sand">
        <Reveal className="mapbox">
          <iframe
            title="Map of the AlMarkaz ADGM area, Abu Dhabi"
            src="https://www.openstreetmap.org/export/embed.html?bbox=54.375%2C24.47%2C54.435%2C24.525&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </Reveal>
        <p className="note">Map shows the approximate area around AlMarkaz ADGM. It does not mark the exact project site.</p>
      </Section>
      <Section kicker="Getting Around" title="Minutes from Everything">
        <Distances />
        <p className="note">Travel times are approximate and taken from the Modon fact sheet.</p>
      </Section>
      <Section kicker="Common Questions" title="Good to Know" className="section--sand">
        <Faq limit={4} />
      </Section>
      <CtaBand />
    </>
  );
}
