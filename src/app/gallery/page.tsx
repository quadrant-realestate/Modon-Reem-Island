import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery | Modon Reem Island, Abu Dhabi",
  description: "Illustrative architectural imagery from Abu Dhabi and Dubai. Official project visuals will be published when released.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  const { images } = site;
  return (
    <>
      <PageHero kicker="Gallery" title="Visual Inspiration" lead={images.galleryNote} />
      <section className="section section--dark">
        <div className="container">
          <div className="gallery">
            {images.gallery.map((g) => (
              <Reveal key={g.src + (g.caption ?? "")} className={`gallery__item ${g.wide ? "gallery__item--wide" : ""}`}>
                <figure className={g.tall ? "is-tall" : ""}>
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 900px) 70vw, 100vw" className="pl" />
                  {g.caption && <figcaption>{g.caption}</figcaption>}
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
