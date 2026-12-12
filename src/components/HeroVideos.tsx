"use client";

import { useEffect, useRef, useState } from "react";

// The blurred backdrop is only needed on desktop. It is not a second video: it mirrors the main video's frames onto a
// small canvas, so the two layers are always on the exact same frame and the file is downloaded and decoded once.
// Phones often refuse or drop autoplay (reloads, back/forward cache, data saver), so the main
// video is forced muted and re-started on every event that can bring it back.
export default function HeroVideos({ src, poster }: { src: string; poster: string }) {
  const [desktop, setDesktop] = useState(false);
  const main = useRef<HTMLVideoElement>(null);
  const bg = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1000px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Mirror the main video into the blurred backdrop canvas (object-fit: cover maths).
  useEffect(() => {
    const v = main.current;
    const c = bg.current;
    const ctx = c?.getContext("2d");
    if (!desktop || !v || !c || !ctx) return;
    let raf = 0;
    const size = () => {
      const box = c.getBoundingClientRect();
      c.width = 160;
      c.height = Math.max(1, Math.round((160 * (box.height || 9)) / (box.width || 16)));
    };
    const draw = () => {
      if (v.readyState >= 2 && v.videoWidth) {
        const k = Math.max(c.width / v.videoWidth, c.height / v.videoHeight);
        const w = v.videoWidth * k;
        const h = v.videoHeight * k;
        ctx.drawImage(v, (c.width - w) / 2, (c.height - h) / 2, w, h);
      }
      raf = requestAnimationFrame(draw);
    };
    size();
    draw();
    window.addEventListener("resize", size);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
    };
  }, [desktop]);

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
      {desktop && <canvas ref={bg} className="hero__vid hero__vid--bg" aria-hidden="true" />}
      <video ref={main} className="hero__vid hero__vid--main" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
    </>
  );
}
