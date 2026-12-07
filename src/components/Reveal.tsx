"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveals content when it scrolls into view (fade-up, word masks and image wipes are all driven by the
 * `reveal--in` class). Content stays visible if JS or IntersectionObserver is unavailable.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${armed ? "reveal" : ""} ${shown ? "reveal--in" : ""}`}
      style={delay ? ({ "--rd": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
