"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { blurFor } from "@/content/blur";
import { usePathname } from "next/navigation";
import { getContent, langOf } from "@/content";


/** Image that opens full-screen on click (Esc or click anywhere to close). Used for floor plans. */
export default function ZoomImage({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const [open, setOpen] = useState(false);
  const { t } = getContent(langOf(usePathname()));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className="zoomimg" onClick={() => setOpen(true)} aria-label={`${t.gallery.viewLarger}: ${alt}`}>
        <Image src={src} alt={alt} fill quality={75} sizes={sizes} placeholder="blur" blurDataURL={blurFor(src)} />
        <span className="gallery__zoom" aria-hidden="true">+</span>
      </button>
      {open && createPortal(
        <div className="lb lb--plan" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}>
          <div className="lb__stage" onClick={(e) => e.stopPropagation()}>
            <div className="lb__pan">
              <Image src={src} alt={alt} fill quality={90} sizes="(min-width: 1000px) 100vw, 1100px" priority className="lb__img" />
            </div>
          </div>
          <p className="lb__cap">{alt}</p>
          <button type="button" className="lb__close" onClick={() => setOpen(false)} aria-label={t.gallery.close}>×</button>
        </div>,
        document.body,
      )}
    </>
  );
}
