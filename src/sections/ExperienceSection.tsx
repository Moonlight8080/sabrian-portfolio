import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const { t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    [t.experience.items[0]?.id ?? "pramita"]: true,
  }));

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {t.experience.eyebrow}
              </p>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                {t.experience.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.experience.subheading}
              </p>
            </div>

            <a
              href="#skills"
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              <span>{t.experience.exploreSkillsCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Luminous Blue Laser Timeline */}
        <div className="relative mt-12">
          {/* Vertical laser line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 hidden w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border-strong)] to-transparent sm:block"
          />

          <ol className="space-y-6">
            {t.experience.items.map((item, idx) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <li key={item.id} className="relative sm:pl-12">
                  {/* Luminous Bullseye Node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-7 left-[9px] hidden h-[15px] w-[15px] items-center justify-center rounded-full border-2 sm:flex",
                      idx === 0
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_0_5px_var(--accent-soft)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-surface)]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        idx === 0 ? "bg-[var(--accent)]" : "bg-[var(--text-muted)]"
                      )}
                    />
                  </span>

                  <Reveal delayMs={Math.min(idx * 45, 220)}>
                    <article className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)] sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                              {item.domainTag}
                            </span>
                            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                              {item.type}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.35rem]">
                            {item.role}
                          </h3>
                          <p className="text-sm font-semibold text-[var(--accent)]">
                            {item.organization}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-1 sm:items-end">
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {item.location} · {item.workMode}
                            </span>
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                        {item.summary}
                      </p>

                      {/* Progressive disclosure */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {item.tools.slice(0, isExpanded ? item.tools.length : 4).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`exp-details-${item.id}`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? t.experience.hideDetails
                              : t.experience.showDetails}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isExpanded && (
                        <div
                          id={`exp-details-${item.id}`}
                          className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
                        >
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                            {t.experience.responsibilitiesLabel}
                          </p>
                          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.responsibilities.map((bullet) => (
                              <li key={bullet.slice(0, 32)} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
