"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { blurFor } from "@/content/blur";

type Slide = { src: string; alt: string };

const HOLD_MS = 6500;

/**
 * Home hero: a slow crossfading slideshow of official Equinox renders. Each slide drifts and zooms for as long as it
 * is on screen. The first slide is the one painted first (priority); the rest load as needed. With "reduce motion" on,
 * or while the tab is hidden, it does not advance.
 */
export default function HeroSlides({ slides }: { slides: Slide[] }) {
  const [on, setOn] = useState(0);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setOn((i) => (i + 1) % slides.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <div className="hslides" aria-label="Equinox Residences renders" role="group">
      {slides.map((s, i) => (
        <div key={s.src} className={`hslide ${i === on ? "is-on" : ""}`} aria-hidden={i !== on}>
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            quality={85}
            sizes="100vw"
            placeholder="blur"
            blurDataURL={blurFor(s.src)}
            className="hslide__img"
          />
        </div>
      ))}
      <div className="hslides__dots" aria-hidden="true">
        {slides.map((s, i) => (
          <i key={s.src} className={i === on ? "is-on" : ""} />
        ))}
      </div>
    </div>
  );
}
