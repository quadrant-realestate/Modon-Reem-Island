"use client";

import { useEffect, useState } from "react";

// Browsers block autoplay with sound until the visitor interacts, so the hero starts muted,
// unmutes on the first click, tap or key press, and offers a button to switch it back.
export default function HeroSound({ selector = ".hero__vid--main", className = "hero__sound" }: { selector?: string; className?: string }) {
  const [on, setOn] = useState(false);

  const apply = (next: boolean) => {
    const v = document.querySelector<HTMLVideoElement>(selector);
    if (!v) return;
    v.muted = !next;
    if (next) v.volume = 1;
    v.play().catch(() => {});
    setOn(next);
  };

  useEffect(() => {
    const first = (e: Event) => {
      // A press on the toggle itself is handled by its own onClick.
      if ((e.target as Element | null)?.closest?.("button[aria-pressed]")) return;
      apply(true);
      cleanup();
    };
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const cleanup = () => events.forEach((e) => window.removeEventListener(e, first));
    events.forEach((e) => window.addEventListener(e, first, { once: true, passive: true }));
    return cleanup;
  }, [selector]);

  return (
    <button type="button" className={className} onClick={() => apply(!on)} aria-pressed={on} aria-label={on ? "Mute video" : "Unmute video"}>
      {on ? "SOUND ON" : "SOUND OFF"}
    </button>
  );
}
