import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Briefcase,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Reveal } from "@/components/ui/Reveal";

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
      className="bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Email Primary Panel */}
            <div className="rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {t.contact.eyebrow}
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                {t.contact.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.contact.subheading}
              </p>

              {/* Prominent Direct Email Display */}
              <div className="mt-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={profileConfig.mailtoUrl}
                  data-testid="contact-email-link"
                  className="mt-2 block break-all font-display text-xl font-bold tracking-tight text-[var(--accent)] hover:underline sm:text-2xl"
                >
                  {profileConfig.contactEmail}
                </a>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={profileConfig.mailtoUrl}
                    data-testid="contact-email-cta"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--accent-solid)] px-6 text-sm font-semibold text-[var(--accent-contrast)] shadow-xs transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-deep)]"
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
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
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

            {/* Right Column: LinkedIn, CV Download & Location Context */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* LinkedIn Card */}
              <a
                href={profileConfig.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-linkedin-link"
                className="group flex items-center justify-between gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {t.contact.linkedInLabel}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {t.contact.linkedInCta}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    linkedin.com/in/sabrianeka
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)] transition-colors group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-contrast)]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              {/* CV Download Card */}
              <a
                href={profileConfig.cv.src}
                download={profileConfig.cv.downloadName}
                data-testid="contact-download-cv"
                className="group flex items-center justify-between gap-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {t.contact.cvLabel}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {t.contact.cvCta}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {profileConfig.cv.downloadName}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--accent)] transition-colors group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-contrast)]">
                  <Download className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              {/* Location & Focus Context */}
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {t.contact.locationValue}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <Briefcase
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {t.contact.focusLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {t.contact.focusValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
