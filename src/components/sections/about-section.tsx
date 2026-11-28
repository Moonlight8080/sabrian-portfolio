import type { AboutContent } from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { ImageReveal } from "@/components/motion/image-reveal";
import { MediaSlot } from "@/components/ui/media-slot";

interface AboutSectionProps {
  about: AboutContent;
  assetManifest: Record<string, boolean>;
}

export function AboutSection({ about, assetManifest }: AboutSectionProps) {
  const secondaryExists = Boolean(assetManifest[about.secondaryPortrait.src]);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-light bg-[#F5F6F8] py-20 text-ink-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Rail & Replaceable Secondary Portrait */}
          <div className="lg:col-span-5">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                01 / About Me
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-ink-light sm:text-4xl"
              >
                Where systems thinking meets everyday operations
              </h2>
            </Reveal>

            <LineDraw accent="subtle-light" className="my-7" />

            <ImageReveal parallax className="border border-[#0B1220]/12 bg-warm-surface p-3">
              <MediaSlot
                asset={about.secondaryPortrait}
                exists={secondaryExists}
                variant="portrait"
                theme="light"
                className="aspect-[4/5] w-full"
              />
            </ImageReveal>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#0B1220]/12 pt-5 sm:grid-cols-2">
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

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-7 lg:pt-2">
            <Reveal variant="clip-up" durationMs={680}>
              <blockquote className="border-l-2 border-cobalt pl-5 font-serif text-2xl leading-snug text-ink-light sm:pl-7 sm:text-[2rem]">
                &ldquo;{about.pullQuote}&rdquo;
              </blockquote>
            </Reveal>

            <div className="mt-8 space-y-5 text-base leading-[1.75] text-ink-light-secondary sm:text-[1.0625rem]">
              {about.paragraphs.map((paragraph, idx) => (
                <Reveal key={idx} variant="fade-up" delayMs={idx * 70}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
