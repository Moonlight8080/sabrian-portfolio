import { useState } from "react";
import { Calendar, Maximize2, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import type { AwardItem } from "@/i18n/types";

export function AwardsSection() {
  const { t } = useLanguage();
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              {t.awards.eyebrow}
            </p>
            <h2
              id="awards-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {t.awards.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.awards.subheading}
            </p>
          </div>
        </Reveal>

        <div
          data-testid="awards-grid"
          className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          {t.awards.items.map((award, idx) => (
            <Reveal key={award.id} delayMs={idx * 70}>
              <article
                data-testid={`award-card-${award.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Award Charter / Certificate Scan */}
                <button
                  type="button"
                  onClick={() => setSelectedAward(award)}
                  aria-label={`${t.awards.viewAward}: ${award.title}`}
                  data-testid={`open-award-${award.id}`}
                  className="relative block w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-left cursor-pointer"
                >
                  <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-2xl bg-white p-2 shadow-xs">
                    <img
                      src={award.image}
                      alt={award.imageAlt}
                      width={award.imageWidth}
                      height={award.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-6 bottom-6 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 text-[var(--text-primary)] shadow-xs transition-colors group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-contrast)]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                {/* Award Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-solid)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-contrast)]">
                        <Trophy className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                        <span>{award.rank}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-muted)] tabular-nums">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{award.dateLabel}</span>
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                      {award.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {award.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {award.eventContext}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedAward(award)}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      {t.awards.viewAward}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Award Charter Lightbox Modal */}
      <Modal
        open={Boolean(selectedAward)}
        onClose={() => setSelectedAward(null)}
        titleId="award-modal-title"
        closeLabel={t.awards.modalClose}
        size="wide"
      >
        {selectedAward && (
          <div className="space-y-5 pr-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-solid)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-contrast)]">
                <Trophy className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>{selectedAward.rank}</span>
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
                {t.awards.dateLabel}: {selectedAward.dateLabel}
              </span>
            </div>

            <div>
              <h3
                id="award-modal-title"
                className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {selectedAward.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                {selectedAward.issuer}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-2 sm:p-3">
              <img
                src={selectedAward.image}
                alt={selectedAward.imageAlt}
                width={selectedAward.imageWidth}
                height={selectedAward.imageHeight}
                className="mx-auto max-h-[54vh] w-full object-contain"
              />
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedAward.description}
            </p>

            {selectedAward.credentialId && (
              <p className="border-t border-[var(--border-subtle)] pt-3 font-mono text-xs text-[var(--text-secondary)]">
                <span className="text-[var(--text-muted)]">
                  {t.awards.charterNumberLabel}:{" "}
                </span>
                <strong className="text-[var(--text-primary)]">
                  {selectedAward.credentialId}
                </strong>
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
