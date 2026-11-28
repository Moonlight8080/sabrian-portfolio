"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  wordDelayMs?: number;
  baseDelayMs?: number;
}

export function TextReveal({
  text,
  as: Tag = "p",
  className,
  wordDelayMs = 38,
  baseDelayMs = 0,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, isCompactViewport } = useMotionPreference();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion || revealed) return;
    const node = ref.current;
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

  const words = text.split(/\s+/);
  const effectiveVisible = reducedMotion || revealed;
  const stepMs = isCompactViewport ? Math.min(wordDelayMs, 20) : wordDelayMs;

  return (
    <div ref={ref}>
      <Tag className={cn(className)}>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="mr-[0.26em] inline-block overflow-hidden align-bottom last:mr-0"
          >
            <span
              className="inline-block"
              style={{
                opacity: effectiveVisible ? 1 : 0,
                transform: effectiveVisible
                  ? "translate3d(0, 0, 0)"
                  : "translate3d(0, 105%, 0)",
                transitionProperty: "opacity, transform",
                transitionDuration: reducedMotion ? "0ms" : "520ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: reducedMotion
                  ? "0ms"
                  : `${baseDelayMs + index * stepMs}ms`,
              }}
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
