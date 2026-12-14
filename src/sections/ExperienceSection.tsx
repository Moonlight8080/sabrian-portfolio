import { useState } from "react";
import { ChevronDown, ChevronUp, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const { t } = useLanguage();
  // First two roles expanded by default so key depth is immediately readable
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "pramita-hr": true,
    "bps-se2026": true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.experience.eyebrow}
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              {t.experience.heading}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.experience.subheading}
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 space-y-6">
          {t.experience.items.map((item, index) => {
            const isExpanded = Boolean(expandedIds[item.id]);
            const panelId = `exp-panel-${item.id}`;

            return (
              <li key={item.id}>
                <Reveal delayMs={Math.min(index * 40, 200)}>
                  <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)] sm:p-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                      {/* Left Period & Meta */}
                      <div className="lg:col-span-4">
                        <p className="font-display text-sm font-semibold text-[var(--accent)]">
                          {item.period}
                        </p>
                        <p className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                          {item.organization}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-medium text-[var(--text-secondary)]">
                            {item.type}
                          </span>
                          <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-medium text-[var(--text-secondary)]">
                            {item.workMode}
                          </span>
                        </div>
                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.location}</span>
                        </p>
                      </div>

                      {/* Right Role & Details */}
                      <div className="lg:col-span-8">
                        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {item.summary}
                        </p>

                        {/* Tools */}
                        <div className="mt-4 flex flex-wrap gap-2" aria-label={t.experience.toolsLabel}>
                          {item.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        {/* Progressive Disclosure Button */}
                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                          >
                            <span>
                              {isExpanded ? t.experience.hideDetails : t.experience.showDetails}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        {/* Responsibilities List */}
                        <div
                          id={panelId}
                          hidden={!isExpanded}
                          className={cn("mt-5 border-t border-[var(--border-subtle)] pt-5")}
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-muted)]">
                            {t.experience.responsibilitiesLabel}
                          </p>
                          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.responsibilities.map((resp, rIdx) => (
                              <li key={rIdx} className="flex gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-solid)]"
                                  aria-hidden="true"
                                />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
