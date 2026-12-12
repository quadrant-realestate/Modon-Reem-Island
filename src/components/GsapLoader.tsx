"use client";

import { useEffect, useState, type ComponentType } from "react";

/** Loads the GSAP effects only once the browser is idle, so the animation library never delays the first paint. */
export default function GsapLoader() {
  const [Fx, setFx] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () => import("./GsapFx").then((m) => { if (!cancelled) setFx(() => m.default); });
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(load, { timeout: 1500 });
      return () => { cancelled = true; w.cancelIdleCallback?.(id); };
    }
    const t = window.setTimeout(load, 300);
    return () => { cancelled = true; window.clearTimeout(t); };
  }, []);

  return Fx ? <Fx /> : null;
}
