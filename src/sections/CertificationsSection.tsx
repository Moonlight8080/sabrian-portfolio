import { useState } from "react";
import { ExternalLink, Maximize2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import type { CertificationItem } from "@/i18n/types";

type CertFilter = "all" | CertificationItem["filterGroup"];

export function CertificationsSection() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<CertFilter>("all");
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  const visibleCerts =
    activeFilter === "all"
      ? t.certifications.items
      : t.certifications.items.filter((item) => item.filterGroup === activeFilter);

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="credentials-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            {t.certifications.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.certifications.subheading}
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter certifications"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {t.certifications.filters.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                    : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 12 Real Visual Certificate Archive */}
        <div
          data-testid="certifications-grid"
          className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              data-testid={`cert-card-${cert.id}`}
              className="group flex h-full flex-col border-t border-[var(--border)] pt-5"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`${t.certifications.viewCertificate}: ${cert.title}`}
                data-testid={`open-cert-${cert.id}`}
                className="relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2 text-left transition-colors group-hover:border-[var(--border-strong)] cursor-pointer"
              >
                <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-lg">
                  <img
                    src={cert.image}
                    alt={cert.imageAlt}
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-contrast)]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent)]">
                      {cert.category}
                    </span>
                    <span className="tabular-nums">{cert.dateLabel}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-xs font-semibold text-[var(--accent)] underline-offset-4 hover:underline cursor-pointer"
                  >
                    {t.certifications.viewCertificate}
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>{t.certifications.verifyCredential}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Resolution Certificate Lightbox Modal */}
      <Modal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        titleId="cert-modal-title"
        closeLabel={t.certifications.modalClose}
        size="wide"
      >
        {selectedCert && (
          <div className="space-y-5 pr-2">
            <p className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
              {selectedCert.category} · {t.certifications.issuedLabel}: {selectedCert.dateLabel}
            </p>

            <div>
              <h3
                id="cert-modal-title"
                className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                {selectedCert.issuer}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2 sm:p-3">
              <img
                src={selectedCert.image}
                alt={selectedCert.imageAlt}
                width={selectedCert.imageWidth}
                height={selectedCert.imageHeight}
                className="mx-auto max-h-[54vh] w-full object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedCert.summary}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              {selectedCert.credentialId ? (
                <p className="font-mono text-xs text-[var(--text-secondary)]">
                  <span className="text-[var(--text-muted)]">
                    {t.certifications.credentialIdLabel}:{" "}
                  </span>
                  <strong className="text-[var(--text-primary)]">
                    {selectedCert.credentialId}
                  </strong>
                </p>
              ) : (
                <span />
              )}

              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--accent-solid)] px-4 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-95"
                >
                  <span>{t.certifications.verifyCredential}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
