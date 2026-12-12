import Reveal from "@/components/Reveal";
import { PageHero, CtaBand } from "@/components/PageParts";
import LightboxGallery from "@/components/LightboxGallery";
import { getContent, type Lang } from "@/content";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { graph, webPage, breadcrumb, imageGallery } from "@/lib/schema";

export function metadata(lang: Lang) {
  return pageMeta({ ...getContent(lang).meta.gallery, path: "/gallery", lang });
}

export default function Gallery({ lang }: { lang: Lang }) {
  const { site, t, pages, meta } = getContent(lang);
  const { images } = site;
  const m = meta.gallery;
  return (
    <>
      <JsonLd data={graph(webPage(lang, "/gallery", m.title, m.description, "CollectionPage"), breadcrumb(lang, [{ name: t.nav.home, path: "/" }, { name: t.nav.gallery, path: "/gallery" }]), imageGallery(lang, images.gallery))} />
      <PageHero kicker={t.gallery.kicker} title={t.gallery.title} lead={images.galleryNote} image={images.galleryHero} />
      <section className="section section--dark">
        <div className="container">
          <Reveal className="sec-head sec-head--wide">
            <p className="lead">{t.gallery.intro}</p>
          </Reveal>
          <LightboxGallery groups={pages.galleryGroups.map((g) => ({ title: g.title, text: g.text, items: images.gallery.slice(g.from, g.to) }))} />
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}
