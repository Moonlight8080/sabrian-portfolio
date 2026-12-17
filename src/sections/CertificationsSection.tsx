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
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="credentials-heading"
            className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
          >
            {t.certifications.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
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
                  "min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#B83253] text-white"
                    : "border border-[rgba(253,226,232,0.14)] bg-[rgba(35,18,24,0.65)] text-[#FDE2E8]/85 hover:border-[rgba(253,226,232,0.3)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 12 Real Visual Certificate Cards */}
        <div
          data-testid="certifications-grid"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              data-testid={`cert-card-${cert.id}`}
              className="latasya-card group flex h-full flex-col overflow-hidden rounded-[20px] p-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`${t.certifications.viewCertificate}: ${cert.title}`}
                data-testid={`open-cert-${cert.id}`}
                className="relative block w-full overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.14)] bg-white p-2 text-left cursor-pointer"
              >
                <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-lg">
                  <picture>
                    <source srcSet={cert.image.replace(/\.jpg$/i, ".webp")} type="image/webp" />
                    <img
                      src={cert.image}
                      alt={cert.imageAlt}
                      width={cert.imageWidth}
                      height={cert.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </picture>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(253,226,232,0.28)] bg-[#1C0F13]/90 text-[#FDE2E8] transition-colors group-hover:bg-[#B83253] group-hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="font-semibold text-[#FF7597]">{cert.category}</span>
                    <span className="tabular-nums">{cert.dateLabel}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#F8F3F1]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#EFE6E4]/80">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(253,226,232,0.1)] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="text-xs font-semibold text-[#FDE2E8] underline-offset-4 hover:underline cursor-pointer"
                  >
                    {t.certifications.viewCertificate}
                  </button>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDE2E8]/80 transition-colors hover:text-[#FF7597]"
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

      {/* Certificate Preview Modal */}
      <Modal
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
        titleId="cert-modal-title"
        closeLabel={t.certifications.modalClose}
        size="wide"
      >
        {selectedCert && (
          <div className="space-y-5 pr-2">
            <p className="font-mono text-xs font-semibold text-[#FF7597] tabular-nums">
              {selectedCert.category} · {t.certifications.issuedLabel}: {selectedCert.dateLabel}
            </p>

            <div>
              <h3
                id="cert-modal-title"
                className="font-display text-xl font-bold tracking-tight text-[#FDE2E8] sm:text-2xl"
              >
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#EFE6E4]/85">
                {selectedCert.issuer}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.18)] bg-white p-2 sm:p-3">
              <picture>
                <source srcSet={selectedCert.image.replace(/\.jpg$/i, ".webp")} type="image/webp" />
                <img
                  src={selectedCert.image}
                  alt={selectedCert.imageAlt}
                  width={selectedCert.imageWidth}
                  height={selectedCert.imageHeight}
                  className="mx-auto max-h-[54vh] w-full object-contain"
                />
              </picture>
            </div>

            <p className="text-sm leading-relaxed text-[#EFE6E4]/90">
              {selectedCert.summary}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(253,226,232,0.12)] pt-4">
              {selectedCert.credentialId ? (
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  <span>{t.certifications.credentialIdLabel}: </span>
                  <strong className="text-[#FDE2E8]">{selectedCert.credentialId}</strong>
                </p>
              ) : (
                <span />
              )}

              {selectedCert.verifyUrl && (
                <a
                  href={selectedCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#B83253] px-4 text-xs font-semibold text-white transition-opacity hover:opacity-95"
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
