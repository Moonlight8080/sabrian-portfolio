"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/types/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { TiltCard } from "@/components/motion/tilt-card";
import { MediaSlot } from "@/components/ui/media-slot";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  assetManifest: Record<string, boolean>;
}

export function ProjectsSection({
  projects,
  assetManifest,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);

  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    closeModalBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[#0B1220] py-16 text-warm-white sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                04 / Selected Projects &amp; Initiatives
              </p>
              <h2
                id="projects-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-warm-white sm:text-4xl lg:text-5xl"
              >
                Verified systems, operations &amp; data work
              </h2>
            </Reveal>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "min-h-11 border px-3.5 py-2 font-mono text-xs transition-colors",
                    isSelected
                      ? "border-cobalt bg-cobalt text-warm-white"
                      : "border-white/15 bg-[#111827] text-ink-dark-muted hover:border-cyan hover:text-warm-white",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <LineDraw accent="cobalt" className="my-8 sm:my-10" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const isFeatured = idx === 0 && visibleProjects.length > 1;
            const customExists = Boolean(assetManifest[project.mainImage.src]);

            return (
              <div
                key={project.id}
                className={cn(
                  "flex",
                  isFeatured ? "md:col-span-12" : "md:col-span-6",
                )}
              >
                <TiltCard className="w-full">
                  <article className="group flex h-full w-full flex-col justify-between border border-white/12 bg-[#111827] p-5 transition-colors duration-200 hover:border-cobalt sm:p-6">
                    <div
                      className={cn(
                        "grid grid-cols-1 gap-6",
                        isFeatured ? "lg:grid-cols-12 lg:items-center" : "",
                      )}
                    >
                      <div className={cn(isFeatured ? "lg:col-span-6" : "")}>
                        <div className="relative overflow-hidden">
                          <MediaSlot
                            asset={project.mainImage}
                            exists={customExists}
                            variant="wide"
                            theme="dark"
                            className="aspect-[16/10] w-full transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                        <p className="mt-2 font-mono text-[10px] tracking-wider text-ink-dark-muted uppercase">
                          {customExists
                            ? "Verified Project Documentation"
                            : "Editorial Reference Visual · Real screenshot slot ready"}
                        </p>
                      </div>

                      <div
                        className={cn(
                          "flex flex-col justify-between",
                          isFeatured ? "lg:col-span-6" : "",
                        )}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs text-cyan uppercase">
                              {project.index} · {project.category}
                            </span>
                            <span className="font-mono text-xs text-ink-dark-muted">
                              {project.year}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-display text-xl font-bold leading-snug text-warm-white sm:text-2xl">
                            {project.title}
                          </h3>

                          <p className="mt-1 text-xs font-medium text-cyan">
                            {project.organization}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-ink-dark-muted">
                            {project.shortDescription}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tools.map((tool) => (
                              <span
                                key={tool}
                                className="border border-white/12 bg-[#0B1220] px-2.5 py-1 font-mono text-[11px] text-ink-dark-muted"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                          <p className="line-clamp-1 pr-3 text-xs font-medium text-warm-white">
                            {project.verifiedOutcome}
                          </p>
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 border border-cobalt bg-cobalt/15 px-3.5 py-2 font-mono text-xs font-medium text-cyan transition-colors hover:bg-cobalt hover:text-warm-white"
                          >
                            Case Details
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/90 p-4 backdrop-blur-md sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#111827] text-warm-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <p className="font-mono text-xs tracking-[0.14em] text-cyan uppercase">
                {activeProject.index} · {activeProject.organization} ·{" "}
                {activeProject.year}
              </p>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-warm-white transition-colors hover:border-cyan hover:text-cyan"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <div className="mx-auto max-w-2xl">
                <MediaSlot
                  asset={activeProject.mainImage}
                  exists={Boolean(assetManifest[activeProject.mainImage.src])}
                  variant="wide"
                  theme="dark"
                  className="aspect-[16/9] max-h-[38vh] w-full"
                />
              </div>

              <h3
                id="project-modal-title"
                className="mt-5 font-display text-2xl font-bold text-warm-white sm:text-3xl"
              >
                {activeProject.title}
              </h3>

              <div className="mt-5 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-cyan uppercase">
                    Problem / Objective
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                    {activeProject.problemOrObjective}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.12em] text-cyan uppercase">
                    My Contribution
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-dark-muted">
                    {activeProject.contribution}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] tracking-[0.12em] text-cyan uppercase">
                  Verified Outcome
                </p>
                <p className="mt-1.5 text-sm font-medium text-warm-white">
                  {activeProject.verifiedOutcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
