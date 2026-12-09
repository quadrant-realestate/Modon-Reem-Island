"use client";

import { useEffect, useState } from "react";

// Browsers block autoplay with sound until the visitor interacts, so the hero starts muted,
// unmutes on the first click, tap or key press, and offers a button to switch it back.
export default function HeroSound() {
  const [on, setOn] = useState(false);

  const apply = (next: boolean) => {
    const v = document.querySelector<HTMLVideoElement>(".hero__vid--main");
    if (!v) return;
    v.muted = !next;
    if (next) v.volume = 1;
    v.play().catch(() => {});
    setOn(next);
  };

  useEffect(() => {
    const first = () => {
      apply(true);
      cleanup();
    };
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, first));
    events.forEach((e) => window.addEventListener(e, first, { once: true, passive: true }));
    return cleanup;
  }, []);

  return (
    <button type="button" className="hero__sound" onClick={() => apply(!on)} aria-pressed={on} aria-label={on ? "Mute video" : "Unmute video"}>
      {on ? "SOUND ON" : "SOUND OFF"}
    </button>
  );
}
