import type { LanguageItem } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";

interface LanguagesSectionProps {
  languages: LanguageItem[];
}

export function LanguagesSection({ languages }: LanguagesSectionProps) {
  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="section-light border-t border-[#0B1220]/10 bg-[#ECEEF2] py-16 text-ink-light sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                08 / Languages
              </p>
              <h2
                id="languages-heading"
                className="mt-2 font-display text-2xl font-bold text-ink-light sm:text-3xl"
              >
                Communication fluency
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {languages.map((lang, idx) => (
              <Reveal key={lang.name} variant="fade-up" delayMs={idx * 90}>
                <article className="flex h-full flex-col justify-between border border-[#0B1220]/12 bg-white p-6">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#0B1220]/10 pb-3.5">
                    <h3 className="font-display text-2xl font-bold text-ink-light">
                      {lang.name}
                    </h3>
                    <span className="border border-cobalt/30 bg-cobalt/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#2D4BD6]">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-ink-light-secondary">
                    {lang.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
