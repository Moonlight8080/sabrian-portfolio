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
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="awards-heading"
            className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
          >
            {t.awards.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
            {t.awards.subheading}
          </p>
        </div>

        <div
          data-testid="awards-grid"
          className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2"
        >
          {t.awards.items.map((award) => (
            <article
              key={award.id}
              data-testid={`award-card-${award.id}`}
              className="latasya-card group flex h-full flex-col overflow-hidden rounded-[22px] p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
            >
              <div className="mb-3.5 flex items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(253,226,232,0.22)] bg-[#B83253]/30 px-3 py-1 font-semibold text-[#FDE2E8]">
                  <Trophy className="h-3.5 w-3.5 text-[#FDE2E8]" aria-hidden="true" />
                  <span>{award.rank}</span>
                </span>
                <span className="text-[var(--text-muted)] tabular-nums">
                  {award.dateLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAward(award)}
                aria-label={`${t.awards.viewAward}: ${award.title}`}
                data-testid={`open-award-${award.id}`}
                className="relative block w-full overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.14)] bg-[rgba(21,11,14,0.8)] p-3 text-left cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                  <picture>
                    <source srcSet={award.image.replace(/\.jpg$/i, ".webp")} type="image/webp" />
                    <img
                      src={award.image}
                      alt={award.imageAlt}
                      width={award.imageWidth}
                      height={award.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </picture>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(253,226,232,0.28)] bg-[#1C0F13]/90 text-[#FDE2E8] transition-colors group-hover:bg-[#B83253] group-hover:text-white"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <div className="mt-5 flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold leading-snug text-[#F8F3F1]">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#FDE2E8]">
                    {award.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#EFE6E4]/88">
                    {award.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(253,226,232,0.1)] pt-4">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {award.eventContext}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedAward(award)}
                    className="text-xs font-semibold text-[#FDE2E8] underline-offset-4 hover:underline cursor-pointer"
                  >
                    {t.awards.viewAward}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Award Preview Modal */}
      <Modal
        open={Boolean(selectedAward)}
        onClose={() => setSelectedAward(null)}
        titleId="award-modal-title"
        closeLabel={t.awards.modalClose}
        size="wide"
      >
        {selectedAward && (
          <div className="space-y-5 pr-2">
            <p className="font-mono text-xs font-semibold text-[#FF7597] tabular-nums">
              {selectedAward.rank} · {t.awards.dateLabel}: {selectedAward.dateLabel}
            </p>

            <div>
              <h3
                id="award-modal-title"
                className="font-display text-xl font-bold tracking-tight text-[#FDE2E8] sm:text-2xl"
              >
                {selectedAward.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#EFE6E4]/85">
                {selectedAward.issuer}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.18)] bg-white p-2 sm:p-3">
              <picture>
                <source srcSet={selectedAward.image.replace(/\.jpg$/i, ".webp")} type="image/webp" />
                <img
                  src={selectedAward.image}
                  alt={selectedAward.imageAlt}
                  width={selectedAward.imageWidth}
                  height={selectedAward.imageHeight}
                  className="mx-auto max-h-[54vh] w-full object-contain"
                />
              </picture>
            </div>

            <p className="text-sm leading-relaxed text-[#EFE6E4]/90">
              {selectedAward.description}
            </p>

            {selectedAward.credentialId && (
              <p className="border-t border-[rgba(253,226,232,0.12)] pt-3 font-mono text-xs text-[var(--text-muted)]">
                <span>{t.awards.charterNumberLabel}: </span>
                <strong className="text-[#FDE2E8]">{selectedAward.credentialId}</strong>
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
