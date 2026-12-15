"use client";

import { useEffect } from "react";

// Same width steps as images.deviceSizes in next.config.mjs, so the prefetched URL matches the one the page will request.
const WIDTHS = [640, 828, 1080, 1280, 1600, 1920, 2560];

/**
 * Once the page has finished loading and the browser is idle, quietly fetch the main picture of every page so that
 * moving to another page shows its image straight away. Skipped on phones and tablets (their data is the most
 * expensive), on data-saver, and on slow connections.
 */
export default function ImagePrefetch({ srcs }: { srcs: string[] }) {
  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || /(^|-)2g|3g/.test(conn?.effectiveType ?? "")) return;
    if (window.matchMedia("(max-width: 999px), (hover: none)").matches) return;

    const need = window.innerWidth * (window.devicePixelRatio || 1);
    const w = WIDTHS.find((x) => x >= need) ?? WIDTHS[WIDTHS.length - 1];
    const links: HTMLLinkElement[] = [];

    const run = () => {
      srcs.forEach((src) => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "image";
        link.href = `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
        document.head.appendChild(link);
        links.push(link);
      });
    };

    const w2 = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const start = () => {
      if (w2.requestIdleCallback) w2.requestIdleCallback(run, { timeout: 4000 });
      else window.setTimeout(run, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => links.forEach((l) => l.remove());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
