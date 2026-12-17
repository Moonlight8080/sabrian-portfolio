import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="education-heading"
          className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
        >
          {t.education.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-[var(--border)] pt-10 lg:grid-cols-12">
          {/* Academic Degree */}
          <article className="lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2">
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
                <p className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                  {t.education.period} · {t.education.location}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {t.education.degree}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                  {t.education.university}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
              {t.education.narrative.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Leadership & Languages */}
          <div className="space-y-8 border-t border-[var(--border)] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {t.education.leadershipHeading}
              </h3>
              <ul className="mt-4 divide-y divide-[var(--border)]">
                {t.education.leadership.map((item) => (
                  <li key={`${item.role}-${item.organization}`} className="py-4 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {item.role}
                      </p>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--accent)]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border)] pt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {t.education.languagesHeading}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.education.languages.map((langItem) => (
                  <li key={langItem.name}>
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
          </div>
        </div>
      </div>
    </section>
  );
}
