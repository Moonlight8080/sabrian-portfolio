"use client";

import { useState } from "react";
import { ArrowUpRight, Expand, FolderKanban } from "lucide-react";
import type { ProjectItem } from "@/types/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { MediaSlot } from "@/components/ui/media-slot";
import { ExternalLink } from "@/components/ui/external-link";
import { Lightbox, type LightboxSlide } from "@/components/motion/lightbox";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  upcomingCategories: string[];
  assetManifest: Record<string, boolean>;
}

export function ProjectsSection({
  projects,
  upcomingCategories,
  assetManifest,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const availableCategories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  function openProjectPreview(project: ProjectItem) {
    const slides: LightboxSlide[] = [
      {
        id: `${project.id}-main`,
        eyebrow: `${project.index} · ${project.category}`,
        title: project.title,
        subtitle: project.shortDescription,
        meta: project.tools.join(" · "),
        asset: project.mainImage,
      },
      ...(project.gallery ?? []).map((img, i) => ({
        id: `${project.id}-gal-${i}`,
        eyebrow: `${project.index} · Gallery`,
        title: project.title,
        subtitle: img.caption,
        meta: `${project.category} · ${project.year}`,
        asset: img,
      })),
    ];
    setLightboxSlides(slides);
    setLightboxIndex(0);
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-light bg-[#F5F6F8] py-20 text-ink-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                07 / Selected Work &amp; Projects
              </p>
              <h2
                id="projects-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
              >
                Systems, dashboards &amp; operational builds
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal variant="fade-up" delayMs={100}>
              <p className="text-sm leading-relaxed text-ink-light-muted sm:text-base">
                {projects.length > 0
                  ? "Real case studies documented with problem framing, contribution, tools, and verified outcomes."
                  : "Curated gallery architecture ready for verified project screenshots and case studies—zero fabricated placeholders."}
              </p>
            </Reveal>
          </div>
        </div>

        <LineDraw accent="subtle-light" className="my-10" />

        {projects.length === 0 ? (
          <Reveal variant="fade-up">
            <div className="border border-[#0B1220]/14 bg-white p-6 sm:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <span className="inline-flex items-center gap-2 border border-cobalt/25 bg-cobalt/5 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-cobalt uppercase">
                    <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                    Curated Archive · Ready for Uploads
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink-light sm:text-3xl">
                    Real project documentation coming soon
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-light-secondary sm:text-base">
                    To maintain strict factual integrity, no synthetic project
                    screenshots or placeholder case studies are published here.
                    As verified work artifacts—such as e-filing systems, Excel
                    reporting templates, Looker Studio / Power BI dashboards, or
                    web tools—are prepared for public sharing, they drop directly
                    into this asymmetric gallery.
                  </p>
                  <p className="mt-4 font-mono text-xs text-ink-light-muted">
                    Add project entries in <code className="text-cobalt">src/content/profile.ts</code> &rarr;{" "}
                    <code className="text-cobalt">projects[]</code> and images in{" "}
                    <code className="text-cobalt">public/assets/projects/</code>.
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <div className="light-editorial-grid border border-[#0B1220]/12 bg-warm-surface p-5 sm:p-6">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-cobalt uppercase">
                      Prepared Project Domains ({upcomingCategories.length})
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {upcomingCategories.map((category, idx) => (
                        <li
                          key={category}
                          className="flex items-center justify-between border border-[#0B1220]/10 bg-white px-3.5 py-2.5 text-xs font-medium text-ink-light"
                        >
                          <span>{category}</span>
                          <span className="font-mono text-[10px] text-ink-light-muted">
                            0{idx + 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <>
            {availableCategories.length > 2 ? (
              <div className="mb-8 flex flex-wrap gap-2">
                {availableCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "border px-3.5 py-1.5 font-mono text-xs transition-colors",
                      selectedCategory === category
                        ? "border-cobalt bg-cobalt text-warm-white"
                        : "border-[#0B1220]/15 bg-white text-ink-light-secondary hover:border-cobalt",
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              {visibleProjects.map((project, idx) => {
                const isFeatured = idx === 0;
                const mainExists = Boolean(assetManifest[project.mainImage.src]);
                return (
                  <Reveal
                    key={project.id}
                    variant="fade-up"
                    delayMs={idx * 80}
                    className={cn(isFeatured ? "md:col-span-12" : "md:col-span-6")}
                  >
                    <article className="group border border-[#0B1220]/12 bg-white p-5 transition-colors hover:border-cobalt sm:p-7">
                      <div
                        className={cn(
                          "grid grid-cols-1 gap-6",
                          isFeatured ? "lg:grid-cols-12 lg:items-center" : "",
                        )}
                      >
                        <div className={cn(isFeatured ? "lg:col-span-7" : "")}>
                          <button
                            type="button"
                            onClick={() => openProjectPreview(project)}
                            className="block w-full text-left"
                          >
                            <MediaSlot
                              asset={project.mainImage}
                              exists={mainExists}
                              variant="wide"
                              theme="light"
                              className="aspect-[16/10] w-full"
                            />
                          </button>
                        </div>

                        <div className={cn(isFeatured ? "lg:col-span-5" : "")}>
                          <p className="font-mono text-xs text-cobalt uppercase">
                            {project.index} · {project.category} · {project.year}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-bold text-ink-light">
                            {project.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-ink-light-secondary">
                            {project.shortDescription}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.tools.map((tool) => (
                              <span
                                key={tool}
                                className="border border-[#0B1220]/10 bg-warm-surface px-2.5 py-1 font-mono text-[11px] text-ink-light-secondary"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setActiveProject(project)}
                              className="inline-flex items-center gap-1.5 bg-cobalt px-4 py-2 text-xs font-medium text-warm-white transition-colors hover:bg-cobalt-hover"
                            >
                              View Project Details
                            </button>
                            <button
                              type="button"
                              onClick={() => openProjectPreview(project)}
                              className="inline-flex items-center gap-1.5 border border-[#0B1220]/15 px-3.5 py-2 font-mono text-xs text-ink-light hover:border-cobalt"
                            >
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                              Gallery
                            </button>
                            {project.externalUrl ? (
                              <ExternalLink
                                href={project.externalUrl}
                                className="inline-flex items-center gap-1 font-mono text-xs text-cobalt hover:underline"
                              >
                                External Link
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </ExternalLink>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Optional Project Detail Modal (active when projects are added) */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#0B1220]/20 bg-white p-6 text-ink-light sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#0B1220]/10 pb-4">
              <div>
                <p className="font-mono text-xs text-cobalt uppercase">
                  {activeProject.index} · {activeProject.category}
                </p>
                <h3
                  id="project-detail-title"
                  className="mt-1 font-display text-2xl font-bold"
                >
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="border border-[#0B1220]/20 px-3 py-1.5 font-mono text-xs hover:border-cobalt"
              >
                Close
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-light-secondary">
              <div>
                <p className="font-mono text-[11px] text-cobalt uppercase">
                  Problem / Objective
                </p>
                <p className="mt-1">{activeProject.problemOrObjective}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-cobalt uppercase">
                  My Contribution
                </p>
                <p className="mt-1">{activeProject.contribution}</p>
              </div>
              {activeProject.verifiedOutcome ? (
                <div>
                  <p className="font-mono text-[11px] text-cobalt uppercase">
                    Verified Outcome
                  </p>
                  <p className="mt-1">{activeProject.verifiedOutcome}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        assetManifest={assetManifest}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
