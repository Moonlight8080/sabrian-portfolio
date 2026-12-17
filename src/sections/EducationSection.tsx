import { GraduationCap, Globe, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Reveal } from "@/components/ui/Reveal";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {t.education.eyebrow}
          </p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {t.education.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* University Degree Card */}
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* Crisp white badge for UIN square crest */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-2 shadow-xs">
                  <img
                    src={profileConfig.editorialImages.uinLogo}
                    alt={t.education.uinLogoAlt}
                    width={554}
                    height={554}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.education.period}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {t.education.degree}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">
                    {t.education.university}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.education.location}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.education.narrative.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Leadership & Languages */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delayMs={60}>
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                    {t.education.leadershipHeading}
                  </h3>
                </div>

                <ul className="mt-4 space-y-4">
                  {t.education.leadership.map((item) => (
                    <li
                      key={`${item.role}-${item.organization}`}
                      className="border-l-2 border-[var(--border-strong)] pl-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[var(--text-primary)]">
                          {item.role}
                        </p>
                        <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[var(--accent)]">
                        {item.organization}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delayMs={110}>
              <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em]">
                    {t.education.languagesHeading}
                  </h3>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.education.languages.map((langItem) => (
                    <li
                      key={langItem.name}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3"
                    >
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {langItem.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {langItem.proficiency}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
