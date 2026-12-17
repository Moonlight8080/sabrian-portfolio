import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profileConfig.contactEmail);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Direct Email Headline & Actions */}
          <div className="lg:col-span-7">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              {t.contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              {t.contact.subheading}
            </p>

            <div className="mt-8 border-t border-[var(--border-strong)] pt-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {t.contact.emailLabel}
              </p>
              <a
                href={profileConfig.mailtoUrl}
                data-testid="contact-email-link"
                className="mt-2 block break-all font-display text-2xl font-bold tracking-tight text-[var(--accent)] underline-offset-4 hover:underline sm:text-3xl"
              >
                {profileConfig.contactEmail}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={profileConfig.mailtoUrl}
                  data-testid="contact-email-cta"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-solid-hover)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailMeCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-testid="contact-copy-email"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {copied ? t.contact.copiedFeedback : t.contact.copyEmailCta}
                  </span>
                </button>
              </div>

              <span className="sr-only" role="status" aria-live="polite">
                {copied ? t.contact.copiedFeedback : ""}
              </span>
            </div>
          </div>

          {/* Right: Hairline-Divided Channels (LinkedIn, CV PDF, Location & Focus) */}
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5">
            <a
              href={profileConfig.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-linkedin-link"
              className="group flex items-center justify-between gap-4 py-5"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {t.contact.linkedInLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {t.contact.linkedInCta}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  linkedin.com/in/sabrianeka
                </p>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>

            <a
              href={profileConfig.cv.src}
              download={profileConfig.cv.downloadName}
              data-testid="contact-download-cv"
              className="group flex items-center justify-between gap-4 py-5"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {t.contact.cvLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                  {t.contact.cvCta}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {profileConfig.cv.downloadName}
                </p>
              </div>
              <Download
                className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>

            <div className="py-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {t.contact.locationLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {t.contact.locationValue}
              </p>
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {t.contact.focusLabel}
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {t.contact.focusValue}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
