"use client";

import { useEffect, useRef, useState } from "react";

// The blurred backdrop copy is only needed on desktop, so phones download the video once.
// Phones often refuse or drop autoplay (reloads, back/forward cache, data saver), so the main
// video is forced muted and re-started on every event that can bring it back.
export default function HeroVideos({ src, poster }: { src: string; poster: string }) {
  const [desktop, setDesktop] = useState(false);
  const main = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1000px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const v = main.current;
    if (!v) return;
    // React does not reliably reflect the muted attribute, and autoplay needs it.
    v.defaultMuted = true;
    v.muted = true;
    const start = () => {
      if (!v.paused && v.readyState > 2) return;
      if (v.readyState === 0 && v.networkState !== v.NETWORK_LOADING) v.load();
      v.muted = true;
      v.play().catch(() => {});
    };
    const onVisible = () => { if (!document.hidden) start(); };
    const wake = ["loadeddata", "canplay", "stalled", "suspend", "pause", "error"] as const;
    const touch = ["touchend", "click", "scroll"] as const;
    wake.forEach((e) => v.addEventListener(e, start));
    touch.forEach((e) => window.addEventListener(e, start, { passive: true }));
    window.addEventListener("pageshow", start);
    document.addEventListener("visibilitychange", onVisible);
    start();
    const t1 = window.setTimeout(start, 800);
    const t2 = window.setTimeout(start, 2500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      wake.forEach((e) => v.removeEventListener(e, start));
      touch.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener("pageshow", start);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <>
      {desktop && <video className="hero__vid hero__vid--bg" src={src} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />}
      <video ref={main} className="hero__vid hero__vid--main" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
    </>
  );
}
