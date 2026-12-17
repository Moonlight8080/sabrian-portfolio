import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { profileConfig } from "@/data/profileConfig";
import { Modal } from "@/components/ui/Modal";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { ProjectCategory, ProjectItem } from "@/i18n/types";

interface TiltProjectCardProps {
  project: ProjectItem;
  indexLabel: string;
  openLabel: string;
  onOpen: (project: ProjectItem) => void;
  featuredSpan?: boolean;
}

/**
 * Editorial Project Card with subtle desktop-only pointer tilt (Motion Scene 10).
 * Touch devices and prefers-reduced-motion never execute pointer tilt.
 */
function TiltProjectCard({
  project,
  indexLabel,
  openLabel,
  onOpen,
  featuredSpan = false,
}: TiltProjectCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const rotateXRef = useRef<((v: number) => gsap.core.Tween) | null>(null);
  const rotateYRef = useRef<((v: number) => gsap.core.Tween) | null>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    ensureGsapRegistered();
    const card = cardRef.current;
    if (!card || typeof window === "undefined") return;

    const finePointer =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    canTiltRef.current = Boolean(finePointer && !prefersReducedMotion());

    if (!canTiltRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(card, { transformPerspective: 1100, transformStyle: "preserve-3d" });
      rotateXRef.current = gsap.quickTo(card, "rotateX", {
        duration: 0.35,
        ease: "power2.out",
      });
      rotateYRef.current = gsap.quickTo(card, "rotateY", {
        duration: 0.35,
        ease: "power2.out",
      });
    }, card);

    return () => {
      ctx.revert();
      rotateXRef.current = null;
      rotateYRef.current = null;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canTiltRef.current || e.pointerType !== "mouse") return;
    const card = cardRef.current;
    if (!card || !rotateXRef.current || !rotateYRef.current) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYRef.current(x * 7);
    rotateXRef.current(-y * 7);
  };

  const handlePointerLeave = () => {
    if (!canTiltRef.current) return;
    rotateXRef.current?.(0);
    rotateYRef.current?.(0);
  };

  const isContain = project.imageFit === "contain";

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-testid={`project-card-${project.id}`}
      className={cn(
        "group flex flex-col border-t border-[var(--border-strong)] pt-6 transition-colors",
        featuredSpan && "md:col-span-2 md:grid md:grid-cols-12 md:items-start md:gap-8"
      )}
    >
      {/* Framed Real Project Screenshot */}
      <div className={cn(featuredSpan && "md:col-span-7")}>
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--accent)] tabular-nums">
            {indexLabel} · {project.categoryLabel}
          </span>
          <span className="tabular-nums">{project.period}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`${openLabel}: ${project.title}`}
          className={cn(
            "block w-full overflow-hidden rounded-xl border border-[var(--border)] transition-transform duration-300 group-hover:border-[var(--border-strong)] cursor-pointer",
            isContain ? "bg-[#f8f8f6] p-2" : "bg-[var(--bg-subtle)]"
          )}
        >
          <div className="aspect-[16/10] w-full overflow-hidden rounded-lg">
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
                  "h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]",
                  isContain ? "object-contain" : "object-cover",
                  project.imagePosition === "top" ? "object-top" : "object-center"
                )}
              />
            </picture>
          </div>
        </button>
      </div>

      {/* Editorial Copy & Case-Study Action */}
      <div
        className={cn(
          "mt-5 flex flex-1 flex-col justify-between",
          featuredSpan && "md:col-span-5 md:mt-7 md:self-center"
        )}
      >
        <div>
          <p className="text-xs font-semibold text-[var(--accent)]">
            {project.organization}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
            {project.shortTitle}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.tagline}
          </p>
          {featuredSpan && (
            <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {project.outcome}
            </p>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            {project.tools.join(" · ")}
          </p>

          <button
            type="button"
            onClick={() => onOpen(project)}
            data-testid={`open-project-${project.id}`}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-solid)] hover:text-[var(--accent-contrast)] cursor-pointer"
          >
            <span>{openLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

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
      className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
            >
              {t.projects.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.projects.subheading}
            </p>
          </div>

          <a
            href={profileConfig.mailtoUrl}
            className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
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
                  "min-h-[40px] rounded-full px-4 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[var(--accent-solid)] text-[var(--accent-contrast)]"
                    : "border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Two-Column Editorial Project Grid on Desktop, One Column on Small Screens */}
        <div
          data-testid="projects-grid"
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10"
        >
          {visibleProjects.map((project, idx) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              indexLabel={`0${idx + 1}`}
              openLabel={t.projects.openCaseStudy}
              onOpen={setSelectedProject}
              featuredSpan={visibleProjects.length % 2 === 1 && idx === 0}
            />
          ))}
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
              <p className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                {selectedProject.categoryLabel} · {selectedProject.period}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                {selectedProject.organization}
              </p>
            </div>

            <div
              className={cn(
                "overflow-hidden rounded-xl border border-[var(--border)]",
                selectedProject.imageFit === "contain"
                  ? "bg-[#f8f8f6] p-2"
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

            <div className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.context}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.context}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.problem}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.role}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {t.projects.labels.approach}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.approach}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                {t.projects.labels.outcome}
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                {selectedProject.outcome}
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {t.projects.labels.tools}
              </p>
              <p className="mt-2 font-mono text-xs text-[var(--text-primary)]">
                {selectedProject.tools.join(" · ")}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
