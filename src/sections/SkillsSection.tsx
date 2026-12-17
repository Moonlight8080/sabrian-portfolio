import { useState } from "react";
import { ChevronLeft, ChevronRight, Download, LayoutGrid, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Reveal } from "@/components/ui/Reveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { cn } from "@/lib/utils";
import type { SkillGroup } from "@/i18n/types";

function SkillGroupStage({
  group,
  levelLegend,
  competencyStackLabel,
  operationalFocusLabel,
}: {
  group: SkillGroup;
  levelLegend: Record<"practiced" | "familiar" | "developing", string>;
  competencyStackLabel: string;
  operationalFocusLabel: string;
}) {
  return (
    <div
      data-testid={`skill-stage-${group.id}`}
      className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 shadow-[var(--shadow-card)] sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            {group.code} / 05
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {group.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {group.subtitle}
          </p>
        </div>
      </div>

      {/* Tool & Technology Logo Grid (wrapping labels, zero fake percentage bars) */}
      <div className="mt-6">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {competencyStackLabel}
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {group.skills.map((skill) => (
            <div
              key={skill.name}
              className="group flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
                <SkillIcon iconKey={skill.iconKey} className="h-6 w-6" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                    {skill.name}
                  </h4>
                  <span
                    className={cn(
                      "shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold",
                      skill.level === "practiced" &&
                        "bg-[var(--accent-soft)] text-[var(--accent)]",
                      skill.level === "familiar" &&
                        "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
                      skill.level === "developing" &&
                        "border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
                    )}
                  >
                    {levelLegend[skill.level]}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {skill.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Operational Focus Sub-Cards */}
      <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {operationalFocusLabel}
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {group.focusAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <h4 className="text-xs font-bold leading-snug text-[var(--text-primary)]">
                {area.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const groups = t.skills.groups;
  const currentGroup = groups[activeIndex] ?? groups[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + groups.length) % groups.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % groups.length);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {t.skills.eyebrow}
              </p>
              <h2
                id="skills-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                {t.skills.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.skills.subheading}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                data-testid="skills-toggle-all"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                {showAll ? (
                  <Layers className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {showAll ? t.skills.singleDomainLabel : t.skills.showAllLabel}
                </span>
              </button>

              <a
                href={profileConfig.cv.src}
                download={profileConfig.cv.downloadName}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent-solid)] px-5 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-95"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.skills.downloadCvCta}</span>
              </a>
            </div>
          </div>
        </Reveal>

        {showAll ? (
          <div className="mt-10 space-y-6">
            {groups.map((group) => (
              <SkillGroupStage
                key={group.id}
                group={group}
                levelLegend={t.skills.levelLegend}
                competencyStackLabel={t.skills.competencyStackLabel}
                operationalFocusLabel={t.skills.operationalFocusLabel}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Numbered 01–05 Domain Selector */}
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 shadow-[var(--shadow-card)] lg:col-span-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-2 pb-3">
                <span className="font-mono text-sm font-bold text-[var(--accent)] tabular-nums">
                  {currentGroup?.code ?? "01"} / 0{groups.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={t.skills.prevDomainLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={t.skills.nextDomainLabel}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div
                role="tablist"
                aria-label={t.skills.heading}
                className="mt-3 flex flex-col gap-1.5"
              >
                {groups.map((group, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-testid={`skill-tab-${group.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "flex min-h-[52px] w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors cursor-pointer",
                        isSelected
                          ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)] shadow-xs"
                          : "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-xs font-bold tabular-nums",
                          isSelected
                            ? "text-[var(--accent-contrast)]/90"
                            : "text-[var(--accent)]"
                        )}
                      >
                        {group.code}
                      </span>
                      <span className="text-sm font-semibold leading-snug">
                        {group.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Active Domain Stage */}
            <div className="lg:col-span-8">
              {currentGroup && (
                <SkillGroupStage
                  group={currentGroup}
                  levelLegend={t.skills.levelLegend}
                  competencyStackLabel={t.skills.competencyStackLabel}
                  operationalFocusLabel={t.skills.operationalFocusLabel}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
