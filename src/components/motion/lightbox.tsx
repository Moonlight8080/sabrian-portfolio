"use client";

import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaAssetRef } from "@/types/profile";
import { MediaSlot } from "@/components/ui/media-slot";

export interface LightboxSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: string;
  asset: MediaAssetRef;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  assetManifest: Record<string, boolean>;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  slides,
  activeIndex,
  assetManifest,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const total = slides.length;
  const activeSlide = activeIndex !== null ? slides[activeIndex] : undefined;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && total > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || !activeSlide || activeIndex === null) {
    return null;
  }

  const assetPresent = Boolean(assetManifest[activeSlide.asset.src]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/90 p-4 backdrop-blur-md sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden border border-white/15 bg-[#111827] text-[#F5F6F8] shadow-2xl">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
            <span className="text-[#38BDF8]">{activeSlide.eyebrow}</span>
            {total > 1 ? (
              <span className="text-[#A6B0C2]">
                · {activeIndex + 1} / {total}
              </span>
            ) : null}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview modal"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-[#F5F6F8] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Media Stage */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="mx-auto max-w-2xl">
            <MediaSlot
              asset={activeSlide.asset}
              exists={assetPresent}
              variant="certificate"
              theme="dark"
              className="aspect-[16/9] max-h-[45vh] w-full"
            />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-end">
            <div>
              <h3
                id="lightbox-title"
                className="font-display text-lg font-semibold leading-snug text-[#F5F6F8] sm:text-xl"
              >
                {activeSlide.title}
              </h3>
              <p className="mt-1 text-sm text-[#A6B0C2]">
                {activeSlide.subtitle}
              </p>
              <p className="mt-2 font-mono text-xs text-[#38BDF8]">
                {activeSlide.meta}
              </p>
            </div>

            {total > 1 ? (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + total) % total)}
                  aria-label="Previous item"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#0B1220] px-3.5 py-2 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % total)}
                  aria-label="Next item"
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-[#0B1220] px-3.5 py-2 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
