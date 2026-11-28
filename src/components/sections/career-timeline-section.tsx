"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Expand, MapPin } from "lucide-react";
import type { CareerExperience } from "@/types/profile";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/components/motion/motion-provider";
import { Reveal } from "@/components/motion/reveal";
import { MediaSlot } from "@/components/ui/media-slot";
import { Lightbox, type LightboxSlide } from "@/components/motion/lightbox";

interface CareerTimelineSectionProps {
  experiences: CareerExperience[];
  assetManifest: Record<string, boolean>;
}

export function CareerTimelineSection({
  experiences,
  assetManifest,
}: CareerTimelineSectionProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    experiences.filter((e) => e.defaultExpanded).map((e) => e.id),
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreference();

  const allVisualSlides: LightboxSlide[] = useMemo(
    () =>
      experiences.flatMap((exp) =>
        exp.visuals.map((visual, vIdx) => ({
          id: `${exp.id}-visual-${vIdx}`,
          eyebrow: `${exp.index} · ${exp.organization}`,
          title: exp.role,
          subtitle: visual.caption,
          meta: `${exp.period} · ${exp.location}`,
          asset: visual,
        })),
      ),
    [experiences],
  );

  useEffect(() => {
    const container = timelineRef.current;
    const progressEl = progressBarRef.current;
    if (!container || !progressEl) return;

    if (reducedMotion) {
      progressEl.style.transform = "scaleY(1)";
      return;
    }

    let rafId = 0;

    const updateTimelineProgress = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const totalHeight = rect.height;
      if (totalHeight <= 0) return;

      const triggerPoint = window.innerHeight * 0.55;
      const passed = triggerPoint - rect.top;
      const ratio = Math.max(0.05, Math.min(1, passed / totalHeight));
      progressEl.style.transform = `scaleY(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTimelineProgress);
      }
    };

    updateTimelineProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  function toggleExpanded(id: string) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function openVisualInLightbox(slideId: string) {
    const idx = allVisualSlides.findIndex((s) => s.id === slideId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }

  return (
    <section
      id="career"
      aria-labelledby="career-heading"
      className="section-light bg-[#F5F6F8] py-20 text-ink-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                03 / Career Journey
              </p>
              <h2
                id="career-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
              >
                Seven chapters across HR, systems, fieldwork &amp; operations
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal variant="fade-up" delayMs={100}>
              <p className="text-sm leading-relaxed text-ink-light-muted sm:text-base">
                From frontliner operations to government economic census work,
                internal systems analysis, and healthcare HR administration.
                Expand any chapter to inspect full responsibilities and visual
                slots.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Interactive Scroll-Linked Timeline */}
        <div ref={timelineRef} className="relative mt-14">
          {/* Static Track + Scroll-Linked Animated Spine */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] bg-[#0B1220]/10 lg:left-1/2 lg:-translate-x-1/2"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top bg-gradient-to-b from-cobalt via-cyan to-cobalt"
              style={{ transform: "scaleY(0.05)" }}
            />
          </div>

          <ol className="space-y-10 sm:space-y-12">
            {experiences.map((exp, idx) => {
              const isExpanded = expandedIds.includes(exp.id);
              const isEven = idx % 2 === 0;
              const panelId = `career-panel-${exp.id}`;
              const logoExists = Boolean(assetManifest[exp.logo.src]);

              return (
                <li
                  key={exp.id}
                  className="relative pl-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 lg:pl-0"
                >
                  {/* Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 left-[9px] z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#F5F6F8] lg:left-1/2 lg:-translate-x-1/2",
                      idx === 0 ? "border-cobalt" : "border-[#0B1220]/35",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        idx === 0 ? "bg-cobalt" : "bg-[#0B1220]/45",
                      )}
                    />
                  </span>

                  {/* Desktop Opposite Side Context Label */}
                  <div
                    className={cn(
                      "hidden lg:col-span-5 lg:block lg:pt-5",
                      isEven
                        ? "lg:col-start-1 lg:pr-6 lg:text-right"
                        : "lg:col-start-8 lg:row-start-1 lg:pl-6 lg:text-left",
                    )}
                  >
                    <p className="font-mono text-xs font-medium tracking-[0.14em] text-cobalt uppercase">
                      Chapter {exp.index} · {exp.employmentType}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-semibold text-ink-light">
                      {exp.period}
                    </p>
                    <p className="mt-1 text-sm text-ink-light-muted">
                      {exp.location} · {exp.workMode}
                    </p>
                  </div>

                  {/* Main Experience Dossier Card */}
                  <div
                    className={cn(
                      "lg:col-span-5",
                      isEven
                        ? "lg:col-start-8"
                        : "lg:col-start-1 lg:row-start-1",
                    )}
                  >
                    <Reveal
                      variant={isEven ? "slide-right" : "slide-left"}
                      durationMs={580}
                    >
                      <article className="border border-[#0B1220]/12 bg-white p-5 transition-colors duration-200 hover:border-cobalt/50 sm:p-6">
                        {/* Mobile/Tablet Meta Header */}
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 lg:hidden">
                          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt uppercase">
                            {exp.index} · {exp.period}
                          </span>
                          <span className="border border-[#0B1220]/12 bg-warm-surface px-2 py-0.5 font-mono text-[10px] text-ink-light-muted uppercase">
                            {exp.employmentType} · {exp.workMode}
                          </span>
                        </div>

                        {/* Role + Logo Header */}
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-display text-xl font-bold leading-snug text-ink-light sm:text-[1.35rem]">
                              {exp.role}
                            </h3>
                            <p className="mt-1 text-sm font-semibold text-cobalt">
                              {exp.organization}
                            </p>
                            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-light-muted lg:hidden">
                              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>{exp.location}</span>
                            </p>
                          </div>

                          <MediaSlot
                            asset={exp.logo}
                            exists={logoExists}
                            variant="logo"
                            theme="light"
                          />
                        </div>

                        {exp.description ? (
                          <p className="mt-4 text-sm leading-relaxed text-ink-light-secondary">
                            {exp.description}
                          </p>
                        ) : null}

                        {/* Always-visible Key Highlights Preview (first 2 bullets when collapsed) */}
                        {!isExpanded ? (
                          <ul className="mt-4 space-y-1.5 border-t border-[#0B1220]/10 pt-4 text-sm text-ink-light-secondary">
                            {exp.responsibilities.slice(0, 2).map((item, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {/* Tag Strip */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.focusTags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-[#0B1220]/10 bg-warm-surface px-2.5 py-1 font-mono text-[11px] text-ink-light-secondary"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Expandable Full Responsibilities + Visual Slots */}
                        {isExpanded ? (
                          <div
                            id={panelId}
                            className="mt-5 border-t border-[#0B1220]/12 pt-5"
                          >
                            <p className="font-mono text-[10px] tracking-[0.14em] text-ink-light-muted uppercase">
                              Full Responsibilities ({exp.responsibilities.length})
                            </p>
                            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-light-secondary">
                              {exp.responsibilities.map((item, i) => (
                                <li key={i} className="flex gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>

                            {exp.visuals.length > 0 ? (
                              <div className="mt-5 border-t border-[#0B1220]/10 pt-4">
                                <p className="font-mono text-[10px] tracking-[0.14em] text-ink-light-muted uppercase">
                                  Documentation &amp; Visual Slots
                                </p>
                                <div
                                  className={cn(
                                    "mt-3 grid grid-cols-1 gap-3",
                                    exp.visuals.length > 1 ? "sm:grid-cols-2" : "",
                                  )}
                                >
                                  {exp.visuals.map((visual, vIdx) => {
                                    const slideId = `${exp.id}-visual-${vIdx}`;
                                    const visualExists = Boolean(
                                      assetManifest[visual.src],
                                    );
                                    return (
                                      <button
                                        key={visual.src}
                                        type="button"
                                        onClick={() => openVisualInLightbox(slideId)}
                                        className="group relative block text-left focus-visible:outline-2 focus-visible:outline-cobalt"
                                        aria-label={`Inspect ${visual.caption} in lightbox`}
                                      >
                                        <MediaSlot
                                          asset={visual}
                                          exists={visualExists}
                                          variant="landscape"
                                          theme="light"
                                          className="aspect-[3/2] w-full transition-colors group-hover:border-cobalt"
                                        />
                                        <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-cobalt">
                                          <Expand className="h-3 w-3" aria-hidden="true" />
                                          Open visual preview
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        ) : null}

                        {/* Progressive Disclosure Button */}
                        <div className="mt-5 border-t border-[#0B1220]/10 pt-3.5">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={panelId}
                            onClick={() => toggleExpanded(exp.id)}
                            className="inline-flex w-full items-center justify-between font-mono text-xs font-medium text-ink-light transition-colors hover:text-cobalt"
                          >
                            <span>
                              {isExpanded
                                ? "Hide detailed responsibilities & visuals"
                                : `View full responsibilities (${exp.responsibilities.length}) & visuals`}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </article>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <Lightbox
        slides={allVisualSlides}
        activeIndex={lightboxIndex}
        assetManifest={assetManifest}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
