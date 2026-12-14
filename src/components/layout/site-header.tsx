"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { NavItem } from "@/types/profile";
import { cn } from "@/lib/utils";
import { ExternalLink } from "@/components/ui/external-link";

interface SiteHeaderProps {
  navItems: NavItem[];
  preferredName: string;
  linkedInUrl: string;
}

export function SiteHeader({
  navItems,
  preferredName,
  linkedInUrl,
}: SiteHeaderProps) {
  const [activeId, setActiveId] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        const top = visible[0];
        if (top?.target.id) {
          setActiveId(top.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -62% 0px",
        threshold: [0.08, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1220]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
        <a href="#home" className="group flex items-baseline gap-2 text-warm-white">
          <span className="font-display text-base font-semibold tracking-tight transition-colors group-hover:text-cyan sm:text-lg">
            Sabrian Eka Putra
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-ink-dark-muted uppercase lg:inline">
            <span aria-hidden="true">/ </span>
            {preferredName}
          </span>
        </a>

        {/* Inline navigation from tablet md (768px) upward without crowding */}
        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative px-2.5 py-2 text-xs font-medium tracking-wide transition-colors lg:px-3",
                      isActive
                        ? "text-cyan"
                        : "text-ink-dark-muted hover:text-warm-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 -bottom-[1.15rem] h-[2px] bg-cyan transition-opacity duration-200 lg:inset-x-3",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ExternalLink
            href={linkedInUrl}
            className="hidden min-h-9 items-center gap-1.5 border border-white/20 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-warm-white uppercase transition-colors hover:border-cobalt hover:bg-cobalt md:inline-flex"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ExternalLink>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-warm-white transition-colors hover:border-cyan hover:text-cyan md:hidden"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0B1220] md:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="divide-y divide-white/10">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center justify-between py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "text-cyan"
                          : "text-ink-dark-muted hover:text-warm-white",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-cobalt">
                          {item.code}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive ? (
                        <span className="font-mono text-[11px] tracking-wider text-cyan uppercase">
                          Active
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-white/10 pt-4">
              <ExternalLink
                href={linkedInUrl}
                className="flex min-h-11 w-full items-center justify-center gap-2 bg-cobalt px-4 py-2.5 text-sm font-medium text-warm-white transition-colors hover:bg-cobalt-hover"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ExternalLink>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
