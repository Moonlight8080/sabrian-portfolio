import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <blockquote className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <p className="font-serif-editorial text-2xl italic leading-snug text-[var(--text-primary)] sm:text-3xl">
                &ldquo;{t.about.pullQuote}&rdquo;
              </p>
            </blockquote>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Focus Areas Sidebar */}
          <Reveal className="lg:col-span-5" delayMs={80}>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {t.about.focusLabel}
              </h3>
              <ul className="mt-5 divide-y divide-[var(--border-subtle)]">
                {t.about.focusItems.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span
                      className="font-display text-xs font-semibold text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-[var(--text-primary)] sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Verified Operational Metrics */}
        <Reveal className="mt-14 border-t border-[var(--border-subtle)] pt-12" delayMs={120}>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
            {t.about.metricsHeading}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.metrics.map((metric) => (
              <article
                key={metric.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
              >
                <div>
                  <p className="font-display text-4xl font-bold tracking-tight text-[var(--accent)] sm:text-[2.75rem]">
                    {metric.value}
                  </p>
                  <h4 className="mt-2 font-display text-base font-semibold text-[var(--text-primary)]">
                    {metric.label}
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  {metric.context}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
