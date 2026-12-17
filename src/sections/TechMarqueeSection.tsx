import { useLanguage } from "@/context/LanguageContext";
import { SkillIcon } from "@/components/ui/SkillIcon";

export function TechMarqueeSection() {
  const { t } = useLanguage();
  const items = t.marquee.items;

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      data-testid="tech-marquee-section"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-5 sm:py-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="marquee-mask overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 shadow-[var(--shadow-pill)]">
          <div className="marquee-track flex w-max items-center gap-3 px-4">
            {items.map((item) => (
              <div
                key={`primary-${item.name}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                <SkillIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
            {items.map((item) => (
              <div
                key={`clone-${item.name}`}
                aria-hidden="true"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)]"
              >
                <SkillIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
