import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";

/**
 * Reference-matched Inverted Blush-Pink Curved-Dome Footer (`ref-1440-footer.png`):
 * - Upward crimson-rose radial horizon glow.
 * - Convex dome (`#FCECEF` surface, `#2B0F19` deep burgundy-black ink).
 * - 4-column grid: `sabrian.` + bio + rose bar + dark pill `Email Me ↗`, `EXPLORE`, `CONNECT`, `RESOURCES`.
 * - Bottom hairline divider + copyright + `──── ✦ ────` ornament.
 */
export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <div className="relative bg-[var(--bg-canvas)] pt-24">
      {/* Upward Crimson-Rose Horizon Glow (smooth gradient, zero expensive blur filter) */}
      <div
        aria-hidden="true"
        className="footer-horizon-glow pointer-events-none absolute inset-x-0 top-0 h-[240px]"
      />

      <footer className="footer-dome relative z-10 overflow-hidden bg-[var(--footer-bg)] text-[var(--footer-text)]">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:px-8 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.8fr_1.05fr_1.05fr_1.05fr] lg:gap-12">
            {/* Col 1: Brand + Bio + Rose Pill Bar + Dark Email Pill */}
            <div className="space-y-4">
              <a
                href="#home"
                className="inline-flex items-baseline rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8F1D3E]"
              >
                <BrandLogo inverted size="footer" />
              </a>
              <p className="max-w-[290px] text-[0.92rem] leading-relaxed text-[var(--footer-muted)]">
                {t.footer.summary}
              </p>
              <div
                aria-hidden="true"
                className="h-[3.5px] w-10 rounded-full bg-[#C58B98]"
              />
              <div className="pt-1">
                <a
                  href={profileConfig.mailtoUrl}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#2B0F19] px-5 text-xs font-bold text-[#FDE2E8] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#3E1622]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#FF7597]"
                  />
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.footer.emailMeCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Col 2: EXPLORE */}
            <div>
              <p className="font-body text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-[#2B0F19]">
                {t.footer.exploreHeading}
              </p>
              <ul className="mt-5 space-y-3.5 text-[0.93rem] font-medium text-[var(--footer-muted)]">
                <li>
                  <a href="#about" className="inline-flex items-center gap-2 hover:text-[#2B0F19]">
                    <ArrowRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.nav.about}</span>
                  </a>
                </li>
                <li>
                  <a href="#experience" className="inline-flex items-center gap-2 hover:text-[#2B0F19]">
                    <ArrowRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.nav.experience}</span>
                  </a>
                </li>
                <li>
                  <a href="#skills" className="inline-flex items-center gap-2 hover:text-[#2B0F19]">
                    <ArrowRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.nav.skills}</span>
                  </a>
                </li>
                <li>
                  <a href="#projects" className="inline-flex items-center gap-2 hover:text-[#2B0F19]">
                    <ArrowRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.nav.projects}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: CONNECT */}
            <div>
              <p className="font-body text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-[#2B0F19]">
                {t.footer.connectHeading}
              </p>
              <ul className="mt-5 space-y-3.5 text-[0.93rem] font-medium text-[var(--footer-muted)]">
                <li>
                  <a
                    href={profileConfig.mailtoUrl}
                    className="inline-flex items-center gap-2 hover:text-[#2B0F19]"
                  >
                    <ArrowRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.footer.emailMeCta}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileConfig.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#2B0F19]"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileConfig.mailtoUrl}
                    className="inline-flex items-center gap-2 hover:text-[#2B0F19]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#8F1D3E]" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: RESOURCES */}
            <div>
              <p className="font-body text-[0.82rem] font-extrabold uppercase tracking-[0.14em] text-[#2B0F19]">
                {t.footer.resourcesHeading}
              </p>
              <ul className="mt-5 space-y-3.5 text-[0.93rem] font-medium text-[var(--footer-muted)]">
                <li>
                  <a
                    href={profileConfig.cv.src}
                    download={profileConfig.cv.downloadName}
                    data-testid="footer-download-cv"
                    className="inline-flex items-center gap-2 hover:text-[#2B0F19]"
                  >
                    <Download className="h-4 w-4 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.footer.downloadCv}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profileConfig.mailtoUrl}
                    className="inline-flex items-center gap-2 hover:text-[#2B0F19]"
                  >
                    <Mail className="h-4 w-4 text-[#8F1D3E]" aria-hidden="true" />
                    <span>{t.footer.contactViaEmail}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Hairline Bar with ──── ✦ ──── Ornament */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--footer-border)] pt-6 text-xs font-medium text-[var(--footer-muted)] sm:flex-row">
            <p>
              © {year} Sabrian Eka Putra. {t.footer.rights}
            </p>

            <div className="flex items-center gap-3 text-[#8F1D3E]" aria-hidden="true">
              <span className="h-px w-10 bg-[#C58B98]" />
              <span>✦</span>
              <span className="h-px w-10 bg-[#C58B98]" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
