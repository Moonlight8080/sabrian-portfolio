"use client";

import { useMemo, useState } from "react";
import { Award, Expand } from "lucide-react";
import type { CertificateItem } from "@/types/profile";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { MediaSlot } from "@/components/ui/media-slot";
import { Lightbox, type LightboxSlide } from "@/components/motion/lightbox";

interface CertificationsSectionProps {
  certificates: CertificateItem[];
  assetManifest: Record<string, boolean>;
}

export function CertificationsSection({
  certificates,
  assetManifest,
}: CertificationsSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides: LightboxSlide[] = useMemo(
    () =>
      certificates.map((cert) => ({
        id: cert.id,
        eyebrow: `Certificate ${cert.index} · ${cert.year}`,
        title: cert.title,
        subtitle: cert.issuer,
        meta: `${cert.category} · Slot: ${cert.image.src}`,
        asset: cert.image,
      })),
    [certificates],
  );

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="bg-[#0B1220] py-20 text-warm-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cyan uppercase">
                06 / Certifications &amp; Development
              </p>
              <h2
                id="certificates-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-warm-white sm:text-4xl lg:text-5xl"
              >
                Continuous learning across data, AI, SQL &amp; operations
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal variant="fade-up" delayMs={100}>
              <p className="text-sm leading-relaxed text-ink-dark-muted sm:text-base">
                Nine documented credentials spanning workplace readiness, BPS
                census training, language assessment, SQL, Python, AI, and
                Microsoft Fabric. Click any credential to open the interactive
                gallery lightbox.
              </p>
            </Reveal>
          </div>
        </div>

        <LineDraw accent="cobalt" className="my-10" />

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {certificates.map((cert, idx) => {
            const exists = Boolean(assetManifest[cert.image.src]);
            const colSpan = cert.featured
              ? "md:col-span-6 lg:col-span-6"
              : "md:col-span-6 lg:col-span-4";

            return (
              <Reveal
                key={cert.id}
                variant="fade-up"
                delayMs={(idx % 3) * 80}
                className={cn("flex", colSpan)}
              >
                <article className="group flex w-full flex-col justify-between border border-white/12 bg-[#111827] p-4 transition-colors duration-200 hover:border-cobalt sm:p-5">
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {cert.index} · {cert.year}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-ink-dark-muted uppercase">
                        {cert.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="block w-full text-left"
                      aria-label={`Preview certificate ${cert.index}: ${cert.title}`}
                    >
                      <MediaSlot
                        asset={cert.image}
                        exists={exists}
                        variant="certificate"
                        theme="dark"
                        className={cn(
                          "w-full transition-transform duration-300 group-hover:scale-[1.01]",
                          cert.featured ? "aspect-[16/10]" : "aspect-[16/11]",
                        )}
                      />
                    </button>

                    <h3 className="mt-4 font-display text-base font-semibold leading-snug text-warm-white sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-ink-dark-muted">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan transition-colors hover:text-warm-white"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Open in Lightbox
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <Lightbox
        slides={slides}
        activeIndex={lightboxIndex}
        assetManifest={assetManifest}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
