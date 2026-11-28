"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";

interface LineDrawProps {
  className?: string;
  accent?: "cobalt" | "cyan" | "subtle-dark" | "subtle-light";
  durationMs?: number;
  delayMs?: number;
}

export function LineDraw({
  className,
  accent = "cobalt",
  durationMs = 700,
  delayMs = 0,
}: LineDrawProps) {
  const ref = useRef<SVGSVGElement>(null);
  const { reducedMotion } = useMotionPreference();
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (reducedMotion || drawn) return;
    const node = ref.current;
    if (!node) return;

    const markIfReached = () => {
      if (node.getBoundingClientRect().top <= window.innerHeight * 0.98) {
        setDrawn(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setDrawn(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(node);

    const onScroll = () => {
      if (markIfReached()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion, drawn]);

  const strokeColor =
    accent === "cyan"
      ? "#38BDF8"
      : accent === "subtle-dark"
        ? "rgba(245,246,248,0.18)"
        : accent === "subtle-light"
          ? "rgba(11,18,32,0.18)"
          : "#4263EB";

  const active = reducedMotion || drawn;

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox="0 0 1000 2"
      preserveAspectRatio="none"
      className={cn("block h-[2px] w-full overflow-visible", className)}
    >
      <line
        x1="0"
        y1="1"
        x2="1000"
        y2="1"
        stroke={strokeColor}
        strokeWidth="2"
        strokeDasharray="1000"
        strokeDashoffset={active ? "0" : "1000"}
        style={{
          transitionProperty: "stroke-dashoffset",
          transitionDuration: reducedMotion ? "0ms" : `${durationMs}ms`,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          transitionDelay: reducedMotion ? "0ms" : `${delayMs}ms`,
        }}
      />
    </svg>
  );
}
