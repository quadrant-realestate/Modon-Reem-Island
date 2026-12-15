"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getContent, langOf } from "@/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { blurFor } from "@/content/blur";

gsap.registerPlugin(ScrollTrigger, SplitText);
// Phones resize the viewport as the address bar slides away; without this the pin would recalculate and jump.
ScrollTrigger.config({ ignoreMobileResize: true });

type Item = { title: string; text: string; img: string };

/**
 * Amenity showcase. On every screen size (with motion allowed) the section pins in place and the slides glide sideways
 * one by one as the visitor scrolls down (ScrollTrigger, snapping to each slide); the page carries on once the last slide
 * is reached. With "reduce motion" on, it is a normal swipeable carousel (touch, mouse drag, arrow keys, buttons).
 */
export default function AmenityShowcase({ items }: { items: Item[] }) {
  const { t } = getContent(langOf(usePathname()));
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const drag = useRef({ down: false, x: 0, left: 0 });
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  const go = useCallback((i: number) => {
    const n = items.length;
    const target = Math.max(0, Math.min(n - 1, i));
    const st = trigger.current;
    if (st) {
      // Pinned mode: move the page scroll to the matching point of the pinned range.
      window.scrollTo({ top: st.start + (target / (n - 1)) * (st.end - st.start), behavior: "smooth" });
      return;
    }
    const t = track.current;
    const el = t?.children[target] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - (t.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [items.length]);

  useEffect(() => {
    const el = root.current;
    const t = track.current;
    if (!el || !t) return;
    const n = items.length;
    const mm = gsap.matchMedia();

    // Scroll-driven, pinned, one slide at a time (all screen sizes).
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      const slides = Array.from(t.children) as HTMLElement[];
      const padLeft = () => parseFloat(getComputedStyle(t).paddingLeft) || 0;
      const shift = () => slides[n - 1].offsetLeft - padLeft();
      // A little more scrolling per slide on phones, where a thumb flick covers less ground than a mouse wheel.
      const perSlide = () => Math.round(window.innerHeight * (window.innerWidth < 700 ? 0.5 : 0.38));

      // Written animation: titles build letter by letter, descriptions rise line by line, the ghost number fades up.
      const caps = slides.map((s) => ({
        h: s.querySelector("h3") as HTMLElement,
        p: s.querySelector("figcaption p") as HTMLElement,
        no: s.querySelector(".show__no") as HTMLElement,
      }));
      const splits = caps.map((c) => ({
        h: SplitText.create(c.h, { type: "chars", mask: "chars" }),
        p: SplitText.create(c.p, { type: "lines", mask: "lines" }),
      }));
      const hidden = (i: number) => [...splits[i].h.chars, ...splits[i].p.lines];
      slides.forEach((_, i) => {
        gsap.set(hidden(i), { yPercent: 115 });
        gsap.set(caps[i].no, { opacity: 0 });
      });
      const show = (i: number) => {
        gsap.fromTo(splits[i].h.chars, { yPercent: 115, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 0.9, ease: "power4.out", stagger: 0.035, overwrite: true });
        gsap.fromTo(splits[i].p.lines, { yPercent: 115 }, { yPercent: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 0.25, overwrite: true });
        gsap.fromTo(caps[i].no, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: "power3.out", overwrite: true });
      };
      const hide = (i: number) => {
        gsap.to(hidden(i), { yPercent: 115, duration: 0.3, ease: "power2.in", overwrite: true });
        gsap.to(caps[i].no, { opacity: 0, duration: 0.3, overwrite: true });
      };
      let current = -1;
      const setCurrent = (i: number) => {
        if (i === current) return;
        if (current >= 0) hide(current);
        current = i;
        show(i);
        setActive(i);
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          // Centre the pinned block in the screen, but never tuck it under the fixed header.
          start: () => `top ${Math.round(Math.max(88, (window.innerHeight - el.offsetHeight) / 2))}px`,
          end: () => "+=" + perSlide() * (n - 1),
          pin: true,
          pinSpacing: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: { snapTo: 1 / (n - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.05, ease: "power2.inOut" },
          onUpdate: (self) => setCurrent(Math.round(self.progress * (n - 1))),
        },
      });
      tl.to(t, { x: () => -shift(), duration: 1 }, 0);
      // Each picture glides a little inside its own frame while its slide passes (a parallax inside the image).
      slides.forEach((s, i) => {
        const img = s.querySelector("img");
        if (!img) return;
        const from = Math.max(0, (i - 1) / (n - 1));
        const to = Math.min(1, (i + 1) / (n - 1));
        tl.fromTo(img, { "--ix": i === 0 ? "0%" : "6%" }, { "--ix": i === n - 1 ? "0%" : "-6%", ease: "none", duration: to - from }, from);
      });
      setCurrent(0);
      trigger.current = tl.scrollTrigger ?? null;

      return () => {
        trigger.current = null;
        setPinned(false);
        setActive(0);
      };
    });

    // Reduced motion: native carousel, active slide tracked from what is centred.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
          }
        },
        { root: t, threshold: 0.6 },
      );
      Array.from(t.children).forEach((c) => io.observe(c));
      return () => io.disconnect();
    });

    return () => mm.revert();
  }, [items.length]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  // Mouse drag in the fallback carousel only (touch uses native scrolling).
  const onDown = (e: React.PointerEvent) => {
    if (pinned || e.pointerType !== "mouse" || !track.current) return;
    drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft };
    track.current.classList.add("is-dragging");
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !track.current) return;
    track.current.scrollLeft = d.left - (e.clientX - d.x);
  };
  const onUp = () => {
    if (!drag.current.down || !track.current) return;
    drag.current.down = false;
    track.current.classList.remove("is-dragging");
    go(active);
  };

  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <div ref={root} className={`show ${pinned ? "is-pinned" : ""}`} role="region" aria-roledescription="carousel" aria-label={t.residences.amenAria}>
      <div
        ref={track}
        className="show__track"
        tabIndex={0}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        {items.map((a, i) => (
          <figure key={a.title} data-i={i} className={`show__slide ${i === active ? "is-active" : ""}`} aria-label={t.residences.slideAria(i + 1, items.length, a.title)}>
            <Image src={a.img} alt={a.title} fill quality={75} sizes="(min-width: 1000px) 980px, 90vw" placeholder="blur" blurDataURL={blurFor(a.img)} draggable={false} />
            <div className="show__shade" />
            <span className="show__no" aria-hidden="true">{pad(i)}</span>
            <figcaption>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="show__bar">
        <div className="show__count" aria-live="polite"><b>{pad(active)}</b> / {pad(items.length - 1)}</div>
        <div className="show__progress" aria-hidden="true"><i style={{ transform: `scaleX(${(active + 1) / items.length})` }} /></div>
        <div className="show__btns">
          <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label={t.residences.prevAmen}>{t.arrow === "←" ? "→" : "←"}</button>
          <button type="button" onClick={() => go(active + 1)} disabled={active === items.length - 1} aria-label={t.residences.nextAmen}>{t.arrow === "←" ? "←" : "→"}</button>
        </div>
      </div>
    </div>
  );
}
