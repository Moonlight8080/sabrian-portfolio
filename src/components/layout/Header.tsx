import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export const NAV_SECTION_IDS = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "education",
  "credentials",
  "awards",
  "contact",
] as const;

interface HeaderProps {
  activeSection: string;
}

/**
 * Single persistent floating navigation pill (Motion Scene 5).
 * Top of page: compact `sabrian.` logo pill + controls.
 * After scroll: morphs smoothly into the full 5-link navigation bar.
 */
export function Header({ activeSection }: HeaderProps) {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [manualExpand, setManualExpand] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pillRef = useRef<HTMLDivElement>(null);
  const navRailRef = useRef<HTMLElement>(null);

  const isExpanded = scrolled || manualExpand;

  const primaryLinks = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "skills", label: t.nav.skills },
    { id: "projects", label: t.nav.projects },
    { id: "contact", label: t.nav.contact },
  ];

  const mobileLinks = [
    ...primaryLinks,
    { id: "credentials", label: t.nav.credentials },
    { id: "awards", label: t.nav.awards },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    ensureGsapRegistered();
    const pill = pillRef.current;
    if (!pill || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(pill, {
        y: isExpanded ? 2 : 0,
        duration: 0.36,
        ease: "power3.out",
        overwrite: "auto",
      });
    }, pill);

    return () => ctx.revert();
  }, [isExpanded]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-3.5 sm:px-5 sm:pt-4">
      <div
        ref={pillRef}
        data-testid="floating-nav-pill"
        data-nav-state={isExpanded ? "expanded" : "compact"}
        className={cn(
          "pointer-events-auto flex items-center justify-between gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-header)] shadow-[var(--shadow-pill)] backdrop-blur-md transition-[max-width,padding,border-color] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isExpanded
            ? "w-full max-w-4xl border-[var(--border-strong)] px-3 py-1.5 sm:px-4"
            : "w-full max-w-[360px] px-3 py-1.5 sm:w-auto sm:max-w-[460px] sm:gap-3 sm:px-4"
        )}
      >
        <a
          href="#home"
          onClick={() => setManualExpand(false)}
          className="inline-flex shrink-0 items-center rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <BrandLogo variant="short" />
        </a>

        {/* Single Persistent Desktop Navigation Rail — morphs open on scroll or focus */}
        <nav
          ref={navRailRef}
          aria-label="Primary navigation"
          className={cn(
            "hidden items-center overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex",
            isExpanded
              ? "max-w-[540px] gap-1 opacity-100"
              : "max-w-0 gap-0 opacity-0 pointer-events-none"
          )}
        >
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors",
                  isActive
                    ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls: Compact Toggle on Desktop Top, Language, Theme, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5">
          {!scrolled && (
            <button
              type="button"
              onClick={() => setManualExpand((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? t.nav.closeMenu : t.nav.openMenu}
              data-testid="desktop-nav-expand"
              className="hidden h-9 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] lg:inline-flex cursor-pointer"
            >
              {isExpanded ? t.nav.closeMenu : "Menu"}
            </button>
          )}

          <LanguageSwitch />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          data-testid="mobile-nav-drawer"
          className="pointer-events-auto mt-2.5 w-full max-w-md rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {mobileLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="mt-2 border-t border-[var(--border-subtle)] pt-3">
              <a
                href={profileConfig.cv.src}
                download={profileConfig.cv.downloadName}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-4 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-95"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.downloadCvCta}</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
