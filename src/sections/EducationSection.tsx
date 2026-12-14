import { useState } from "react";
import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import type { CertificationItem } from "@/i18n/types";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection() {
  const { t } = useLanguage();
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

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

        {/* University + Campus Photo */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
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

          <Reveal className="lg:col-span-5" delayMs={80}>
            <div className="h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              <img
                src={profileConfig.editorialImages.campusArchitecture}
                alt={t.education.campusAlt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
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

        {/* All 9 Certifications */}
        <Reveal className="mt-14 border-t border-[var(--border-subtle)] pt-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>09 Verified Credentials</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.education.certificationsHeading}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.education.certificationsSubheading}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.education.certifications.map((cert) => (
              <li key={cert.id}>
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  data-testid={`cert-item-${cert.id}`}
                  className="flex h-full w-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 text-left transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--accent)]">{cert.category}</span>
                      <span className="text-[var(--text-muted)]">{cert.year}</span>
                    </div>
                    <h4 className="mt-2.5 font-display text-base font-bold leading-snug text-[var(--text-primary)] line-clamp-3">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
                    <span className="truncate font-medium text-[var(--text-muted)]">
                      {cert.issuer}
                    </span>
                    <span className="shrink-0 font-semibold text-[var(--accent)]">
                      {t.education.viewCertificate}
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Certification Detail Modal */}
      <Modal
        open={activeCert !== null}
        onClose={() => setActiveCert(null)}
        titleId="cert-modal-title"
        closeLabel={t.projects.modalClose}
      >
        {activeCert && (
          <div className="pr-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              {activeCert.category} · {activeCert.year}
            </p>
            <h3
              id="cert-modal-title"
              className="mt-2 font-display text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl"
            >
              {activeCert.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
              {activeCert.issuer}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {activeCert.summary}
            </p>
            <p className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs leading-relaxed text-[var(--text-muted)]">
              {t.education.certModalNote}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
