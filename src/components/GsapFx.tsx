"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide GSAP motion. Runs only in the browser, is scoped to document.body, and is fully reverted when the page
 * changes or when the user prefers reduced motion. Effects:
 *  1. Ticker banner speeds up (and reverses) with scroll velocity.
 *  2. Photographs drift slowly against the scroll (CSS variable --py, so hover zoom still works).
 *  3. Gold and outline buttons are gently magnetic on devices with a mouse.
 *  4. The home hero copy eases up and fades as you scroll away from it.
 *  5. Payment plan rows slide in one after another.
 *  6. Key paragraphs light up word by word as they scroll through the screen.
 */
export default function GsapFx() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Velocity-reactive ticker
      const track = document.querySelector<HTMLElement>(".ticker__track");
      if (track) {
        track.style.animation = "none";
        const loop = gsap.to(track, { xPercent: -50, ease: "none", duration: 34, repeat: -1 });
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const boost = gsap.utils.clamp(0, 8, Math.abs(self.getVelocity()) / 250);
            gsap.to(loop, {
              timeScale: self.direction * (1 + boost),
              duration: 0.2,
              overwrite: true,
              onComplete: () => { gsap.to(loop, { timeScale: self.direction, duration: 0.9 }); },
            });
          },
        });
      }

      // 2. Photo drift: animates --py, which the stylesheet turns into a translate on the image.
      gsap.utils.toArray<HTMLElement>(".mpgrid__item, .inter__item, .gallery figure, .photo").forEach((el) => {
        el.setAttribute("data-px", "");
        gsap.fromTo(
          el,
          { "--py": "-3%" },
          { "--py": "3%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      // 4. Home hero copy eases away on scroll
      const heroCopy = document.querySelector<HTMLElement>(".hero__content");
      if (heroCopy) {
        gsap.to(heroCopy, {
          yPercent: -10,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
      }

      // 5. Payment plan rows
      const rows = gsap.utils.toArray<HTMLElement>(".pay tbody tr");
      if (rows.length) {
        gsap.from(rows, {
          autoAlpha: 0,
          x: -28,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".pay table", start: "top 82%", once: true },
        });
      }

      // 6. Word-by-word text reveal tied to scroll
      gsap.utils.toArray<HTMLElement>(".sec-head .lead, .home-intro .lead").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.4 },
          { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 92%", end: "bottom 66%", scrub: true } },
        );
      });

      // Images load after first paint and shift the layout, so re-measure once everything is in.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const t = window.setTimeout(refresh, 1200);
      return () => {
        window.removeEventListener("load", refresh);
        window.clearTimeout(t);
        if (track) track.style.animation = "";
        document.querySelectorAll("[data-px]").forEach((el) => el.removeAttribute("data-px"));
      };
    });

    // 3. Magnetic buttons (mouse devices only, and only when motion is allowed)
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const cleanups: Array<() => void> = [];
      document.querySelectorAll<HTMLElement>(".btn--gold:not(.btn--sm), .btn--outline").forEach((btn) => {
        const move = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const y = (e.clientY - (r.top + r.height / 2)) * 0.32;
          gsap.to(btn, { "--mx": `${x}px`, "--my": `${y}px`, duration: 0.4, ease: "power3.out", overwrite: "auto" });
        };
        const leave = () => gsap.to(btn, { "--mx": "0px", "--my": "0px", duration: 0.9, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
        btn.addEventListener("pointermove", move);
        btn.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", move);
          btn.removeEventListener("pointerleave", leave);
          gsap.set(btn, { clearProps: "--mx,--my" });
        });
      });
      return () => cleanups.forEach((fn) => fn());
    });

    return () => mm.revert();
  }, [pathname]);

  return null;
}
