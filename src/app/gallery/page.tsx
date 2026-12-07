import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { PageHero, CtaBand, Words } from "@/components/PageParts";
import { site } from "@/content/site";
import { blurFor } from "@/content/blur";
import { galleryGroups } from "@/content/pages";

export const metadata: Metadata = {
  title: "Gallery | Modon Reem Island, Abu Dhabi",
  description: "Illustrative architectural imagery from Abu Dhabi and Dubai. Official project visuals will be published when released.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  const { images } = site;
  return (
    <>
      <PageHero kicker="Gallery" title="Visual Inspiration" lead={images.galleryNote} image={images.galleryHero} />
      <section className="section section--dark">
        <div className="container">
          <Reveal className="sec-head sec-head--wide">
            <p className="lead">
              A curated look at the architecture, waterfronts and interiors that define contemporary living in the UAE.
              These images set the mood only. They are not official renders of the project, which will be shown here once released.
            </p>
          </Reveal>
          {galleryGroups.map((g) => (
            <div className="ggroup" key={g.title}>
              <Reveal className="ggroup__head">
                <h2><Words text={g.title} /></h2>
                <p>{g.text}</p>
              </Reveal>
              <div className="gallery">
                {images.gallery.slice(g.from, g.to).map((it, i) => (
                  <Reveal key={it.src + (it.caption ?? "")} className={`wipe gallery__item ${it.wide ? "gallery__item--wide" : ""}`} delay={it.wide ? 0 : (i % 3) * 0.12}>
                    <figure className={it.tall ? "is-tall" : ""}>
                      <Image src={it.src} alt={it.alt} fill placeholder="blur" blurDataURL={blurFor(it.src)} quality={70} sizes="(min-width: 900px) 70vw, 100vw" className="pl" />
                      {it.caption && <figcaption>{it.caption}</figcaption>}
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
