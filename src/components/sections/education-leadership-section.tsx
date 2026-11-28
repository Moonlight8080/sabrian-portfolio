"use client";

import { useMemo, useState } from "react";
import { Expand, GraduationCap, Users } from "lucide-react";
import type {
  EducationData,
  LeadershipRole,
  MediaAssetRef,
} from "@/types/profile";
import { Reveal } from "@/components/motion/reveal";
import { LineDraw } from "@/components/motion/line-draw";
import { ImageReveal } from "@/components/motion/image-reveal";
import { MediaSlot } from "@/components/ui/media-slot";
import { Lightbox, type LightboxSlide } from "@/components/motion/lightbox";

interface EducationLeadershipSectionProps {
  education: EducationData;
  leadership: {
    intro: string;
    roles: LeadershipRole[];
    gallery: MediaAssetRef[];
  };
  assetManifest: Record<string, boolean>;
}

export function EducationLeadershipSection({
  education,
  leadership,
  assetManifest,
}: EducationLeadershipSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const logoExists = Boolean(assetManifest[education.logo.src]);
  const campusExists = Boolean(assetManifest[education.campusPhoto.src]);

  const gallerySlides: LightboxSlide[] = useMemo(
    () => [
      {
        id: "campus-photo",
        eyebrow: "05 · Education",
        title: education.institution,
        subtitle: education.campusPhoto.caption,
        meta: `${education.degree} · ${education.period}`,
        asset: education.campusPhoto,
      },
      ...leadership.gallery.map((item, idx) => ({
        id: `leadership-photo-${idx}`,
        eyebrow: "05B · Leadership & Community",
        title: item.caption,
        subtitle: "Organizational & community involvement documentation",
        meta: "UIN Raden Intan Lampung · Student Activities & KKN 2022",
        asset: item,
      })),
    ],
    [education, leadership.gallery],
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-light bg-[#F5F6F8] py-20 text-ink-light sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Part A: Formal Education */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                05 / Education
              </p>
              <h2
                id="education-heading"
                className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-ink-light sm:text-4xl lg:text-5xl"
              >
                {education.institution}
              </h2>
            </Reveal>

            <div className="mt-6 flex items-center gap-4 border-y border-[#0B1220]/12 py-4">
              <MediaSlot
                asset={education.logo}
                exists={logoExists}
                variant="logo"
                theme="light"
                className="h-14 w-14"
              />
              <div>
                <p className="font-display text-xl font-semibold text-ink-light">
                  {education.degree}
                </p>
                <p className="mt-0.5 font-mono text-xs text-cobalt">
                  {education.period} · {education.location}
                </p>
              </div>
            </div>

            <Reveal variant="fade-up" delayMs={80}>
              <p className="mt-6 text-base leading-relaxed text-ink-light-secondary">
                {education.description}
              </p>
            </Reveal>

            <div className="mt-7 border border-[#0B1220]/12 bg-white p-5">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-cobalt uppercase">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Activities &amp; Societies
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-ink-light">
                {education.activitiesAndSocieties.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="border border-[#0B1220]/12 bg-white p-3">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="group block w-full text-left"
                aria-label="Inspect UIN Raden Intan Lampung campus photo slot"
              >
                <MediaSlot
                  asset={education.campusPhoto}
                  exists={campusExists}
                  variant="landscape"
                  theme="light"
                  className="aspect-[3/2] w-full transition-colors group-hover:border-cobalt"
                />
                <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-cobalt">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect campus visual
                </span>
              </button>
            </ImageReveal>
          </div>
        </div>

        <LineDraw accent="subtle-light" className="my-16" />

        {/* Part B: Leadership & Organizational Experience */}
        <div id="leadership" aria-labelledby="leadership-heading">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal variant="fade-up">
                <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-cobalt uppercase">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Leadership &amp; Organizational Experience
                </p>
                <h3
                  id="leadership-heading"
                  className="mt-3 font-display text-2xl leading-tight font-bold text-ink-light sm:text-3xl"
                >
                  Coordinating teams, events &amp; community programs
                </h3>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-ink-light-muted">
                {leadership.intro}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {leadership.roles.map((role, idx) => (
              <Reveal key={role.id} variant="fade-up" delayMs={idx * 90}>
                <article className="flex h-full flex-col justify-between border border-[#0B1220]/12 bg-white p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-cobalt">
                        {role.index}
                      </span>
                      {role.period ? (
                        <span className="border border-[#0B1220]/12 bg-warm-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-light-muted">
                          {role.period}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="mt-3 font-display text-xl font-bold text-ink-light">
                      {role.role}
                    </h4>
                    <p className="mt-1 text-sm font-semibold text-cobalt">
                      {role.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-light-secondary">
                      {role.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-[#0B1220]/10 pt-4 text-xs text-ink-light-secondary">
                    {role.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 bg-cobalt"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Replaceable Organizational & Community Gallery Slots */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {leadership.gallery.map((photo, idx) => {
              const photoExists = Boolean(assetManifest[photo.src]);
              return (
                <Reveal key={photo.src} variant="scale-soft" delayMs={idx * 80}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx + 1)}
                    className="group block w-full border border-[#0B1220]/12 bg-white p-2.5 text-left transition-colors hover:border-cobalt"
                    aria-label={`Open ${photo.caption} preview`}
                  >
                    <MediaSlot
                      asset={photo}
                      exists={photoExists}
                      variant="landscape"
                      theme="light"
                      className="aspect-[3/2] w-full"
                    />
                    <span className="mt-2 flex items-center justify-between font-mono text-[10px] text-ink-light-muted group-hover:text-cobalt">
                      <span>{photo.slotLabel}</span>
                      <Expand className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <Lightbox
        slides={gallerySlides}
        activeIndex={lightboxIndex}
        assetManifest={assetManifest}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
