import type { AboutContent, HighlightMetric } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { LineDraw } from "@/components/motion/line-draw";
import { ImageReveal } from "@/components/motion/image-reveal";
import { MediaSlot } from "@/components/ui/media-slot";

interface AboutSectionProps {
  about: AboutContent;
  highlights: HighlightMetric[];
  assetManifest: Record<string, boolean>;
}

export function AboutSection({
  about,
  highlights,
  assetManifest,
}: AboutSectionProps) {
  const portraitOverrideExists = Boolean(
    assetManifest[about.workspaceImage.src],
  );

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-light bg-[#F5F6F8] py-16 text-ink-light sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* 4-Pillar Operational Strip */}
        <div className="mb-12 border-y border-[#0B1220]/12 py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {about.pillars.map((pillar) => (
              <div key={pillar.word} className="flex items-start gap-3">
                <span className="mt-1 font-mono text-xs font-medium text-[#2D4BD6]">
                  {pillar.index}
                </span>
                <div>
                  <p className="font-display text-lg font-bold tracking-tight text-ink-light">
                    {pillar.word}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-light-muted">
                    {pillar.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 border-t border-[#0B1220]/10 pt-4 font-serif text-xl leading-snug text-ink-light sm:text-2xl">
            &ldquo;{about.centralNarrative}&rdquo;
          </p>
        </div>

        {/* Editorial About Spread */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                01 / About Me
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-ink-light sm:text-4xl"
              >
                Where systems thinking meets everyday operations
              </h2>
            </Reveal>

            <LineDraw accent="subtle-light" className="my-6" />

            <ImageReveal
              parallax
              className="border border-[#0B1220]/12 bg-white p-2.5"
            >
              <MediaSlot
                asset={about.workspaceImage}
                exists={portraitOverrideExists}
                variant="landscape"
                theme="light"
                className="aspect-[16/10] w-full"
              />
            </ImageReveal>

            <dl className="mt-6 grid grid-cols-1 gap-3.5 border-t border-[#0B1220]/12 pt-5 sm:grid-cols-2">
              {about.identityFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-ink-light-muted uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-ink-light">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="clip-up">
              <blockquote className="border-l-2 border-[#2D4BD6] pl-5 font-serif text-2xl leading-snug text-ink-light sm:pl-6 sm:text-[1.85rem]">
                &ldquo;{about.pullQuote}&rdquo;
              </blockquote>
            </Reveal>

            <div className="mt-7 space-y-4 text-base leading-[1.72] text-ink-light-secondary">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Verified Quantitative Highlights */}
        <div
          id="highlights"
          aria-labelledby="highlights-heading"
          className="mt-16 border-t border-[#0B1220]/12 pt-12"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                Verified Operational Highlights
              </p>
              <h3
                id="highlights-heading"
                className="mt-2 font-display text-2xl font-bold text-ink-light sm:text-3xl"
              >
                Measurable impact across fieldwork &amp; administration
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-light-muted sm:text-sm">
              Each metric reflects an independent operational milestone across
              BPS SE2026, BPS internal systems, and Berkah Jaya Furniture.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((metric, idx) => (
              <Reveal key={metric.id} variant="fade-up" delayMs={idx * 70}>
                <article className="flex h-full flex-col justify-between border border-[#0B1220]/12 bg-white p-5 transition-colors hover:border-[#2D4BD6]">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#2D4BD6] uppercase">
                      {metric.organizationTag}
                    </p>
                    <div className="mt-3 font-display text-4xl font-bold tracking-tight text-ink-light sm:text-5xl">
                      <CountUp
                        target={metric.rawValue}
                        suffix={metric.suffix}
                        durationMs={650}
                      />
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-ink-light">
                      {metric.title}
                    </h4>
                  </div>
                  <p className="mt-4 border-t border-[#0B1220]/10 pt-3 text-xs leading-relaxed text-ink-light-muted">
                    {metric.description}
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
