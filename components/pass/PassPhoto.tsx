"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LvivPolytechnicSeal } from "@/components/LvivPolytechnicSeal";

const DURATION = 320;
const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";

type Props = {
  src: string;
  name: string;
  /** Positions and sizes the small photo frame on the card */
  className?: string;
};

// Pass photo: a small thumbnail on the card that opens a full-screen viewer.
// The big photo flies out of the thumbnail (FLIP) and flies back on close.
// Back gesture, ← arrow, Esc or tapping outside the photo all close it.
export default function PassPhoto({ src, name, className = "" }: Props) {
  const [open, setOpen] = useState(false);

  const thumbRef = useRef<HTMLButtonElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  // FLIP "invert" step: the transform that puts the big photo exactly over the thumbnail
  const thumbTransform = () => {
    const t = thumbRef.current!.getBoundingClientRect();
    const b = photoRef.current!.getBoundingClientRect();
    return `translate(${t.left - b.left}px, ${t.top - b.top}px) scale(${t.width / b.width}, ${t.height / b.height})`;
  };

  const duration = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DURATION;

  // Intro: runs after the overlay is in the DOM but before the browser paints it
  useLayoutEffect(() => {
    if (!open) return;
    closing.current = false;
    const opts = { duration: duration(), easing: EASE };
    photoRef.current!.animate(
      [{ transform: thumbTransform(), borderRadius: "10px" }, { transform: "none", borderRadius: "16px" }],
      opts,
    );
    backdropRef.current!.animate([{ opacity: 0 }, { opacity: 1 }], opts);
    headerRef.current!.animate([{ opacity: 0 }, { opacity: 1 }], opts);
    sealRef.current!.animate([{ opacity: 0, transform: "scale(0.8)" }, { opacity: 1, transform: "none" }], opts);
  }, [open]);

  // Outro: the same animations reversed, then unmount
  const playOutro = useCallback(() => {
    if (closing.current || !photoRef.current) return;
    closing.current = true;
    const opts = { duration: duration(), easing: EASE, fill: "forwards" as const };
    const fly = photoRef.current.animate(
      [{ transform: "none", borderRadius: "16px" }, { transform: thumbTransform(), borderRadius: "10px" }],
      opts,
    );
    backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], opts);
    headerRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], opts);
    sealRef.current?.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(0.8)" }], opts);
    fly.onfinish = () => setOpen(false);
  }, []);

  // Opening adds a history entry, so every close goes through history.back():
  // the phone's back gesture and our own close buttons share one path (popstate).
  const openViewer = () => {
    window.history.pushState(null, "");
    setOpen(true);
  };
  const close = () => window.history.back();

  useEffect(() => {
    if (!open) return;
    const onPop = () => playOutro();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // no page scroll behind the viewer
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, playOutro]);

  return (
    <>
      <button ref={thumbRef} type="button" onClick={openViewer} aria-label="Відкрити фото" className={className}>
        {/* Hidden while open, so the big photo looks like the same object */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className={`size-full object-contain ${open ? "invisible" : ""}`} />
      </button>

      {open &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={name} className="fixed inset-0 z-40 flex justify-center">
            {/* z-40: stays under BottomNav (z-50), like the real app */}
            <div className="relative h-dvh w-full max-w-[414px]">
              {/* Backdrop: tapping anywhere outside the photo closes */}
              <div ref={backdropRef} onClick={close} className="grain absolute inset-0 bg-pass-bg" />

              <header
                ref={headerRef}
                className="absolute inset-x-0 top-0 box-content flex h-[56px] items-center justify-center px-[56px] pt-[env(safe-area-inset-top)] text-pass-ink"
              >
                <button
                  type="button"
                  onClick={close}
                  aria-label="Назад"
                  className="absolute left-[12px] flex size-[40px] items-center justify-center rounded-full"
                >
                  <svg viewBox="0 0 24 24" className="size-[24px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M19 12H5M11 18l-6-6 6-6" />
                  </svg>
                </button>
                <h2 className="truncate text-[18px] font-medium">{name}</h2>
              </header>

              {/* Seal and photo share one grid cell, so both are centered on the same point.
                  pointer-events-none lets taps on empty space fall through to the backdrop. */}
              <div className="pointer-events-none absolute inset-0 grid place-items-center pb-[96px]">
                <div ref={sealRef} className="relative z-0 col-start-1 row-start-1 w-[min(94vw,390px)]">
                  <LvivPolytechnicSeal title="" size="100%" className="text-pass-seal opacity-40" />
                </div>

                <div
                  ref={photoRef}
                  className="pointer-events-auto relative z-10 col-start-1 row-start-1 h-[340px] w-[260px] origin-top-left overflow-hidden rounded-[16px] border-[3px] border-pass-accent bg-white"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={name} className="size-full object-cover" />
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
