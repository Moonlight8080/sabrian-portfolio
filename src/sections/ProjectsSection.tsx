import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/i18n/types";

const FOLDER_TONE_STYLES: Record<
  ProjectItem["folderTone"],
  { tab: string; pocket: string; badge: string }
> = {
  cobalt: {
    tab: "bg-[#1D4ED8] text-white",
    pocket: "from-[#1D4ED8] to-[#1E3A8A]",
    badge: "bg-white/15 text-white",
  },
  cyan: {
    tab: "bg-[#0369A1] text-white",
    pocket: "from-[#0369A1] to-[#0C4A6E]",
    badge: "bg-white/15 text-white",
  },
  indigo: {
    tab: "bg-[#3730A3] text-white",
    pocket: "from-[#3730A3] to-[#1E1B4B]",
    badge: "bg-white/15 text-white",
  },
  slate: {
    tab: "bg-[#1E293B] text-white",
    pocket: "from-[#1E293B] to-[#0F172A]",
    badge: "bg-white/15 text-white",
  },
  ocean: {
    tab: "bg-[#0369A1] text-white",
    pocket: "from-[#0369A1] to-[#1E3A8A]",
    badge: "bg-white/15 text-white",
  },
};

export function ProjectsSection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                {t.projects.eyebrow}
              </p>
              <h2
                id="projects-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                {t.projects.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {t.projects.subheading}
              </p>
            </div>

            <a
              href={profileConfig.mailtoUrl}
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{t.projects.emailMeCta}</span>
            </a>
          </div>
        </Reveal>

        {/* Category Filters */}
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
                  "min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)] shadow-xs"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Tactile Die-Cut Folder Project Cards (3-column desktop grid) */}
        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => {
            const tone = FOLDER_TONE_STYLES[project.folderTone];
            const isContain = project.imageFit === "contain";
            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 55, 220)}>
                <article
                  data-testid={`project-card-${project.id}`}
                  className="group flex h-full flex-col"
                >
                  {/* Folder Top Tab */}
                  <div className="flex items-end justify-between gap-2 px-3">
                    <span
                      className={cn(
                        "inline-flex max-w-[66%] items-center truncate whitespace-nowrap rounded-t-2xl px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider",
                        tone.tab
                      )}
                    >
                      {project.folderTag}
                    </span>
                    <span className="shrink-0 whitespace-nowrap pb-1 font-mono text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
                      {project.period}
                    </span>
                  </div>

                  {/* Die-Cut Folder Body */}
                  <div className="flex flex-1 flex-col overflow-hidden rounded-3xl rounded-tl-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Screenshot Preview Pocket */}
                    <div
                      className={cn(
                        "relative bg-gradient-to-br p-3 pb-0",
                        tone.pocket
                      )}
                    >
                      <div
                        className={cn(
                          "aspect-[16/10] w-full overflow-hidden rounded-t-2xl border border-white/20 shadow-sm transition-transform duration-300 group-hover:-translate-y-1",
                          isContain ? "bg-[#f8fafc] p-1.5" : "bg-slate-900"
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
                              isContain ? "object-contain" : "object-cover",
                              project.imagePosition === "top"
                                ? "object-top"
                                : "object-center"
                            )}
                          />
                        </picture>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-semibold text-[var(--accent)]">
                          {project.organization}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
                          {project.shortTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="mt-5 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tools.slice(0, 4).map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          data-testid={`open-project-${project.id}`}
                          className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] cursor-pointer"
                        >
                          <span>{t.projects.openCaseStudy}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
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
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {selectedProject.categoryLabel} · {selectedProject.period}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                {selectedProject.organization}
              </p>
            </div>

            <div
              className={cn(
                "overflow-hidden rounded-2xl border border-[var(--border-subtle)]",
                selectedProject.imageFit === "contain"
                  ? "bg-[#f8fafc] p-2"
                  : "bg-[var(--bg-subtle)]"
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
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.context}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.context}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.problem}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.role}
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.approach}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.approach}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                {t.projects.labels.outcome}
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                {selectedProject.outcome}
              </p>
            </div>

            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.projects.labels.tools}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
