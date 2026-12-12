import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import LightboxGallery from "@/components/LightboxGallery";
import { site } from "@/content/site";
import { galleryGroups } from "@/content/pages";

export const metadata: Metadata = {
  title: "Gallery | Equinox Residences Abu Dhabi",
  description: "Official renders of Equinox Residences Abu Dhabi: the tower, residence interiors, wellness amenities and the sky terrace pool.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  const { images } = site;
  return (
    <>
      <PageHero kicker="Gallery" title="The Equinox Residences" lead={images.galleryNote} image={images.galleryHero} />
      <section className="section section--dark">
        <div className="container">
          <Reveal className="sec-head sec-head--wide">
            <p className="lead">
              Official renders of Equinox Residences Abu Dhabi, from the tower on AlMarkaz ADGM to the interiors and
              the resident-only wellness amenities. Imagery is illustrative and subject to change.
            </p>
          </Reveal>
          <LightboxGallery groups={galleryGroups.map((g) => ({ title: g.title, text: g.text, items: images.gallery.slice(g.from, g.to) }))} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
