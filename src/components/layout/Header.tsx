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
 * Reference-matched Floating Pill Navbar (`latasyaportfolio.vercel.app`):
 * - Centered fixed dark espresso glass pill (`sabrian.` with pulsing rose dot).
 * - Compact at top of page; expands on click or scroll to show 5 links in inner capsule.
 * - Separate top-right `ID | ENG` bilingual switch capsule.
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
    <>
      {/* Centered Floating Pill Navbar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-4 sm:pt-5">
        <div
          data-testid="floating-nav-pill"
          data-nav-state={isExpanded ? "expanded" : "compact"}
          className={cn(
            "pointer-events-auto flex items-center rounded-full border bg-[var(--bg-pill)] shadow-[var(--shadow-pill)] backdrop-blur-md transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isExpanded
              ? "gap-3 border-[rgba(253,226,232,0.18)] px-4 py-1.5"
              : "gap-2 border-[rgba(253,226,232,0.22)] px-5 py-2"
          )}
        >
          <button
            type="button"
            onClick={() => setClickedOpen((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-label="sabrian."
            className="inline-flex min-h-[32px] items-center rounded-full px-1 cursor-pointer"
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

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            data-testid="mobile-menu-toggle"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,226,232,0.18)] bg-[rgba(38,14,23,0.65)] text-[#FDE2E8] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            data-testid="mobile-nav-drawer"
            className="pointer-events-auto mt-2.5 w-full max-w-sm rounded-3xl border border-[rgba(253,226,232,0.18)] bg-[#1C0F13]/95 p-4 shadow-[var(--shadow-card)] backdrop-blur-md lg:hidden"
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
                          : "text-[#F8F3F1]/80 hover:bg-white/5 hover:text-[#FDE2E8]"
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

      {/* Top-Right Reference `ID | ENG` Language Switch Pill */}
      <div
        role="group"
        aria-label={t.nav.languageLabel}
        data-testid="language-switch"
        className="fixed top-5 right-4 z-50 inline-flex h-8 items-center gap-1 rounded-full border border-[rgba(253,226,232,0.16)] bg-[rgba(35,12,22,0.72)] p-1 backdrop-blur-md sm:right-8"
      >
        <button
          type="button"
          onClick={() => setLang("id")}
          aria-pressed={lang === "id"}
          data-testid="lang-btn-id"
          className={cn(
            "rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.06em] transition-colors cursor-pointer",
            lang === "id"
              ? "bg-[#FDE2E8] text-[#2B0F19]"
              : "text-[#FDE2E8]/75 hover:text-[#FDE2E8]"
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
            "rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.06em] transition-colors cursor-pointer",
            lang === "en"
              ? "bg-[#FDE2E8] text-[#2B0F19]"
              : "text-[#FDE2E8]/75 hover:text-[#FDE2E8]"
          )}
        >
          ENG
        </button>
      </div>
    </>
  );
}
