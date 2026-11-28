"use client";

import { useState, type KeyboardEvent } from "react";
import { Layers } from "lucide-react";
import type { SkillCategory } from "@/types/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";

interface ExpertiseSectionProps {
  categories: SkillCategory[];
}

export function ExpertiseSection({ categories }: ExpertiseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(
    categories[0]?.id ?? "hr-admin",
  );
  const [showAll, setShowAll] = useState(false);

  const activeCategory =
    categories.find((cat) => cat.id === selectedId) ?? categories[0];

  const totalSkillsCount = categories.reduce(
    (sum, cat) => sum + cat.skills.length,
    0,
  );

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = categories[(index + 1) % categories.length];
      if (next) {
        setShowAll(false);
        setSelectedId(next.id);
      }
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        categories[(index - 1 + categories.length) % categories.length];
      if (prev) {
        setShowAll(false);
        setSelectedId(prev.id);
      }
    }
  }

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="bg-[#111827] py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                04 / Core Expertise
              </p>
              <h2
                id="expertise-heading"
                className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-warm-white sm:text-4xl lg:text-5xl"
              >
                Capabilities across people, systems &amp; data
              </h2>
            </Reveal>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-ink-dark-muted">
              {categories.length} Domains · {totalSkillsCount} Core Areas
            </span>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-xs transition-colors",
                showAll
                  ? "border-cyan bg-cyan/10 text-cyan"
                  : "border-white/15 bg-white/[0.03] text-warm-white hover:border-cyan hover:text-cyan",
              )}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {showAll ? "Focused Tab View" : "Overview (All 6)"}
            </button>
          </div>
        </div>

        <LineDraw accent="subtle-dark" className="my-10" />

        {showAll ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} variant="fade-up" delayMs={idx * 60}>
                <article className="flex h-full flex-col justify-between border border-white/12 bg-[#0B1220] p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-cyan">
                        {cat.code}
                      </span>
                      <span className="font-mono text-[10px] text-ink-dark-muted uppercase">
                        {cat.skills.length} capabilities
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold text-warm-white">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-dark-muted">
                      {cat.subtitle}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {cat.skills.map((skill) => (
                      <li
                        key={skill}
                        className="border border-white/12 bg-[#172033] px-3 py-1.5 text-xs font-medium text-warm-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Category Selector Rail */}
            <div
              role="tablist"
              aria-label="Core expertise domains"
              className="flex flex-col gap-2 lg:col-span-5"
            >
              {categories.map((cat, index) => {
                const isSelected = cat.id === activeCategory?.id;
                return (
                  <button
                    key={cat.id}
                    id={`expertise-tab-${cat.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`expertise-panel-${cat.id}`}
                    onClick={() => setSelectedId(cat.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={cn(
                      "group flex items-center justify-between border px-4 py-3.5 text-left transition-all duration-150",
                      isSelected
                        ? "border-cobalt bg-[#0B1220] text-warm-white"
                        : "border-white/10 bg-white/[0.02] text-ink-dark-muted hover:border-white/25 hover:text-warm-white",
                    )}
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "font-mono text-xs",
                          isSelected ? "text-cyan" : "text-ink-dark-muted",
                        )}
                      >
                        {cat.code}
                      </span>
                      <span className="font-display text-sm font-semibold sm:text-base">
                        {cat.title}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "font-mono text-[11px]",
                        isSelected ? "text-cyan" : "text-ink-dark-muted",
                      )}
                    >
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Category Detail Stage */}
            {activeCategory ? (
              <div
                id={`expertise-panel-${activeCategory.id}`}
                role="tabpanel"
                aria-labelledby={`expertise-tab-${activeCategory.id}`}
                className="border border-white/15 bg-[#0B1220] p-6 sm:p-8 lg:col-span-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-xs tracking-[0.14em] text-cyan uppercase">
                      Domain {activeCategory.code} / 0{categories.length}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold text-warm-white sm:text-3xl">
                      {activeCategory.title}
                    </h3>
                  </div>
                  <span className="border border-cobalt/50 bg-cobalt/15 px-3 py-1 font-mono text-xs text-cyan">
                    {activeCategory.skills.length} Core Skills
                  </span>
                </div>

                <p className="mt-5 text-base leading-relaxed text-ink-dark-muted">
                  {activeCategory.subtitle}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeCategory.skills.map((skill, sIdx) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between border border-white/12 bg-[#111827] px-4 py-3.5 transition-colors hover:border-cyan/60"
                    >
                      <span className="text-sm font-medium text-warm-white">
                        {skill}
                      </span>
                      <span className="font-mono text-[10px] text-cyan">
                        0{sIdx + 1}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-7 border-t border-white/10 pt-4 font-mono text-[11px] text-ink-dark-muted">
                  Presented honestly by practice area—no arbitrary proficiency
                  percentages.
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
