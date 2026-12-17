import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";

export function EducationSection() {
  const { t } = useLanguage();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2
          id="education-heading"
          className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
        >
          {t.education.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* University Card */}
          <article className="latasya-card rounded-[22px] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.2)] bg-white p-2">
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
                <p className="font-mono text-xs font-semibold text-[#FF7597] tabular-nums">
                  {t.education.period} · {t.education.location}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#F8F3F1] sm:text-2xl">
                  {t.education.degree}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-[#FDE2E8]">
                  {t.education.university}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3.5 text-sm leading-relaxed text-[#EFE6E4]/88 sm:text-[0.95rem]">
              {t.education.narrative.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Leadership & Languages */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="latasya-card rounded-[22px] p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                {t.education.leadershipHeading}
              </h3>
              <ul className="mt-4 divide-y divide-[rgba(253,226,232,0.1)]">
                {t.education.leadership.map((item) => (
                  <li key={`${item.role}-${item.organization}`} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-[#F8F3F1]">{item.role}</p>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#FDE2E8]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#EFE6E4]/82">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="latasya-card rounded-[22px] p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF7597]">
                {t.education.languagesHeading}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.education.languages.map((langItem) => (
                  <li
                    key={langItem.name}
                    className="rounded-2xl border border-[rgba(253,226,232,0.12)] bg-[rgba(21,11,14,0.55)] px-4 py-3"
                  >
                    <p className="text-sm font-bold text-[#F8F3F1]">{langItem.name}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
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
