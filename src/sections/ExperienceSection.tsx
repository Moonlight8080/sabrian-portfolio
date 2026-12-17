import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Architectural vertical Experience timeline (Motion Scenes 7 & 8):
 * - Continuous 1px track overlaid by a ScrollTrigger-scrubbed 2px Electric Cobalt progress line.
 * - Circular timeline nodes activate as scroll reaches each role.
 * - Open hairline-divided editorial rows (zero identical glass cards, zero neon glow).
 */
export function ExperienceSection() {
  const { t } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => ({
    [t.experience.items[0]?.id ?? "pramita"]: true,
  }));

  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    ensureGsapRegistered();
    const container = timelineRef.current;
    const progressLine = progressLineRef.current;
    if (!container || !progressLine || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Scene 7: Scroll-scrubbed vertical cobalt timeline line draw
      gsap.fromTo(
        progressLine,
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

      // Scene 8: Staggered row reveal & precise node activation
      const entries = Array.from(container.querySelectorAll<HTMLElement>("[data-timeline-entry]"));
      entries.forEach((entry) => {
        const node = entry.querySelector<HTMLElement>("[data-timeline-node]");
        gsap.fromTo(
          entry,
          { y: 18 },
          {
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: entry,
              start: "top 86%",
              once: true,
            },
          }
        );

        if (node) {
          gsap.to(node, {
            borderColor: "var(--accent)",
            backgroundColor: "var(--accent)",
            scale: 1.15,
            duration: 0.25,
            scrollTrigger: {
              trigger: entry,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          });
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              {t.experience.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.experience.subheading}
            </p>
          </div>

          <a
            href="#skills"
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <span>{t.experience.exploreSkillsCta}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Vertical Timeline Rail + Open Editorial Entries */}
        <div ref={timelineRef} className="relative mt-14 pl-7 sm:pl-11">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[6px] w-px bg-[var(--border-strong)] sm:left-[9px]"
          />
          {/* Scroll-driven cobalt progress line */}
          <div
            ref={progressLineRef}
            data-testid="timeline-progress-line"
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[5.5px] w-[2px] bg-[var(--primary)] sm:left-[8.5px]"
          />

          <ol className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {t.experience.items.map((item, idx) => {
              const isExpanded = Boolean(expandedIds[item.id]);
              return (
                <li
                  key={item.id}
                  data-timeline-entry
                  className="relative py-8 sm:py-10"
                >
                  {/* Timeline Node */}
                  <span
                    data-timeline-node
                    aria-hidden="true"
                    className={cn(
                      "absolute top-10 -left-[27px] h-3 w-3 rounded-full border-2 transition-colors sm:-left-[41px] sm:h-3.5 sm:w-3.5",
                      idx === 0
                        ? "border-[var(--primary)] bg-[var(--primary)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                    )}
                  />

                  <article className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                    {/* Left Metadata Column */}
                    <div className="space-y-1.5 lg:col-span-4">
                      <p className="font-mono text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                        {item.period}
                      </p>
                      <p className="text-sm font-bold text-[var(--accent)]">
                        {item.organization}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {item.location} · {item.workMode} · {item.type}
                      </p>
                      <p className="pt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)]">
                        {item.domainTag}
                      </p>
                    </div>

                    {/* Right Role & Responsibilities Column */}
                    <div className="lg:col-span-8">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.95rem]">
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <ul
                          id={`exp-details-${item.id}`}
                          className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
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
                      )}

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <p className="font-mono text-xs text-[var(--text-muted)]">
                          {item.tools.join(" · ")}
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`exp-details-${item.id}`}
                          className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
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
