import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import type { SkillLevel } from "@/i18n/types";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const LEVEL_BADGE_STYLES: Record<SkillLevel, string> = {
  practiced: "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25",
  familiar: "bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]",
  developing: "bg-[var(--bg-canvas)] text-[var(--text-muted)] border border-[var(--border-subtle)]",
};

export function SkillsSection() {
  const { t } = useLanguage();
  const [activeGroupId, setActiveGroupId] = useState<string>(t.skills.groups[0]?.id ?? "hr-admin");

  const activeGroup =
    t.skills.groups.find((group) => group.id === activeGroupId) ?? t.skills.groups[0];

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

        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
          {(["practiced", "familiar", "developing"] as const).map((level) => (
            <span
              key={level}
              className={cn("rounded-full px-3 py-1 font-medium", LEVEL_BADGE_STYLES[level])}
            >
              {t.skills.levelLegend[level]}
            </span>
          ))}
        </div>

        {/* Interactive Split Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Category Selector */}
          <div
            role="tablist"
            aria-label={t.skills.heading}
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {t.skills.groups.map((group) => {
              const isSelected = activeGroup?.id === group.id;
              return (
                <button
                  key={group.id}
                  role="tab"
                  type="button"
                  id={`skill-tab-${group.id}`}
                  aria-selected={isSelected}
                  aria-controls={`skill-panel-${group.id}`}
                  onClick={() => setActiveGroupId(group.id)}
                  className={cn(
                    "min-h-[48px] shrink-0 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer lg:w-full",
                    isSelected
                      ? "border-[var(--accent-solid)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]"
                      : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]"
                  )}
                >
                  <span className="block font-display text-sm font-semibold sm:text-base">
                    {group.title}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-[var(--text-muted)] lg:block">
                    {group.skills.length} capabilities
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          {activeGroup && (
            <div
              role="tabpanel"
              id={`skill-panel-${activeGroup.id}`}
              aria-labelledby={`skill-tab-${activeGroup.id}`}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-sm)] sm:p-8 lg:col-span-7"
            >
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {activeGroup.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeGroup.subtitle}
              </p>

              <ul className="mt-6 divide-y divide-[var(--border-subtle)]">
                {activeGroup.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-[var(--text-primary)] sm:text-base">
                      {skill.name}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-medium",
                        LEVEL_BADGE_STYLES[skill.level]
                      )}
                    >
                      {t.skills.levelLegend[skill.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
