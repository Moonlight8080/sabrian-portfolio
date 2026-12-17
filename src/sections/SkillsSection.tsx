import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Large numbered skill navigation (Motion Scene 9):
 * - Active domain number in solid Electric Cobalt; inactive numbers in hollow outline stroke.
 * - GSAP panel transition on domain switch.
 * - Preserves all 5 verified domains including AI Tools & Workflows (zero fake percentages).
 */
export function SkillsSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const groups = t.skills.groups;
  const currentGroup = groups[activeIndex] ?? groups[0];

  useEffect(() => {
    ensureGsapRegistered();
    const panel = panelRef.current;
    if (!panel || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { y: 14 },
        { y: 0, duration: 0.34, ease: "power2.out" }
      );
    }, panel);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="skills-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              {t.skills.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.skills.subheading}
            </p>
          </div>

          <a
            href={profileConfig.cv.src}
            download={profileConfig.cv.downloadName}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full bg-[var(--accent-solid)] px-5 text-xs font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-95"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.skills.downloadCvCta}</span>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Large Numbered Domain Navigation (01 – 05) */}
          <div
            role="tablist"
            aria-label={t.skills.heading}
            className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5"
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
                    "group flex w-full items-center gap-5 py-4 text-left transition-colors cursor-pointer sm:py-5",
                    isSelected
                      ? "rounded-xl bg-[var(--bg-subtle)] px-3 -mx-3 text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <span
                    className={cn(
                      "font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-extrabold leading-none tracking-tight tabular-nums transition-colors",
                      isSelected
                        ? "text-[var(--primary)]"
                        : "skill-num-outline group-hover:text-[var(--text-secondary)]"
                    )}
                  >
                    {group.code}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block font-display text-base font-bold leading-snug sm:text-lg",
                        isSelected
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      )}
                    >
                      {group.title}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">
                      {group.skills.length} tools
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full transition-opacity",
                      isSelected ? "bg-[var(--primary)] opacity-100" : "opacity-0"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Animated Active Domain Panel */}
          <div className="lg:sticky lg:top-28 lg:col-span-7">
            {currentGroup && (
              <div
                ref={panelRef}
                data-testid={`skill-stage-${currentGroup.id}`}
                className="space-y-8"
              >
                <div className="border-b border-[var(--border)] pb-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] tabular-nums">
                    {currentGroup.code} / 0{groups.length}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                    {currentGroup.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {currentGroup.subtitle}
                  </p>
                </div>

                {/* Authentic Tool Logo List (Zero Fake Percentages) */}
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.skills.competencyStackLabel}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                    {currentGroup.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-start gap-3.5 border-b border-[var(--border)] pb-4"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                          <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                            {skill.name}
                          </h4>
                          <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {skill.context}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3 Operational Focus Items */}
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.skills.operationalFocusLabel}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {currentGroup.focusAreas.map((area) => (
                      <div
                        key={area.title}
                        className="border-t border-[var(--border-strong)] pt-3"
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
