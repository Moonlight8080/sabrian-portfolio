"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";

type RevealVariant = "fade-up" | "slide-left" | "slide-right" | "scale-soft" | "clip-up";

interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  durationMs?: number;
  className?: string;
  threshold?: number;
}

export function Reveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  durationMs = 560,
  className,
  threshold = 0.05,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, isCompactViewport } = useMotionPreference();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion || revealed) return;
    const node = ref.current;
    if (!node) return;

    const markIfReached = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: "0px 0px -2% 0px" },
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
  }, [reducedMotion, revealed, threshold]);

  const effectiveVisible = reducedMotion || revealed;
  const effectiveDuration = isCompactViewport ? Math.min(durationMs, 380) : durationMs;
  const effectiveDelay = isCompactViewport ? Math.min(delayMs, 80) : delayMs;

  const hiddenStyle: Record<RevealVariant, CSSProperties> = {
    "fade-up": { opacity: 0, transform: "translate3d(0, 18px, 0)" },
    "slide-left": {
      opacity: 0,
      transform: isCompactViewport
        ? "translate3d(0, 12px, 0)"
        : "translate3d(-22px, 0, 0)",
    },
    "slide-right": {
      opacity: 0,
      transform: isCompactViewport
        ? "translate3d(0, 12px, 0)"
        : "translate3d(22px, 0, 0)",
    },
    "scale-soft": { opacity: 0, transform: "scale(0.97)" },
    "clip-up": {
      opacity: 0,
      clipPath: "inset(0 0 24% 0)",
      transform: "translate3d(0, 16px, 0)",
    },
  };

  const visibleStyle: CSSProperties = {
    opacity: 1,
    clipPath: variant === "clip-up" ? "inset(0 0 0 0)" : undefined,
    transform: "translate3d(0, 0, 0) scale(1)",
  };

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...(effectiveVisible ? visibleStyle : hiddenStyle[variant]),
        transitionProperty: "opacity, transform, clip-path",
        transitionDuration: reducedMotion ? "0ms" : `${effectiveDuration}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: reducedMotion ? "0ms" : `${effectiveDelay}ms`,
      }}
    >
      {children}
    </div>
  );
}
