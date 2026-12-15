import { useState } from "react";
import {
  Award,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Maximize2,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { assetManifest } from "@/data/assetManifest";
import type { CertificationItem } from "@/i18n/types";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SafeExternalLink } from "@/components/ui/SafeExternalLink";

export function EducationSection() {
  const { t } = useLanguage();
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const visualCerts = t.education.certifications.filter((cert) => Boolean(cert.image));
  const textOnlyCerts = t.education.certifications.filter((cert) => !cert.image);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.education.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="mt-3 max-w-3xl font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.education.heading}
          </h2>
        </Reveal>

        {/* University Narrative + Official UIN Crest Emblem Card */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <article className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{t.education.period}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.education.university}
              </h3>
              <p className="mt-1.5 text-base font-semibold text-[var(--text-secondary)]">
                {t.education.degree}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{t.education.location}</p>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {t.education.narrative.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4" delayMs={80}>
            <figure className="flex h-full flex-col items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 text-center">
              <div className="flex h-44 w-44 items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 shadow-[var(--shadow-sm)] sm:h-48 sm:w-48">
                <img
                  src={assetManifest.editorial.uinLogo.src}
                  alt={t.education.uinLogoAlt}
                  width={assetManifest.editorial.uinLogo.width}
                  height={assetManifest.editorial.uinLogo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-4 text-xs font-medium text-[var(--text-muted)]">
                {t.education.uinCrestCaption}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Leadership & Languages */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <h3>{t.education.leadershipHeading}</h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {t.education.leadership.map((item) => (
                  <article
                    key={item.role}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
                  >
                    <p className="text-xs font-semibold text-[var(--accent)]">{item.period}</p>
                    <h4 className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
                      {item.role}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-4" delayMs={80}>
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <h3>{t.education.languagesHeading}</h3>
              </div>

              <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                {t.education.languages.map((langItem) => (
                  <li key={langItem.name} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {langItem.name}
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {langItem.proficiency}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Visual Certificate Archive Gallery */}
        <div
          id="credentials"
          className="mt-16 scroll-mt-24 border-t border-[var(--border-subtle)] pt-14"
        >
          <Reveal>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{t.education.credentialsEyebrow}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                  {t.education.certificationsHeading}
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.education.certificationsSubheading}
              </p>
            </div>
          </Reveal>

          {/* 10 Real Visual Certificate Cards */}
          <ul
            data-testid="certificate-gallery"
            className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visualCerts.map((cert, idx) => (
              <li key={cert.id}>
                <Reveal delayMs={Math.min(idx * 35, 180)} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]">
                    {/* Clickable Uncropped Certificate Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      data-testid={`cert-item-${cert.id}`}
                      aria-label={`${t.education.viewCertificate}: ${cert.title}`}
                      className="relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5 text-left cursor-pointer focus-visible:outline-offset-[-3px]"
                    >
                      <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-lg bg-white shadow-xs">
                        <img
                          src={cert.image}
                          alt={cert.imageAlt || cert.title}
                          width={cert.imageWidth ?? 1683}
                          height={cert.imageHeight ?? 1190}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm transition-transform group-hover:scale-105"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    {/* Concise Editorial Card Metadata */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[var(--accent)]">
                            {cert.category}
                          </span>
                          <span className="text-[var(--text-muted)]">{cert.dateLabel}</span>
                        </div>

                        <h4 className="mt-2 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                          {cert.title}
                        </h4>

                        <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                          {cert.issuer}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs">
                        <button
                          type="button"
                          onClick={() => setActiveCert(cert)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                        >
                          <span>{t.education.viewCertificate}</span>
                        </button>

                        {cert.verifyUrl && (
                          <SafeExternalLink
                            href={cert.verifyUrl}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          >
                            <span>{t.education.verifyCredential}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </SafeExternalLink>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* 2 Additional Verified Records Without Attached Scans (Honest Distinction) */}
          {textOnlyCerts.length > 0 && (
            <div className="mt-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                <FileText className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <h4>{t.education.additionalCredentialsHeading}</h4>
              </div>

              <ul
                data-testid="certificate-text-only-list"
                className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {textOnlyCerts.map((cert) => (
                  <li
                    key={cert.id}
                    className="flex flex-col justify-between rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[var(--accent)]">{cert.category}</span>
                        <span className="text-[var(--text-muted)]">{cert.dateLabel}</span>
                      </div>
                      <p className="mt-1.5 font-display text-sm font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                    </div>
                    <p className="mt-3 text-[11px] font-medium text-[var(--text-muted)]">
                      {t.education.scanNotAttachedLabel}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox Modal */}
      <Modal
        open={activeCert !== null}
        onClose={() => setActiveCert(null)}
        titleId="cert-modal-title"
        closeLabel={t.education.certModalClose}
        size="wide"
      >
        {activeCert && (
          <div className="pr-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              {activeCert.category} · {activeCert.dateLabel}
            </p>
            <h3
              id="cert-modal-title"
              className="mt-1.5 font-display text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl"
            >
              {activeCert.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
              {activeCert.issuer}
            </p>

            {activeCert.image && (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2 sm:p-3">
                <img
                  src={activeCert.image}
                  alt={activeCert.imageAlt || activeCert.title}
                  width={activeCert.imageWidth ?? 1683}
                  height={activeCert.imageHeight ?? 1190}
                  className="mx-auto max-h-[54vh] w-auto max-w-full rounded-lg bg-white object-contain shadow-sm"
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeCert.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 pb-1 text-xs">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[var(--text-muted)]">
                <span>
                  <strong className="font-semibold text-[var(--text-primary)]">
                    {t.education.issuedLabel}:
                  </strong>{" "}
                  {activeCert.dateLabel}
                </span>
                {activeCert.credentialId && (
                  <span>
                    <strong className="font-semibold text-[var(--text-primary)]">
                      {t.education.credentialIdLabel}:
                    </strong>{" "}
                    <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[var(--text-primary)]">
                      {activeCert.credentialId}
                    </code>
                  </span>
                )}
              </div>

              {activeCert.verifyUrl && (
                <SafeExternalLink
                  href={activeCert.verifyUrl}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--accent-solid)] px-4 font-semibold text-[var(--accent-contrast)] transition-colors hover:bg-[var(--accent-solid-hover)]"
                >
                  <span>{t.education.verifyCredential}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </SafeExternalLink>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
