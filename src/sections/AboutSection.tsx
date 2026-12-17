import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {t.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 max-w-4xl font-display text-3xl font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          >
            {t.about.manifestoLead}{" "}
            <span className="text-[var(--accent)]">{t.about.manifestoAccent}</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Story & Focus Areas */}
          <div className="space-y-6 lg:col-span-7">
            <Reveal delayMs={60}>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {t.about.heading}
              </h3>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {t.about.focusLabel}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {t.about.focusItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Verified Operational Outcomes */}
          <div className="lg:col-span-5">
            <Reveal delayMs={100}>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {t.about.metricsHeading}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {t.about.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-3xl font-bold tracking-tight text-[var(--accent)] tabular-nums">
                        {metric.value}
                      </span>
                      <span className="text-right text-sm font-semibold text-[var(--text-primary)]">
                        {metric.label}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {metric.context}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
