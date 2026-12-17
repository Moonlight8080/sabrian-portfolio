import { useState } from "react";
import { ArrowUpRight, Mail, Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/i18n/types";

const FOLDER_ACCENT_MAP: Record<
  ProjectItem["folderTone"],
  { back: string; tab: string }
> = {
  cobalt: { back: "bg-[#6B1D36]", tab: "bg-[#8A2646]" },
  cyan: { back: "bg-[#1B4D3E]", tab: "bg-[#256652]" },
  indigo: { back: "bg-[#5C2D1E]", tab: "bg-[#7A3B27]" },
  slate: { back: "bg-[#4A203B]", tab: "bg-[#642C50]" },
  ocean: { back: "bg-[#244252]", tab: "bg-[#31596E]" },
};

/**
 * Reference-matched 3-Column 3D Frosted-Glass Folder Project Grid (`ref-1440-projects.png`):
 * - 3-column desktop grid (`repeat(3, 1fr)`), dark rounded `.latasya-card` panels.
 * - Interactive 3D die-cut frosted-glass folder (hover to lean, click to open flap).
 * - Peeking real Sabrian project screenshots, monochrome pills, and `[View Details ↗]` modal.
 */
export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [openFolders, setOpenFolders] = useState<Record<string, boolean>>({});
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((project) => project.category === activeCategory);

  const toggleFolder = (id: string) => {
    setOpenFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="font-script text-[clamp(2.8rem,6.2vw,5rem)] leading-[1.05] text-[#FDE2E8]"
            >
              {t.projects.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
              {t.projects.subheading}
            </p>
          </div>

          <a
            href={profileConfig.mailtoUrl}
            className="latasya-glass-btn inline-flex min-h-[42px] w-fit shrink-0 items-center gap-2 rounded-full px-5 text-xs font-bold"
          >
            <Mail className="h-4 w-4 text-[#FDE2E8]" aria-hidden="true" />
            <span>{t.projects.emailMeCta}</span>
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {t.projects.filters.map((filter) => {
            const isSelected = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(filter.id)}
                className={cn(
                  "min-h-[38px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#B83253] text-white"
                    : "border border-[rgba(253,226,232,0.14)] bg-[rgba(35,18,24,0.65)] text-[#FDE2E8]/85 hover:border-[rgba(253,226,232,0.3)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 3-Column 3D Frosted-Glass Folder Grid */}
        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => {
            const tone = FOLDER_ACCENT_MAP[project.folderTone];
            const isOpen = Boolean(openFolders[project.id]);
            const isContain = project.imageFit === "contain";

            return (
              <article
                key={project.id}
                data-testid={`project-card-${project.id}`}
                className="latasya-card flex h-full flex-col overflow-hidden rounded-[20px] pt-5 transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Interactive 3D Frosted-Glass Folder Stage */}
                <div className="px-5">
                  <div
                    className="gf-stage relative mx-auto h-[235px] w-full max-w-[330px] cursor-pointer select-none"
                    data-open={isOpen ? "true" : "false"}
                    onClick={() => toggleFolder(project.id)}
                  >
                    {/* Colored Back Folder Tab + Pocket */}
                    <div
                      className={cn(
                        "absolute top-0 left-0 h-7 w-[48%] rounded-t-[14px] border-t border-x border-white/15",
                        tone.tab
                      )}
                    />
                    <div
                      className={cn(
                        "absolute inset-x-0 top-5 bottom-0 rounded-[18px] rounded-tl-none border border-white/12 shadow-inner",
                        tone.back
                      )}
                    />

                    {/* Peeking Real Project Screenshot Sheet */}
                    <div
                      className={cn(
                        "gf-sheet absolute inset-x-3 top-8 bottom-6 overflow-hidden rounded-xl border border-white/25 shadow-lg",
                        isContain ? "bg-[#f8f5f6] p-1.5" : "bg-[#180D11]"
                      )}
                    >
                      <picture>
                        {project.webpImage && (
                          <source srcSet={project.webpImage} type="image/webp" />
                        )}
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className={cn(
                            "h-full w-full",
                            isContain ? "object-contain" : "object-cover object-top"
                          )}
                        />
                      </picture>
                    </div>

                    {/* Smoked Frosted-Glass Front Flap (~60% height matching Reference) */}
                    <div className="gf-flap absolute inset-x-0 bottom-0 flex h-[142px] items-end justify-between rounded-[18px] border border-[rgba(253,226,232,0.22)] bg-gradient-to-b from-[rgba(38,20,27,0.52)] via-[rgba(24,12,17,0.78)] to-[rgba(18,9,13,0.92)] p-4 shadow-[inset_0_1px_0_rgba(253,226,232,0.28)] backdrop-blur-xl">
                      <div className="min-w-0 pr-2">
                        <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDE2E8]/80">
                          {project.categoryLabel}
                        </p>
                        <p className="truncate font-display text-sm font-bold text-white">
                          {project.shortTitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFolder(project.id);
                        }}
                        aria-label={`Toggle folder preview for ${project.shortTitle}`}
                        aria-expanded={isOpen}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[rgba(253,226,232,0.22)] bg-[rgba(38,19,26,0.88)] text-[#FDE2E8] transition-transform cursor-pointer"
                      >
                        <Plus
                          className={cn(
                            "h-4 w-4 transition-transform duration-300",
                            isOpen && "rotate-45"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-center font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {t.projects.folderHint}
                  </p>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 pt-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#FDE2E8]/75">
                      <span className="truncate">{project.organization}</span>
                      <span className="shrink-0 tabular-nums">{project.period}</span>
                    </div>

                    <h3 className="mt-2 font-display text-[1.15rem] font-bold leading-snug text-[#F8F3F1]">
                      {project.shortTitle}
                    </h3>
                    <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-[#EFE6E4]/88">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-[rgba(253,226,232,0.12)] bg-[rgba(62,39,35,0.45)] px-2.5 py-1 text-[11px] font-medium text-[#FDE2E8]/90"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 border-t border-[rgba(253,226,232,0.1)] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        data-testid={`open-project-${project.id}`}
                        className="latasya-glass-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-bold cursor-pointer"
                      >
                        <span>{t.projects.openCaseStudy}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#FDE2E8]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <Modal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        titleId="project-modal-title"
        closeLabel={t.projects.modalClose}
        size="wide"
      >
        {selectedProject && (
          <div className="space-y-6 pr-2">
            <div>
              <p className="font-mono text-xs font-semibold text-[#FF7597] tabular-nums">
                {selectedProject.categoryLabel} · {selectedProject.period}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FDE2E8] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#EFE6E4]/85">
                {selectedProject.organization}
              </p>
            </div>

            <div
              className={cn(
                "overflow-hidden rounded-2xl border border-[rgba(253,226,232,0.16)]",
                selectedProject.imageFit === "contain"
                  ? "bg-[#f8f5f6] p-2"
                  : "bg-[#150B0E]"
              )}
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className={cn(
                  "mx-auto max-h-[50vh] w-full",
                  selectedProject.imageFit === "contain"
                    ? "object-contain"
                    : "object-cover"
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[rgba(253,226,232,0.12)] bg-[rgba(21,11,14,0.7)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF7597]">
                  {t.projects.labels.context}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE6E4]/90">
                  {selectedProject.context}
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(253,226,232,0.12)] bg-[rgba(21,11,14,0.7)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF7597]">
                  {t.projects.labels.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE6E4]/90">
                  {selectedProject.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(253,226,232,0.12)] bg-[rgba(21,11,14,0.7)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF7597]">
                  {t.projects.labels.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE6E4]/90">
                  {selectedProject.role}
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(253,226,232,0.12)] bg-[rgba(21,11,14,0.7)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF7597]">
                  {t.projects.labels.approach}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE6E4]/90">
                  {selectedProject.approach}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[rgba(253,226,232,0.24)] bg-[#B83253]/20 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FDE2E8]">
                {t.projects.labels.outcome}
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                {selectedProject.outcome}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-[rgba(253,226,232,0.12)] pt-4">
              {selectedProject.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-[rgba(253,226,232,0.14)] bg-[rgba(62,39,35,0.45)] px-3 py-1 text-xs font-medium text-[#FDE2E8]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
