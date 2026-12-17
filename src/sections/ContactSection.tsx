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
      className="bg-[var(--bg-canvas)] pt-20 pb-28 sm:pt-24 sm:pb-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Direct Email Card */}
          <div className="latasya-card flex flex-col justify-between rounded-[24px] p-7 sm:p-9 lg:col-span-7">
            <div>
              <h2
                id="contact-heading"
                className="font-script text-[clamp(2.8rem,6vw,4.8rem)] leading-[1.05] text-[#FDE2E8]"
              >
                {t.contact.heading}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EFE6E4]/88 sm:text-base">
                {t.contact.subheading}
              </p>
            </div>

            <div className="mt-8 border-t border-[rgba(253,226,232,0.12)] pt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                {t.contact.emailLabel}
              </p>
              <a
                href={profileConfig.mailtoUrl}
                data-testid="contact-email-link"
                className="mt-2 block break-all font-display text-2xl font-bold tracking-tight text-[#FDE2E8] underline-offset-4 hover:underline sm:text-3xl"
              >
                {profileConfig.contactEmail}
              </a>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={profileConfig.mailtoUrl}
                  data-testid="contact-email-cta"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#B83253] px-6 text-sm font-bold text-white transition-colors hover:bg-[#CF3D61]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.emailMeCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-testid="contact-copy-email"
                  className="latasya-glass-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#4ade80]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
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

          {/* LinkedIn + CV + Location Stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <a
              href={profileConfig.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-linkedin-link"
              className="latasya-card group flex items-center justify-between gap-4 rounded-[22px] p-5"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                  {t.contact.linkedInLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#F8F3F1] group-hover:text-[#FDE2E8]">
                  {t.contact.linkedInCta}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  linkedin.com/in/sabrianeka
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FDE2E8]" aria-hidden="true" />
            </a>

            <a
              href={profileConfig.cv.src}
              download={profileConfig.cv.downloadName}
              data-testid="contact-download-cv"
              className="latasya-card group flex items-center justify-between gap-4 rounded-[22px] p-5"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                  {t.contact.cvLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-[#F8F3F1] group-hover:text-[#FDE2E8]">
                  {t.contact.cvCta}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {profileConfig.cv.downloadName}
                </p>
              </div>
              <Download className="h-5 w-5 shrink-0 text-[#FDE2E8]" aria-hidden="true" />
            </a>

            <div className="latasya-card rounded-[22px] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                {t.contact.locationLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F8F3F1]">
                {t.contact.locationValue}
              </p>
              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                {t.contact.focusLabel}
              </p>
              <p className="mt-1 text-sm text-[#EFE6E4]/85">{t.contact.focusValue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
