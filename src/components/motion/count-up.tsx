"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionPreference } from "@/components/motion/motion-provider";

interface CountUpProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function CountUp({
  target,
  suffix = "",
  durationMs = 700,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reducedMotion } = useMotionPreference();
  const [display, setDisplay] = useState(target);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || hasAnimatedRef.current) {
      return;
    }

    const node = ref.current;
    if (!node) return;

    let rafId = 0;

    const runAnimation = () => {
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(eased * target);
        setDisplay(currentVal);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            runAnimation();
            break;
          }
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [target, durationMs, reducedMotion]);

  const valueToShow = reducedMotion ? target : display;

  return (
    <span ref={ref} className={className} aria-label={`${target}${suffix}`}>
      {valueToShow}
      {suffix}
    </span>
  );
}
