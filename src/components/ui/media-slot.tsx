"use client";

import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import type { MediaAssetRef } from "@/types/profile";
import { cn } from "@/lib/utils";

interface MediaSlotProps {
  asset: MediaAssetRef;
  exists: boolean;
  variant?: "portrait" | "landscape" | "logo" | "certificate" | "wide";
  theme?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function MediaSlot({
  asset,
  exists,
  variant = "landscape",
  theme = "light",
  priority = false,
  className,
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = exists ? asset.src : asset.fallbackSrc;
  const usingFallback = !exists && Boolean(asset.fallbackSrc);
  const showImage = Boolean(resolvedSrc) && !failed;
  const isDark = theme === "dark";

  if (showImage && resolvedSrc) {
    return (
      <div
        className={cn(
          "relative overflow-hidden",
          variant === "logo" ? "flex items-center justify-center p-2" : "",
          isDark
            ? "border border-white/10 bg-[#172033]"
            : "border border-[#0B1220]/12 bg-[#ECEEF2]",
          className,
        )}
      >
        <Image
          src={resolvedSrc}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={
            variant === "logo"
              ? "80px"
              : variant === "portrait"
                ? "(max-width: 1024px) 100vw, 40vw"
                : "(max-width: 768px) 100vw, 50vw"
          }
          onError={() => setFailed(true)}
          className={cn(
            "transition-transform duration-500 ease-out",
            variant === "logo" ? "object-contain p-1.5" : "object-cover",
          )}
        />
        {usingFallback ? (
          <span className="sr-only">Editorial reference photography</span>
        ) : null}
      </div>
    );
  }

  if (variant === "logo") {
    const initials = asset.caption
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

    return (
      <div
        role="img"
        aria-label={`${asset.caption} emblem`}
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center border font-display text-xs font-bold tracking-wider uppercase",
          isDark
            ? "border-white/15 bg-[#172033] text-[#38BDF8]"
            : "border-[#0B1220]/15 bg-[#ECEEF2] text-[#2D4BD6]",
          className,
        )}
      >
        {initials || "ORG"}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${asset.alt} (visual slot: ${asset.src})`}
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border p-5 sm:p-6",
        isDark
          ? "dark-editorial-grid border-white/12 bg-[#111827] text-[#F5F6F8]"
          : "light-editorial-grid border-[#0B1220]/12 bg-[#ECEEF2] text-[#0B1220]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase",
            isDark ? "text-[#38BDF8]" : "text-[#2D4BD6]",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-[#38BDF8]" : "bg-[#2D4BD6]",
            )}
          />
          {asset.slotLabel}
        </span>
        <ImageIcon
          className={cn(
            "h-4 w-4 shrink-0",
            isDark ? "text-[#A6B0C2]" : "text-[#4D5666]",
          )}
          aria-hidden="true"
        />
      </div>

      <div className="my-auto py-4">
        <div
          aria-hidden="true"
          className={cn(
            "mb-3 h-[1px] w-12",
            isDark ? "bg-[#4263EB]" : "bg-[#2D4BD6]",
          )}
        />
        <p
          className={cn(
            "font-display text-sm font-medium leading-snug sm:text-base",
            isDark ? "text-[#F5F6F8]" : "text-[#0B1220]",
          )}
        >
          {asset.caption}
        </p>
        <p
          className={cn(
            "mt-1.5 font-mono text-[11px]",
            isDark ? "text-[#A6B0C2]" : "text-[#4D5666]",
          )}
        >
          {asset.src}
        </p>
      </div>

      <div
        className={cn(
          "flex items-center justify-between border-t pt-2.5 font-mono text-[10px]",
          isDark
            ? "border-white/10 text-[#A6B0C2]"
            : "border-[#0B1220]/10 text-[#4D5666]",
        )}
      >
        <span>{asset.recommendedSize}</span>
        <span>Upload ready</span>
      </div>
    </div>
  );
}
