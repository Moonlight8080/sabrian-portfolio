import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Building2, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Reference-matched Experience Timeline (`ref-1440-experience.png`):
 * - Cursive `Work Experience` heading + `[Explore Skills ↗]` glass button.
 * - Left 54px vertical laser rail (scroll-scrubbed pink-to-white glow + bullseye nodes).
 * - Right stacked dark espresso rounded cards (`.latasya-card`, 22px radius).
 */
export function ExperienceSection() {
  const { t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    [t.experience.items[0]?.id ?? "pramita"]: true,
    [t.experience.items[1]?.id ?? "bps-se2026"]: true,
  }));

  const timelineRef = useRef<HTMLDivElement>(null);
  const laserRef = useRef<HTMLDivElement>(null);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    ensureGsapRegistered();
    const container = timelineRef.current;
    const laser = laserRef.current;
    if (!container || !laser || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        laser,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      const cards = Array.from(container.querySelectorAll<HTMLElement>("[data-exp-card]"));
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 20 },
          {
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="experience-heading"
              className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
            >
              {t.experience.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              {t.experience.subheading}
            </p>
          </div>

          <a
            href="#skills"
            className="latasya-glass-btn inline-flex min-h-[42px] w-fit shrink-0 items-center gap-1.5 rounded-full px-5 text-xs font-bold"
          >
            <span>{t.experience.exploreSkillsCta}</span>
            <ArrowUpRight className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
          </a>
        </div>

        {/* Left Laser Rail + Stacked Dark Cards */}
        <div ref={timelineRef} className="relative mt-12 pl-9 sm:pl-[54px]">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[13px] w-[2px] bg-[rgba(253,226,232,0.12)] sm:left-[21px]"
          />
          {/* Scroll-driven glowing pink-to-white laser */}
          <div
            ref={laserRef}
            data-testid="timeline-progress-line"
            aria-hidden="true"
            className="absolute top-5 bottom-5 left-[13px] w-[2px] bg-gradient-to-b from-[#FDE2E8]/80 via-[#FF7597] to-white shadow-[0_0_12px_rgba(255,117,151,0.75)] sm:left-[21px]"
          />

          <ol className="flex flex-col gap-9">
            {t.experience.items.map((item, idx) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <li key={item.id} className="relative">
                  {/* Circular Bullseye Node */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-9 -left-[32px] flex h-5 w-5 items-center justify-center rounded-full border-2 bg-[#280D1A] sm:-left-[42px]",
                      idx === 0
                        ? "border-[#FDE2E8] shadow-[0_0_0_5px_rgba(253,226,232,0.16),0_0_16px_rgba(255,117,151,0.7)]"
                        : "border-[#FDE2E8]/60"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>

                  <article
                    data-exp-card
                    className="latasya-card rounded-[22px] p-6 transition-colors sm:p-8 lg:p-9"
                  >
                    {/* Top Meta Row: Track Label + Date Pill */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={cn(
                          "font-mono text-[11px] font-semibold uppercase tracking-[0.1em]",
                          idx === 0
                            ? "rounded-full border border-[rgba(253,226,232,0.22)] bg-[#B83253]/25 px-3 py-1 text-[#FDE2E8]"
                            : "text-[var(--text-muted)]"
                        )}
                      >
                        {item.domainTag} · {item.type}
                      </span>

                      <span className="rounded-full border border-[rgba(253,226,232,0.16)] bg-[rgba(24,13,17,0.7)] px-3.5 py-1 font-mono text-xs font-medium text-[#FDE2E8] tabular-nums">
                        {item.period}
                      </span>
                    </div>

                    {/* Role & Organization */}
                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#F8F3F1] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold text-[#FDE2E8]">
                      <Building2 className="h-4 w-4 text-[#FF7597]" aria-hidden="true" />
                      <span>
                        {item.organization} · {item.location}
                      </span>
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#EFE6E4]/88 sm:text-[0.95rem]">
                      {item.summary}
                    </p>

                    {/* Responsibilities */}
                    {isExpanded && (
                      <ul
                        id={`exp-details-${item.id}`}
                        className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#EFE6E4]/90"
                      >
                        {item.responsibilities.map((bullet) => (
                          <li key={bullet.slice(0, 32)} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7597]"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Bottom Divider + Skill Tags + Toggle */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(253,226,232,0.1)] pt-5">
                      <div className="flex flex-wrap gap-2">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-[rgba(253,226,232,0.12)] bg-[rgba(62,39,35,0.4)] px-3 py-1 text-xs font-medium text-[#FDE2E8]/90"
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
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[rgba(253,226,232,0.18)] bg-[rgba(35,18,24,0.8)] px-3.5 text-xs font-semibold text-[#FDE2E8] transition-colors hover:border-[#FDE2E8]/45 cursor-pointer"
                      >
                        <span>
                          {isExpanded
                            ? t.experience.hideDetails
                            : t.experience.showDetails}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
