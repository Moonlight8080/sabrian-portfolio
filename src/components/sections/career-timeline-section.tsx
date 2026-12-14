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
        exp.visuals
          .filter((visual) => Boolean(assetManifest[visual.src]))
          .map((visual, vIdx) => ({
            id: `${exp.id}-visual-${vIdx}`,
            eyebrow: `${exp.index} · ${exp.organization}`,
            title: exp.role,
            subtitle: visual.caption,
            meta: `${exp.period} · ${exp.location}`,
            asset: visual,
          })),
      ),
    [experiences, assetManifest],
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
      const ratio = Math.max(0.06, Math.min(1, passed / totalHeight));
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
      id="experience"
      aria-labelledby="experience-heading"
      className="section-light bg-[#F5F6F8] py-16 text-ink-light sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                03 / Professional Experience
              </p>
              <h2
                id="experience-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
              >
                Seven chapters across HR, systems, fieldwork &amp; operations
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-light-muted sm:text-base">
              Reverse-chronological record from current HR Administration at
              pramitalab.id back to frontliner operations. Expand any chapter for
              full responsibilities.
            </p>
          </div>
        </div>

        {/* Mobile/Tablet: Clean Single-Column Vertical Spine; XL Desktop (1280px+): Alternating Asymmetric Layout */}
        <div ref={timelineRef} className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-3.5 w-[2px] bg-[#0B1220]/10 xl:left-1/2 xl:-translate-x-1/2"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#2D4BD6] via-cyan to-[#2D4BD6]"
              style={{ transform: "scaleY(0.06)" }}
            />
          </div>

          <ol className="space-y-8 sm:space-y-10">
            {experiences.map((exp, idx) => {
              const isExpanded = expandedIds.includes(exp.id);
              const isEven = idx % 2 === 0;
              const panelId = `career-panel-${exp.id}`;
              const logoExists = Boolean(assetManifest[exp.logo.src]);
              const uploadedVisuals = exp.visuals.filter((v) =>
                Boolean(assetManifest[v.src]),
              );

              return (
                <li
                  key={exp.id}
                  className="relative pl-10 sm:pl-12 xl:grid xl:grid-cols-12 xl:items-start xl:gap-10 xl:pl-0"
                >
                  {/* Node Marker */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 left-[7px] z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#F5F6F8] xl:left-1/2 xl:-translate-x-1/2",
                      idx === 0 ? "border-[#2D4BD6]" : "border-[#0B1220]/35",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        idx === 0 ? "bg-[#2D4BD6]" : "bg-[#0B1220]/45",
                      )}
                    />
                  </span>

                  {/* XL Desktop Opposite Date Rail */}
                  <div
                    className={cn(
                      "hidden xl:col-span-5 xl:block xl:pt-5",
                      isEven
                        ? "xl:col-start-1 xl:pr-6 xl:text-right"
                        : "xl:col-start-8 xl:row-start-1 xl:pl-6 xl:text-left",
                    )}
                  >
                    <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#2D4BD6] uppercase">
                      Chapter {exp.index} · {exp.employmentType}
                    </p>
                    <p className="mt-1.5 font-display text-xl font-semibold text-ink-light">
                      {exp.period}
                    </p>
                    <p className="mt-1 text-sm text-ink-light-muted">
                      {exp.location} · {exp.workMode}
                    </p>
                  </div>

                  {/* Card */}
                  <div
                    className={cn(
                      "xl:col-span-5",
                      isEven
                        ? "xl:col-start-8"
                        : "xl:col-start-1 xl:row-start-1",
                    )}
                  >
                    <article className="border border-[#0B1220]/12 bg-white p-5 transition-colors duration-200 hover:border-[#2D4BD6]/60 sm:p-6">
                      {/* Mobile/Tablet/Laptop Meta Row */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 xl:hidden">
                        <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#2D4BD6] uppercase">
                          {exp.index} · {exp.period}
                        </span>
                        <span className="border border-[#0B1220]/12 bg-warm-surface px-2 py-0.5 font-mono text-[10px] text-ink-light-muted uppercase">
                          {exp.employmentType} · {exp.workMode}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold leading-snug text-ink-light sm:text-[1.35rem]">
                            {exp.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-[#2D4BD6]">
                            {exp.organization}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-light-muted xl:hidden">
                            <MapPin
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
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

                      {!isExpanded ? (
                        <ul className="mt-4 space-y-1.5 border-t border-[#0B1220]/10 pt-4 text-sm text-ink-light-secondary">
                          {exp.responsibilities.slice(0, 2).map((item, i) => (
                            <li key={i} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2D4BD6]"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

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

                      {isExpanded ? (
                        <div
                          id={panelId}
                          className="mt-5 border-t border-[#0B1220]/12 pt-5"
                        >
                          <p className="font-mono text-[10px] tracking-[0.14em] text-ink-light-muted uppercase">
                            Responsibilities ({exp.responsibilities.length})
                          </p>
                          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-light-secondary">
                            {exp.responsibilities.map((item, i) => (
                              <li key={i} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2D4BD6]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {uploadedVisuals.length > 0 ? (
                            <div className="mt-5 border-t border-[#0B1220]/10 pt-4">
                              <p className="font-mono text-[10px] tracking-[0.14em] text-ink-light-muted uppercase">
                                Documentation &amp; Field Visuals
                              </p>
                              <div
                                className={cn(
                                  "mt-3 grid grid-cols-1 gap-3",
                                  uploadedVisuals.length > 1
                                    ? "sm:grid-cols-2"
                                    : "",
                                )}
                              >
                                {uploadedVisuals.map((visual, vIdx) => {
                                  const slideId = `${exp.id}-visual-${vIdx}`;
                                  return (
                                    <button
                                      key={visual.src}
                                      type="button"
                                      onClick={() =>
                                        openVisualInLightbox(slideId)
                                      }
                                      className="group relative block text-left"
                                      aria-label={`Inspect ${visual.caption} in lightbox`}
                                    >
                                      <MediaSlot
                                        asset={visual}
                                        exists
                                        variant="landscape"
                                        theme="light"
                                        className="aspect-[3/2] w-full"
                                      />
                                      <span className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] text-[#2D4BD6]">
                                        <Expand
                                          className="h-3 w-3"
                                          aria-hidden="true"
                                        />
                                        Open preview
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      <div className="mt-4 border-t border-[#0B1220]/10 pt-3">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={() => toggleExpanded(exp.id)}
                          className="inline-flex min-h-11 w-full items-center justify-between font-mono text-xs font-medium text-ink-light transition-colors hover:text-[#2D4BD6]"
                        >
                          <span>
                            {isExpanded
                              ? "Hide full responsibilities"
                              : `View all ${exp.responsibilities.length} responsibilities`}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </div>
                    </article>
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
