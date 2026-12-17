import { useState } from "react";
import { Maximize2, Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Modal } from "@/components/ui/Modal";
import type { AwardItem } from "@/i18n/types";

export function AwardsSection() {
  const { t } = useLanguage();
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="awards-heading"
            className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
          >
            {t.awards.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {t.awards.subheading}
          </p>
        </div>

        <div
          data-testid="awards-grid"
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2"
        >
          {t.awards.items.map((award) => (
            <article
              key={award.id}
              data-testid={`award-card-${award.id}`}
              className="group flex h-full flex-col border-t border-[var(--border-strong)] pt-6"
            >
              <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{award.rank}</span>
                </span>
                <span className="tabular-nums">{award.dateLabel}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAward(award)}
                aria-label={`${t.awards.viewAward}: ${award.title}`}
                data-testid={`open-award-${award.id}`}
                className="relative block w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 text-left transition-colors group-hover:border-[var(--border-strong)] sm:p-4 cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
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
                  className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors group-hover:bg-[var(--accent-solid)] group-hover:text-[var(--accent-contrast)]"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                    {award.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {award.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {award.eventContext}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAward(award)}
                    className="text-xs font-semibold text-[var(--accent)] underline-offset-4 hover:underline cursor-pointer"
                  >
                    {t.awards.viewAward}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Award Lightbox Modal */}
      <Modal
        open={Boolean(selectedAward)}
        onClose={() => setSelectedAward(null)}
        titleId="award-modal-title"
        closeLabel={t.awards.modalClose}
        size="wide"
      >
        {selectedAward && (
          <div className="space-y-5 pr-2">
            <p className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
              {selectedAward.rank} · {t.awards.dateLabel}: {selectedAward.dateLabel}
            </p>

            <div>
              <h3
                id="award-modal-title"
                className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {selectedAward.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                {selectedAward.issuer}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2 sm:p-3">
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
              <p className="border-t border-[var(--border)] pt-3 font-mono text-xs text-[var(--text-secondary)]">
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
