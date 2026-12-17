import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";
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
 * Responsive Floating Pill Navigation:
 * - Mobile & Tablet (< 1024px): Clean full-width flex-between row (`floating-nav-pill` on left
 *   holding `sabrian.` + menu button, `language-switch` cleanly spaced on right) with zero overlap
 *   at 360px, 375px, 390px, 430px, and 768px.
 * - Desktop (>= 1024px): Centered floating pill morphing compact <-> expanded on scroll/click,
 *   with `language-switch` docked top-right as a direct sibling (never trapped inside backdrop-filter).
 */
export function Header({ activeSection }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [clickedOpen, setClickedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isExpanded = scrolled || clickedOpen;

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
      setScrolled(window.scrollY > 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-3.5 sm:px-5 sm:pt-4 lg:pt-5">
      {/* Top Bar Row: Mobile/Tablet flex-between (0 overlap); Desktop centered pill + right lang switch */}
      <div className="flex w-full max-w-[560px] items-center justify-between gap-2 lg:max-w-none lg:justify-center">
        <div
          data-testid="floating-nav-pill"
          data-nav-state={isExpanded ? "expanded" : "compact"}
          className={cn(
            "pointer-events-auto flex items-center gap-2 rounded-full border bg-[var(--bg-pill)] px-3.5 py-1.5 shadow-[var(--shadow-pill)] backdrop-blur-md transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isExpanded
              ? "border-[rgba(253,226,232,0.18)] lg:gap-3 lg:px-4 lg:py-1.5"
              : "border-[rgba(253,226,232,0.22)] lg:gap-2 lg:px-5 lg:py-2"
          )}
        >
          <button
            type="button"
            onClick={() => setClickedOpen((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label="sabrian."
            className="inline-flex min-h-[34px] shrink-0 items-center rounded-full px-1 cursor-pointer"
          >
            <BrandLogo />
          </button>

          {/* Desktop Inner Navigation Capsule */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "hidden items-center overflow-hidden rounded-full border border-[rgba(253,226,232,0.08)] bg-[rgba(38,14,23,0.52)] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] lg:flex",
              isExpanded
                ? "max-w-[520px] gap-1 p-1 opacity-100"
                : "max-w-0 border-transparent p-0 opacity-0 pointer-events-none"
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
                    "rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-[#B83253] text-white"
                      : "text-[#FDE2E8]/85 hover:bg-white/5 hover:text-[#FDE2E8]"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(253,226,232,0.18)] bg-[rgba(38,14,23,0.72)] text-[#FDE2E8] transition-colors hover:border-[rgba(253,226,232,0.36)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Single Language Switch (Sibling of backdrop-blur pill so lg:fixed anchors to viewport!) */}
        <div
          role="group"
          aria-label={t.nav.languageLabel}
          data-testid="language-switch"
          className="pointer-events-auto inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[rgba(253,226,232,0.16)] bg-[rgba(35,12,22,0.82)] p-1 backdrop-blur-md lg:fixed lg:top-5 lg:right-8 lg:z-50"
        >
          <button
            type="button"
            onClick={() => setLang("id")}
            aria-pressed={lang === "id"}
            data-testid="lang-btn-id"
            className={cn(
              "inline-flex min-h-[26px] min-w-[30px] items-center justify-center rounded-full px-2 text-[11px] font-bold tracking-[0.06em] transition-colors cursor-pointer lg:px-2.5",
              lang === "id"
                ? "bg-[#FDE2E8] text-[#2B0F19]"
                : "text-[#FDE2E8]/80 hover:text-[#FDE2E8]"
            )}
          >
            ID
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
            data-testid="lang-btn-en"
            className={cn(
              "inline-flex min-h-[26px] min-w-[36px] items-center justify-center rounded-full px-2 text-[11px] font-bold tracking-[0.06em] transition-colors cursor-pointer lg:px-2.5",
              lang === "en"
                ? "bg-[#FDE2E8] text-[#2B0F19]"
                : "text-[#FDE2E8]/80 hover:text-[#FDE2E8]"
            )}
          >
            ENG
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          data-testid="mobile-nav-drawer"
          className="pointer-events-auto mt-2.5 max-h-[calc(100svh-84px)] w-full max-w-[560px] overflow-y-auto rounded-3xl border border-[rgba(253,226,232,0.18)] bg-[#1C0F13]/96 p-4 shadow-[var(--shadow-card)] backdrop-blur-md lg:hidden"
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
                      "flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-[#B83253]/30 text-[#FDE2E8]"
                        : "text-[#F8F3F1]/85 hover:bg-white/5 hover:text-[#FDE2E8]"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#FF7597]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
            <li className="mt-2 border-t border-[rgba(253,226,232,0.12)] pt-3">
              <a
                href={profileConfig.cv.src}
                download={profileConfig.cv.downloadName}
                onClick={() => setMobileOpen(false)}
                className="latasya-glass-btn flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold"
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
