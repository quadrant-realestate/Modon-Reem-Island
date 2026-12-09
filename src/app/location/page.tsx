import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSound from "@/components/HeroSound";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, StillGrid } from "@/components/PageParts";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";
import { Section, Faq } from "@/components/Sections";
import { pendingLocation } from "@/content/pages";

export const metadata: Metadata = {
  title: "Location | Reem Island, Abu Dhabi | Modon Reem Island",
  description: "Reem Island, Abu Dhabi is the confirmed location reference. Further point-of-interest details will be added once verified.",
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
              <Image src={images.location.src} alt={images.location.alt} fill placeholder="blur" blurDataURL={blurFor(images.location.src)} quality={70} sizes="(min-width: 900px) 40vw, 100vw" className="pl" />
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
              <video autoPlay muted loop playsInline preload="auto" poster={masterplan.modelVideo.poster}>
                <source src={masterplan.modelVideo.src} type="video/mp4" />
              </video>
              <HeroSound selector=".mpvideo video" className="mpvideo__sound" />
              <figcaption>{masterplan.modelVideo.caption}</figcaption>
            </figure>
          </div>
          <ul className="stats">
            {masterplan.stats.map((s) => (
              <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
            ))}
          </ul>
          <p className="note">{masterplan.note}</p>
        </Reveal>
      </Section>
      <Section kicker="On the Map" title="Reem Island, Abu Dhabi" className="section--sand">
        <Reveal className="mapbox">
          <iframe
            title="Map of Reem Island, Abu Dhabi"
            src="https://www.openstreetmap.org/export/embed.html?bbox=54.375%2C24.47%2C54.435%2C24.525&layer=mapnik"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </Reveal>
        <p className="note">Map shows the approximate area of Reem Island only. It does not indicate the project site.</p>
      </Section>
      <Section kicker="Coming Soon" title="Location Details to Be Confirmed">
        <Reveal>
          <p className="lead">We will add the following once they have been verified, so that everything you read here is accurate.</p>
          <ul className="checklist">
            {pendingLocation.map((p) => <li key={p}><span aria-hidden="true">○</span>{p}</li>)}
          </ul>
        </Reveal>
      </Section>
      <Section kicker="Common Questions" title="Good to Know" className="section--sand">
        <Faq limit={4} />
      </Section>
      <CtaBand />
    </>
  );
}
