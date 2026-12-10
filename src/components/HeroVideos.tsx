"use client";

import { useEffect, useRef, useState } from "react";

// The blurred backdrop copy is only needed on desktop, so phones download the video once.
// The main video is nudged to load again if the browser gave up on it before it started.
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
    const kick = () => {
      if (v.readyState === 0 && v.networkState !== v.NETWORK_LOADING) v.load();
      v.play().catch(() => {});
    };
    const t = window.setTimeout(kick, 1200);
    v.addEventListener("error", kick);
    return () => {
      window.clearTimeout(t);
      v.removeEventListener("error", kick);
    };
  }, []);

  return (
    <>
      {desktop && <video className="hero__vid hero__vid--bg" src={src} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />}
      <video ref={main} className="hero__vid hero__vid--main" src={src} poster={poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
    </>
  );
}
