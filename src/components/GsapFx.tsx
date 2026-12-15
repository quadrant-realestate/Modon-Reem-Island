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
 *  7. A gold rule draws above each fact, stat and distance (structure that builds in sequence).
 *  8. Floor plans wipe in as if being drawn; the payment bar fills to show the 40/60 split.
 *  9. The header slips away when scrolling down and returns on scroll up.
 * 10. Inner-page hero pictures shift down and the heading eases up as you scroll past them.
 */
export default function GsapFx() {
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Mouse devices get the full set; touch devices skip the two most expensive effects (ticker boost, photo drift).
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      // Effects below the fold are built only once their element is within about a screen and a half, so a long page
      // does not set every scroll effect up in one go (that was a long freeze right after load).
      const ctx = gsap.context(() => {});
      const observers: IntersectionObserver[] = [];
      const whenNear = (el: Element, build: () => void) => {
        if (typeof IntersectionObserver === "undefined") { ctx.add(build); return; }
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); ctx.add(build); } }, { rootMargin: "150% 0px" });
        io.observe(el);
        observers.push(io);
      };

      // 1. Velocity-reactive ticker (mouse devices; elsewhere the plain CSS scroll keeps running)
      const track = document.querySelector<HTMLElement>(".ticker__track");
      if (track && fine) {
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
      if (fine) {
        gsap.utils.toArray<HTMLElement>(".mpgrid__item, .inter__item, .gallery figure, .photo").forEach((el) => {
          whenNear(el, () => {
            el.setAttribute("data-px", "");
            gsap.fromTo(
              el,
              { "--py": "-3%" },
              { "--py": "3%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
            );
          });
        });
      }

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
        whenNear(el, () => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          gsap.fromTo(
            split.words,
            { opacity: 0.4 },
            { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 92%", end: "bottom 66%", scrub: true } },
          );
        });
      });

      // 7. Gold rule draws above facts, stats and distances. Starts at 0 so there is no flash of the finished line.
      const ruled = gsap.utils.toArray<HTMLElement>(".keyfacts__item, .dist__item, .stats li, .unit__facts > div");
      ruled.forEach((el) => el.setAttribute("data-draw", ""));
      if (ruled.length) {
        gsap.set(ruled, { "--dl": 0 });
        ScrollTrigger.batch(ruled, {
          start: "top 92%",
          once: true,
          onEnter: (els) => gsap.to(els, { "--dl": 1, duration: 1.2, ease: "power3.out", stagger: 0.12 }),
        });
      }

      // 8a. Floor plans wipe in left to right
      gsap.utils.toArray<HTMLElement>(".unit__plan").forEach((el) => {
        whenNear(el, () => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 84%", once: true } },
          );
        });
      });

      // 8b. Payment bar: segments grow in order, then the 40/60 split reads at a glance
      const segs = gsap.utils.toArray<HTMLElement>(".paybar__seg");
      if (segs.length) {
        gsap.from(segs, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".paybar", start: "top 90%", once: true },
        });
      }

      // 9. Header hides on the way down, returns on the way up
      const header = document.querySelector<HTMLElement>(".header");
      if (header) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const hide = self.direction === 1 && self.scroll() > 260;
            gsap.to(header, {
              yPercent: hide ? -110 : 0,
              duration: 0.45,
              ease: "power3.out",
              overwrite: true,
              // A leftover transform would turn the header into the containing block for the fixed mobile menu, so drop it once shown.
              onComplete: () => { if (!hide) gsap.set(header, { clearProps: "transform" }); },
            });
          },
        });
      }

      // 10. Inner-page heroes: picture slides against the scroll, heading eases up and fades
      gsap.utils.toArray<HTMLElement>(".pagehero").forEach((hero) => {
        const media = hero.querySelector<HTMLElement>(".pagehero__media");
        const copy = hero.querySelector<HTMLElement>(".container");
        const trig = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        if (media) gsap.to(media, { yPercent: 12, ease: "none", scrollTrigger: trig });
        if (copy) gsap.to(copy, { yPercent: -14, opacity: 0.1, ease: "none", scrollTrigger: trig });
      });

      // Images load after first paint and shift the layout, so re-measure once everything is in.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const t = window.setTimeout(refresh, 1200);
      return () => {
        window.removeEventListener("load", refresh);
        window.clearTimeout(t);
        observers.forEach((io) => io.disconnect());
        ctx.revert();
        if (track) track.style.animation = "";
        if (header) gsap.set(header, { clearProps: "transform" });
        document.querySelectorAll("[data-draw]").forEach((el) => el.removeAttribute("data-draw"));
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
