import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectCategory, ProjectItem } from "@/i18n/types";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function ProjectMedia({
  project,
  hoverScale = false,
}: {
  project: ProjectItem;
  hoverScale?: boolean;
}) {
  const isContain = project.imageFit === "contain";
  const imgClass = cn(
    "h-full w-full transition-transform duration-500",
    isContain
      ? "object-contain p-1.5"
      : cn("object-cover", project.imagePosition || "object-center"),
    hoverScale && !isContain ? "group-hover:scale-[1.03]" : ""
  );

  return (
    <div
      className={cn(
        "aspect-[16/9] w-full overflow-hidden",
        isContain ? "bg-[#f8fafc]" : "bg-[var(--bg-subtle)]"
      )}
    >
      <picture>
        {project.webpImage && <source srcSet={project.webpImage} type="image/webp" />}
        <img
          src={project.image}
          alt={project.imageAlt}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className={imgClass}
        />
      </picture>
    </div>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    selectedCategory === "all"
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.projects.eyebrow}
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
            >
              {t.projects.heading}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t.projects.subheading}
            </p>
          </div>
        </Reveal>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {t.projects.filters.map((filter) => {
            const isSelected = selectedCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setSelectedCategory(filter.id)}
                aria-pressed={isSelected}
                className={cn(
                  "min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors cursor-pointer",
                  isSelected
                    ? "border-[var(--accent-solid)] bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={project.id}
              delayMs={idx * 40}
              className={cn(idx === 0 && visibleProjects.length % 2 === 1 ? "md:col-span-2" : "")}
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] transition-colors hover:border-[var(--border-strong)]">
                <ProjectMedia project={project} hoverScale />

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">
                        {project.categoryLabel}
                      </span>
                      <span className="text-[var(--text-muted)]">{project.period}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                      {project.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      data-testid={`open-project-${project.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--accent)] transition-colors hover:border-[var(--accent)] cursor-pointer"
                    >
                      <span>{t.projects.openCaseStudy}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <Modal
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        titleId="project-modal-title"
        closeLabel={t.projects.modalClose}
      >
        {activeProject && (
          <div className="pr-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              {activeProject.categoryLabel} · {activeProject.period}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              {activeProject.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
              {activeProject.organization}
            </p>

            <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
              <ProjectMedia project={activeProject} />
            </div>

            <dl className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.projects.labels.context}
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{activeProject.context}</dd>
              </div>
              <div>
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.projects.labels.problem}
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{activeProject.problem}</dd>
              </div>
              <div>
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.projects.labels.role}
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{activeProject.role}</dd>
              </div>
              <div>
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.projects.labels.approach}
                </dt>
                <dd className="mt-1 text-[var(--text-secondary)]">{activeProject.approach}</dd>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {t.projects.labels.outcome}
                </dt>
                <dd className="mt-1 font-medium text-[var(--text-primary)]">
                  {activeProject.outcome}
                </dd>
              </div>
              <div>
                <dt className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {t.projects.labels.tools}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {activeProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                    >
                      {tool}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </Modal>
    </section>
  );
}
