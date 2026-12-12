"use client";

import { useLayoutEffect, useRef } from "react";

// True once the entrance has played in this page load. Client-side navigation back to Home skips it,
// so the sequence stays a single opening moment instead of repeating on every visit to the page.
let played = false;

/**
 * Opening sequence for the home hero: a gold horizon line draws across the screen, then the black shutters part
 * to reveal the film. Pure CSS animation (so it starts on first paint); this component only decides whether to skip it.
 */
export default function HeroIntro() {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (played) ref.current?.closest(".hero")?.classList.add("hero--skip");
    played = true;
  }, []);
  return (
    <div ref={ref} className="hero__intro" aria-hidden="true">
      <i className="hero__shutter hero__shutter--t" />
      <i className="hero__shutter hero__shutter--b" />
      <i className="hero__horizon" />
    </div>
  );
}
