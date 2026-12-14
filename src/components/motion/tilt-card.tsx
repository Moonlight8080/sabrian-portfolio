"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Subtle GPU-composited 3D perspective tilt on fine-pointer desktop devices.
 * Automatically disabled on touch devices, smartphones, and reduced-motion.
 */
export function TiltCard({ children, className }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isCompactViewport, isTouchDevice } =
    useMotionPreference();

  const interactive = !reducedMotion && !isCompactViewport && !isTouchDevice;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (px * 6).toFixed(2);
    const rotateX = (-py * 6).toFixed(2);

    el.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -2px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={interactive ? handlePointerMove : undefined}
      onPointerLeave={interactive ? handlePointerLeave : undefined}
      className={cn(
        "transition-transform duration-200 ease-out will-change-transform",
        className,
      )}
    >
      {children}
    </div>
  );
}
