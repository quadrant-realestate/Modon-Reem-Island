"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getContent, langOf } from "@/content";
import Reveal from "./Reveal";
import { Words } from "./PageParts";
import { blurFor } from "@/content/blur";

type Item = { src: string; alt: string; caption?: string; wide?: boolean; tall?: boolean };
type Group = { title: string; text: string; items: Item[] };

/** Gallery grid where every image opens full-screen, with arrows, swipe-free keyboard control and a counter. */
export default function LightboxGallery({ groups }: { groups: Group[] }) {
  const { t } = getContent(langOf(usePathname()));
  const flat = groups.flatMap((g) => g.items);
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + flat.length) % flat.length)), [flat.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  let n = 0;
  const current = open === null ? null : flat[open];

  return (
    <>
      {groups.map((g) => (
        <div className="ggroup" key={g.title}>
          <Reveal className="ggroup__head">
            <h2><Words text={g.title} /></h2>
            <p>{g.text}</p>
          </Reveal>
          <div className="gallery">
            {g.items.map((it, i) => {
              const idx = n++;
              return (
                <Reveal key={it.src} className={`wipe gallery__item ${it.wide ? "gallery__item--wide" : ""}`} delay={it.wide ? 0 : (i % 3) * 0.12}>
                  <figure className={it.tall ? "is-tall" : ""}>
                    <button type="button" className="gallery__open" onClick={() => setOpen(idx)} aria-label={`${t.gallery.viewLarger}: ${it.alt}`}>
                      <Image src={it.src} alt={it.alt} fill placeholder="blur" blurDataURL={blurFor(it.src)} quality={75} sizes={it.wide ? "(min-width: 1200px) 1180px, 100vw" : "(min-width: 1200px) 390px, (min-width: 700px) 33vw, 100vw"} className="pl" />
                      <span className="gallery__zoom" aria-hidden="true">+</span>
                    </button>
                    {it.caption && <figcaption>{it.caption}</figcaption>}
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      ))}

      {current && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={t.gallery.viewer} onClick={() => setOpen(null)}>
          <div className="lb__stage" onClick={(e) => e.stopPropagation()}>
            <Image key={current.src} src={current.src} alt={current.alt} fill quality={90} sizes="100vw" priority className="lb__img" />
          </div>
          <p className="lb__cap" onClick={(e) => e.stopPropagation()}>{current.alt}<span>{(open ?? 0) + 1} / {flat.length}</span></p>
          <button type="button" className="lb__close" onClick={() => setOpen(null)} aria-label={t.gallery.close}>×</button>
          <button type="button" className="lb__nav lb__nav--prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={t.gallery.prev}>←</button>
          <button type="button" className="lb__nav lb__nav--next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={t.gallery.next}>→</button>
        </div>
      )}
    </>
  );
}
