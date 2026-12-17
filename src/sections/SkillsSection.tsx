import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Download } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const VENN_STYLES = [
  "bg-[rgba(82,24,46,0.88)] border-[rgba(253,226,232,0.22)]",
  "bg-[rgba(120,36,68,0.86)] border-[rgba(253,226,232,0.32)]",
  "bg-[rgba(150,48,85,0.68)] border-[rgba(253,226,232,0.46)]",
] as const;

/**
 * Reference-matched Radial Curved-Arc Skills Dial + Overlapping Venn Discs (`ref-1440-skills.png`):
 * - Left 310px curved SVG arc dial with solid glowing #FDE2E8 active number & hollow outline inactive numbers.
 * - Bottom-left `^ 01 / 05 v` stepper pill.
 * - Right open content stage with icon box, verified tool logo pills (incl. Claude, Gemini, Antigravity, Muse AI),
 *   and 3 overlapping burgundy-to-blush circular Venn focus discs.
 */
export function SkillsSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const groups = t.skills.groups;
  const currentGroup = groups[activeIndex] ?? groups[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + groups.length) % groups.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % groups.length);
  };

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
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="skills-heading"
              className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
            >
              {t.skills.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              {t.skills.subheading}
            </p>
          </div>

          <a
            href={profileConfig.cv.src}
            download={profileConfig.cv.downloadName}
            className="latasya-glass-btn inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-full px-5 text-xs font-bold"
          >
            <Download className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
            <span>{t.skills.downloadCvCta}</span>
          </a>
        </div>

        {/* Unboxed 2-Column Radial Arc Dial + Active Domain Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[270px_1fr] lg:gap-16">
          {/* Left Column: Prominent Glowing Curved Arc Numbered Dial (01 – 05) */}
          <div className="relative flex flex-col items-start">
            {/* Glowing SVG Curved Arc Rail (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 380"
              className="pointer-events-none absolute top-0 left-0 hidden h-[360px] w-[170px] drop-shadow-[0_0_8px_rgba(253,226,232,0.45)] lg:block"
              fill="none"
            >
              <defs>
                <linearGradient id="skills-arc-grad" x1="0" y1="0" x2="0" y2="380" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="rgba(253,226,232,0.06)" />
                  <stop offset="50%" stopColor="rgba(253,226,232,0.78)" />
                  <stop offset="100%" stopColor="rgba(253,226,232,0.06)" />
                </linearGradient>
              </defs>
              <path
                d="M 24 12 Q 154 190 24 368"
                stroke="url(#skills-arc-grad)"
                strokeWidth="1.6"
              />
            </svg>

            <div
              role="tablist"
              aria-label={t.skills.heading}
              className="relative z-10 flex w-full flex-row flex-wrap gap-3 lg:flex-col lg:gap-2"
            >
              {groups.map((group, idx) => {
                const isSelected = idx === activeIndex;
                const xOffset = [18, 56, 76, 56, 18][idx] ?? 18;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    data-testid={`skill-tab-${group.id}`}
                    onClick={() => setActiveIndex(idx)}
                    style={{ ["--arc-x" as string]: `${xOffset}px` }}
                    className={cn(
                      "group flex items-center gap-3.5 rounded-2xl px-2 py-1 text-left transition-all cursor-pointer lg:translate-x-[var(--arc-x)]",
                      isSelected ? "scale-[1.04]" : "hover:scale-[1.02]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "hidden h-2.5 w-2.5 shrink-0 rounded-full transition-all lg:inline-block",
                        isSelected
                          ? "bg-white shadow-[0_0_12px_#FDE2E8,0_0_24px_#FF7597]"
                          : "bg-[#FDE2E8]/45"
                      )}
                    />

                    <span
                      className={cn(
                        "font-display font-black leading-none tracking-tight tabular-nums transition-all",
                        isSelected
                          ? "skill-arc-active-glow text-[48px] sm:text-[60px]"
                          : "skill-arc-outline text-[30px] sm:text-[38px]"
                      )}
                    >
                      {group.code}
                    </span>

                    <span
                      className={cn(
                        "text-xs font-semibold leading-snug lg:sr-only",
                        isSelected ? "text-[#FDE2E8]" : "text-[var(--text-muted)]"
                      )}
                    >
                      {group.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom-Left Stepper Pill (^ 01 / 05 v) */}
            <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-[rgba(253,226,232,0.18)] bg-[rgba(30,15,20,0.75)] px-3 py-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.skills.prevDomainLabel}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#FDE2E8] hover:bg-white/10 cursor-pointer"
              >
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs font-bold text-[#FDE2E8] tabular-nums">
                {currentGroup?.code ?? "01"} / 0{groups.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.skills.nextDomainLabel}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#FDE2E8] hover:bg-white/10 cursor-pointer"
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Active Skill Domain Content */}
          <div ref={panelRef} data-testid={`skill-stage-${currentGroup?.id ?? "hr"}`}>
            {currentGroup && (
              <div className="space-y-7">
                {/* 52x52 Icon Box + Title + Subtitle */}
                <div>
                  <div className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-[14px] border border-[rgba(253,226,232,0.28)] bg-[rgba(38,19,26,0.75)] text-[#FDE2E8]">
                    <SkillIcon
                      iconKey={currentGroup.skills[0]?.iconKey ?? "data"}
                      className="h-6 w-6"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-[2rem]">
                    {currentGroup.title}
                  </h3>
                  <p className="mt-2.5 max-w-[680px] text-sm leading-relaxed text-[#EFE6E4]/88 sm:text-[15.5px]">
                    {currentGroup.subtitle}
                  </p>
                </div>

                {/* Competency Stack Pills with Authentic Logos */}
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.skills.competencyStackLabel}:
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2.5">
                    {currentGroup.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(253,226,232,0.2)] bg-[rgba(35,18,24,0.82)] px-4 py-2 text-xs font-semibold text-[#F8F3F1]"
                      >
                        <SkillIcon iconKey={skill.iconKey} className="h-4 w-4 shrink-0 text-[#FDE2E8]" />
                        <span>{skill.name}</span>
                        <span className="hidden text-[11px] font-normal text-[#FDE2E8]/70 sm:inline">
                          · {skill.context}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Key Operational Focus: 3 Overlapping Venn Circular Discs */}
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.skills.operationalFocusLabel}
                  </p>
                  <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-0">
                    {currentGroup.focusAreas.map((area, idx) => (
                      <div
                        key={area.title}
                        className={cn(
                          "flex h-[186px] w-[186px] flex-col items-center justify-center rounded-full border p-5 text-center shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:z-20 hover:scale-105",
                          VENN_STYLES[idx % VENN_STYLES.length],
                          idx > 0 && "sm:-ml-5"
                        )}
                      >
                        <h4 className="text-xs font-bold leading-snug text-[#FDE2E8]">
                          {area.title}
                        </h4>
                        <p className="mt-1.5 text-[10.5px] leading-[1.35] text-[#F8F3F1]/85">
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
