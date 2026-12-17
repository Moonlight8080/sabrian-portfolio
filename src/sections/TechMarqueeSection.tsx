import { useLanguage } from "@/context/LanguageContext";
import { SkillIcon } from "@/components/ui/SkillIcon";

/**
 * Clean architectural technology strip displaying only verified tools Sabrian uses.
 * Zero nested pill clutter; subtle continuous drift that respects prefers-reduced-motion.
 */
export function TechMarqueeSection() {
  const { t } = useLanguage();
  const items = t.marquee.items;

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      data-testid="tech-marquee-section"
      className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-9 py-1">
            {items.map((item) => (
              <div
                key={`primary-${item.name}`}
                className="inline-flex shrink-0 items-center gap-2.5 text-[13px] font-medium text-[var(--text-secondary)]"
              >
                <SkillIcon iconKey={item.iconKey} className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
            {items.map((item) => (
              <div
                key={`clone-${item.name}`}
                aria-hidden="true"
                className="marquee-clone inline-flex shrink-0 items-center gap-2.5 text-[13px] font-medium text-[var(--text-secondary)]"
              >
                <SkillIcon iconKey={item.iconKey} className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
