import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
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

export function Header({ activeSection }: HeaderProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: "about", label: t.nav.about },
    { id: "experience", label: t.nav.experience },
    { id: "skills", label: t.nav.skills },
    { id: "projects", label: t.nav.projects },
    { id: "credentials", label: t.nav.credentials },
    { id: "awards", label: t.nav.awards },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-3.5">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-header)] px-3.5 shadow-[var(--shadow-pill)] backdrop-blur-md sm:px-5">
        <a
          href="#home"
          className="inline-flex shrink-0 items-center rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <BrandLogo />
        </a>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-[var(--border-subtle)]/80 bg-[var(--bg-subtle)]/70 p-1 lg:flex"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)] shadow-xs"
                    : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls: Language, Theme, Desktop CV Pill, Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={profileConfig.cv.src}
            download={profileConfig.cv.downloadName}
            data-testid="header-download-cv"
            className="hidden h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] xl:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </a>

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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          data-testid="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => {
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
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[var(--accent-solid)] px-4 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-95"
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
