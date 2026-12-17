import { ArrowUp, Download, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-6 overflow-hidden rounded-t-[2.25rem] border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-text)] sm:rounded-t-[3.5rem]">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-10 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Lockup + Summary + Email Pill */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--footer-accent)]"
            >
              <BrandLogo variant="short" inverted />
            </a>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--footer-muted)]">
              SABRIAN EKA PUTRA
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--footer-muted)]">
              {t.footer.summary}
            </p>
            <div className="pt-1">
              <a
                href={profileConfig.mailtoUrl}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.footer.emailMeCta}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--footer-accent)]">
              {t.footer.exploreHeading}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <a href="#about" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#experience" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.experience}
                </a>
              </li>
              <li>
                <a href="#skills" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.skills}
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#credentials" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.credentials}
                </a>
              </li>
              <li>
                <a href="#awards" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.awards}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--footer-accent)]">
              {t.footer.connectHeading}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--footer-muted)]">
              <li>
                <a
                  href={profileConfig.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--footer-text)]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profileConfig.mailtoUrl}
                  className="transition-colors hover:text-[var(--footer-text)]"
                >
                  Email
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-[var(--footer-text)]">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--footer-accent)]">
              {t.footer.resourcesHeading}
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[var(--footer-muted)]">
              <li>
                <a
                  href={profileConfig.cv.src}
                  download={profileConfig.cv.downloadName}
                  data-testid="footer-download-cv"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--footer-text)]"
                >
                  <Download className="h-4 w-4 text-[var(--footer-accent)]" aria-hidden="true" />
                  <span>{t.footer.downloadCv}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileConfig.mailtoUrl}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--footer-text)]"
                >
                  <Mail className="h-4 w-4 text-[var(--footer-accent)]" aria-hidden="true" />
                  <span>{t.footer.contactViaEmail}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--footer-border)] pt-6 text-xs text-[var(--footer-muted)] sm:flex-row">
          <p>
            © {year} Sabrian Eka Putra · {t.footer.rights}
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--footer-border)] px-3.5 py-1.5 text-xs font-medium text-[var(--footer-text)] transition-colors hover:border-[var(--footer-accent)] hover:text-[var(--footer-accent)]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
