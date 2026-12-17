import { useLanguage } from "@/context/LanguageContext";
import { SkillIcon } from "@/components/ui/SkillIcon";

/**
 * Reference-matched Stadium Marquee Capsule (`ref-1440-marquee.png`):
 * Full-width dark espresso rounded-full capsule with edge alpha masks and
 * individual monochrome blush-white tool pills for Sabrian's verified tools.
 */
export function TechMarqueeSection() {
  const { t } = useLanguage();
  const items = t.marquee.items;

  return (
    <section
      aria-label={t.marquee.ariaLabel}
      data-testid="tech-marquee-section"
      className="bg-[var(--bg-canvas)] px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="marquee-mask overflow-hidden rounded-full border border-[rgba(253,226,232,0.16)] bg-[var(--bg-marquee)] px-8 py-6 shadow-[0_18px_44px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(253,226,232,0.16)]">
          <div className="marquee-track flex w-max items-center gap-5">
            {items.map((item) => (
              <div
                key={`primary-${item.name}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[rgba(253,226,232,0.12)] bg-[rgba(24,13,17,0.72)] px-4 py-2 text-[13.5px] font-semibold text-[#FDE2E8]/90"
              >
                <SkillIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0 text-[#FDE2E8]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
            {items.map((item) => (
              <div
                key={`clone-${item.name}`}
                aria-hidden="true"
                className="marquee-clone inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[rgba(253,226,232,0.12)] bg-[rgba(24,13,17,0.72)] px-4 py-2 text-[13.5px] font-semibold text-[#FDE2E8]/90"
              >
                <SkillIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0 text-[#FDE2E8]" />
                <span className="whitespace-nowrap">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
