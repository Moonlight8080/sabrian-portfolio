import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { SkillLevel } from "@/i18n/types";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const LEVEL_DOT_STYLES: Record<SkillLevel, string> = {
  practiced: "bg-[var(--accent-solid)]",
  familiar: "bg-[var(--text-secondary)]",
  developing: "bg-[var(--border-strong)]",
};

const LEVEL_BADGE_STYLES: Record<SkillLevel, string> = {
  practiced: "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25",
  familiar: "bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]",
  developing: "bg-[var(--bg-canvas)] text-[var(--text-muted)] border border-[var(--border-subtle)]",
};

export function SkillsSection() {
  const { t } = useLanguage();
  const [selectedGroupId, setSelectedGroupId] = useState<string>("all");

  const visibleGroups =
    selectedGroupId === "all"
      ? t.skills.groups
      : t.skills.groups.filter((group) => group.id === selectedGroupId);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.skills.eyebrow}
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              {t.skills.heading}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.skills.subheading}
            </p>
          </div>
        </Reveal>

        {/* Honest Practice Legend */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          {(["practiced", "familiar", "developing"] as const).map((level) => (
            <span
              key={level}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium",
                LEVEL_BADGE_STYLES[level]
              )}
            >
              <span
                className={cn("h-2 w-2 rounded-full", LEVEL_DOT_STYLES[level])}
                aria-hidden="true"
              />
              <span>{t.skills.levelLegend[level]}</span>
            </span>
          ))}
        </div>

        {/* Interactive Domain Filter Pills */}
        <div
          role="group"
          aria-label={t.skills.heading}
          className="mt-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedGroupId("all")}
            aria-pressed={selectedGroupId === "all"}
            data-testid="skill-filter-all"
            className={cn(
              "min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer",
              selectedGroupId === "all"
                ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            )}
          >
            {t.skills.allFilterLabel}
          </button>

          {t.skills.groups.map((group) => {
            const isSelected = selectedGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroupId(group.id)}
                aria-pressed={isSelected}
                data-testid={`skill-filter-${group.id}`}
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer",
                  isSelected
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display text-xs font-bold",
                    isSelected ? "text-[var(--accent-contrast)]/80" : "text-[var(--accent)]"
                  )}
                >
                  {group.code}
                </span>
                <span>{group.title}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Brand-Logo Domain Panels */}
        <div
          className={cn(
            "mt-8 grid grid-cols-1 gap-6",
            visibleGroups.length > 1 ? "md:grid-cols-2" : "max-w-4xl"
          )}
        >
          {visibleGroups.map((group, idx) => (
            <Reveal key={group.id} delayMs={Math.min(idx * 40, 160)}>
              <article
                data-testid={`skill-group-${group.id}`}
                className="flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-7"
              >
                <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <p className="font-display text-xs font-bold tracking-[0.18em] text-[var(--accent)]">
                      {group.code} / 0{t.skills.groups.length}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.subtitle}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent)] shadow-[var(--shadow-sm)]">
                        <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold leading-snug text-[var(--text-primary)]">
                          {skill.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                          <span
                            className={cn("h-1.5 w-1.5 shrink-0 rounded-full", LEVEL_DOT_STYLES[skill.level])}
                            aria-hidden="true"
                          />
                          <span>{t.skills.levelLegend[skill.level]}</span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
