import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Location | Reem Island, Abu Dhabi | Modon Reem Island",
  description: "Reem Island, Abu Dhabi is the confirmed location reference. Further point-of-interest details will be added once verified.",
  alternates: { canonical: "/location" },
};

export default function Location() {
  const { location, images } = site;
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
              <Image src={images.location.src} alt={images.location.alt} fill sizes="(min-width: 900px) 40vw, 100vw" className="pl" />
            </figure>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
