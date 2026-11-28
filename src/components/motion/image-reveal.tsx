"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  parallax?: boolean;
}

export function ImageReveal({
  children,
  className,
  delayMs = 0,
  parallax = false,
}: ImageRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isCompactViewport, isTouchDevice } =
    useMotionPreference();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion || revealed) return;
    const node = wrapperRef.current;
    if (!node) return;

    const markIfReached = () => {
      if (node.getBoundingClientRect().top <= window.innerHeight * 0.96) {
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
  }, [reducedMotion, revealed]);

  useEffect(() => {
    if (!parallax || reducedMotion || isCompactViewport || isTouchDevice) {
      if (innerRef.current) {
        innerRef.current.style.transform = "translate3d(0, 0, 0)";
      }
      return;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const wrapper = wrapperRef.current;
      const inner = innerRef.current;
      if (!wrapper || !inner) return;

      const rect = wrapper.getBoundingClientRect();
      const viewportH = window.innerHeight;
      if (rect.bottom < 0 || rect.top > viewportH) return;

      const centerOffset = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const translateY = Math.max(-14, Math.min(14, centerOffset * -20));
      inner.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parallax, reducedMotion, isCompactViewport, isTouchDevice]);

  const active = reducedMotion || revealed;

  return (
    <div
      ref={wrapperRef}
      className={cn("overflow-hidden", className)}
      style={{
        clipPath: active ? "inset(0 0 0 0)" : "inset(0 0 18% 0)",
        opacity: active ? 1 : 0,
        transform: active ? "scale(1)" : "scale(1.03)",
        transitionProperty: "clip-path, opacity, transform",
        transitionDuration: reducedMotion ? "0ms" : "640ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: reducedMotion ? "0ms" : `${delayMs}ms`,
      }}
    >
      <div
        ref={innerRef}
        className="h-full w-full transition-transform duration-150 ease-out"
      >
        {children}
      </div>
    </div>
  );
}
