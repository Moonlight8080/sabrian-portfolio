"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import type { MediaAssetRef } from "@/types/profile";
import { useMotionPreference } from "@/components/motion/motion-provider";

const Hero3DCanvas = dynamic(
  () => import("@/components/motion/hero-3d-canvas"),
  {
    ssr: false,
    loading: () => null,
  },
);

interface Hero3DStageProps {
  monogram: string;
  preferredName: string;
  location: string;
  portrait: MediaAssetRef;
  portraitExists: boolean;
}

/**
 * Progressive Hero 3D Spatial Stage:
 * - Immediate zero-CLS CSS 3D Isometric Architectural Lattice on initial paint,
 *   smartphones (<768px), reduced-motion users, or devices without WebGL.
 * - Idle-mounted Three.js interactive WebGL scene on tablet/desktop (>=768px).
 * - Automatically displays Sabrian's real portrait if uploaded at /assets/profile/profile-main.webp.
 */
export function Hero3DStage({
  monogram,
  preferredName,
  location,
  portrait,
  portraitExists,
}: Hero3DStageProps) {
  const { reducedMotion, isCompactViewport } = useMotionPreference();
  const [enableWebGL, setEnableWebGL] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || isCompactViewport || portraitExists || webglFailed) {
      return;
    }

    let cancelled = false;
    const activate = () => {
      if (!cancelled) {
        setEnableWebGL(true);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(activate, { timeout: 500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(activate, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reducedMotion, isCompactViewport, portraitExists, webglFailed]);

  const showWebGL =
    enableWebGL && !reducedMotion && !isCompactViewport && !portraitExists && !webglFailed;

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Offset cobalt border accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2.5 -bottom-2.5 h-full w-full border border-cobalt/40 sm:-right-4 sm:-bottom-4"
      />

      <div className="relative border border-white/15 bg-[#0F172A] p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-ink-dark-muted uppercase">
          <span>{portraitExists ? `PORTRAIT · ${monogram}` : `3D SPATIAL CORE · ${monogram}`}</span>
          <span className="inline-flex items-center gap-1.5 text-cyan">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{location}</span>
          </span>
        </div>

        {/* Stage Viewport */}
        <div className="dark-editorial-grid relative h-[260px] w-full overflow-hidden border border-white/10 bg-[#0B1220] sm:h-[340px] lg:h-[430px]">
          {portraitExists ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          ) : (
            <>
              {/* CSS 3D Isometric Architectural Fallback (always ready at 0ms, zero CLS) */}
              <div
                aria-hidden="true"
                className={`iso-3d-fallback pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                  showWebGL ? "opacity-0" : "opacity-100"
                }`}
              >
                <div className="iso-3d-scene relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
                  <div className="iso-ring-outer absolute inset-0 rounded-full border border-cyan/45" />
                  <div className="iso-ring-inner absolute inset-5 rounded-full border border-cobalt/65" />
                  <div className="iso-core flex h-24 w-24 items-center justify-center border border-cobalt/70 bg-[#111C33]/90 shadow-[0_0_40px_rgba(66,99,235,0.22)] sm:h-28 sm:w-28">
                    <span className="font-display text-2xl font-bold tracking-widest text-warm-white">
                      {monogram}
                    </span>
                  </div>
                </div>
              </div>

              {/* Deferred Three.js Interactive 3D WebGL Canvas */}
              {showWebGL ? (
                <div className="relative z-10 h-full w-full">
                  <Hero3DCanvas onFallback={() => setWebglFailed(true)} />
                </div>
              ) : null}

              {/* Subtle 4-corner telemetry labels */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-ink-dark-muted uppercase"
              >
                <span>People · Processes</span>
                <span className="text-cyan">Data · Technology</span>
              </div>
            </>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-wider text-ink-dark-muted uppercase">
          <span>Sabrian Eka Putra ({preferredName})</span>
          <span className="text-cyan">HR Admin · IT Support · IS</span>
        </div>
      </div>
    </div>
  );
}
