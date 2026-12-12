"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Containers whose picture should breathe in slowly. The stylesheet does the animating; this only marks each
// container so the zoom runs while it is on screen and pauses when it is not.
const SELECTOR = [
  ".mpgrid__item",
  ".inter__item",
  ".inter__hero",
  ".gallery figure",
  ".photo",
  ".vision__frame",
  ".band",
  ".formcard__img",
  ".footer__hero",
].join(", ");

export default function SlowZoom() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-zooming", e.isIntersecting)),
      { rootMargin: "60px" },
    );
    els.forEach((el) => {
      el.classList.add("zoomable");
      // Slightly different speeds so neighbouring pictures do not move in lockstep.
      el.style.setProperty("--zd", `${(20 + Math.random() * 10).toFixed(1)}s`);
      io.observe(el);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => {
        el.classList.remove("zoomable", "is-zooming");
        el.style.removeProperty("--zd");
      });
    };
  }, [pathname]);

  return null;
}
