"use client";

import { useMemo, useState } from "react";
import { Award, Expand, GraduationCap, Users } from "lucide-react";
import type {
  CertificateItem,
  EducationData,
  LanguageItem,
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
  languages: LanguageItem[];
  certificates: CertificateItem[];
  assetManifest: Record<string, boolean>;
}

export function EducationLeadershipSection({
  education,
  leadership,
  languages,
  certificates,
  assetManifest,
}: EducationLeadershipSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const logoExists = Boolean(assetManifest[education.logo.src]);
  const campusOverrideExists = Boolean(
    assetManifest[education.campusPhoto.src],
  );

  const certSlides: LightboxSlide[] = useMemo(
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
      id="education"
      aria-labelledby="education-heading"
      className="section-light bg-[#F5F6F8] py-16 text-ink-light sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Part 1: Education */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal variant="fade-up">
              <p className="font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                05 / Education, Leadership &amp; Credentials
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
                <p className="mt-0.5 font-mono text-xs text-[#2D4BD6]">
                  {education.period} · {education.location}
                </p>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-ink-light-secondary">
              {education.description}
            </p>

            <div className="mt-6 border border-[#0B1220]/12 bg-white p-5">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#2D4BD6] uppercase">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Activities &amp; Societies
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-ink-light">
                {education.activitiesAndSocieties.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2D4BD6]"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageReveal className="border border-[#0B1220]/12 bg-white p-2.5">
              <MediaSlot
                asset={education.campusPhoto}
                exists={campusOverrideExists}
                variant="landscape"
                theme="light"
                className="aspect-[16/10] w-full"
              />
            </ImageReveal>
            <p className="mt-2 font-mono text-[10px] tracking-wider text-ink-light-muted uppercase">
              {campusOverrideExists
                ? "Verified Campus Photograph"
                : "Academic Architecture Visual · Ready for campus photo upload"}
            </p>

            {/* Compact Languages Strip */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {languages.map((lang) => (
                <article
                  key={lang.name}
                  className="border border-[#0B1220]/12 bg-white p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-ink-light">
                      {lang.name}
                    </h3>
                    <span className="border border-cobalt/30 bg-cobalt/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#2D4BD6]">
                      {lang.proficiency}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-light-muted">
                    {lang.note}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <LineDraw accent="subtle-light" className="my-14" />

        {/* Part 2: Leadership & Organizational Roles */}
        <div id="leadership" aria-labelledby="leadership-heading">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Leadership &amp; Organizational Experience
              </p>
              <h3
                id="leadership-heading"
                className="mt-2 font-display text-2xl font-bold text-ink-light sm:text-3xl"
              >
                Coordinating teams, events &amp; community programs
              </h3>
            </div>
            <p className="max-w-md text-sm text-ink-light-muted">
              {leadership.intro}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {leadership.roles.map((role) => (
              <article
                key={role.id}
                className="flex h-full flex-col justify-between border border-[#0B1220]/12 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[#2D4BD6]">
                      {role.index}
                    </span>
                    {role.period ? (
                      <span className="border border-[#0B1220]/12 bg-warm-surface px-2.5 py-0.5 font-mono text-[11px] text-ink-light-muted">
                        {role.period}
                      </span>
                    ) : null}
                  </div>
                  <h4 className="mt-2.5 font-display text-xl font-bold text-ink-light">
                    {role.role}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[#2D4BD6]">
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
                        className="h-1.5 w-1.5 shrink-0 bg-[#2D4BD6]"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <LineDraw accent="subtle-light" className="my-14" />

        {/* Part 3: Clean Scannable 9-Credential Gallery Index */}
        <div id="certificates" aria-labelledby="certificates-heading">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#2D4BD6] uppercase">
                Verified Certifications ({certificates.length})
              </p>
              <h3
                id="certificates-heading"
                className="mt-2 font-display text-2xl font-bold text-ink-light sm:text-3xl"
              >
                Professional development &amp; technical training
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-light-muted sm:text-sm">
              Select any credential below to open the interactive certificate
              lightbox viewer.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert, idx) => {
              const hasScan = Boolean(assetManifest[cert.image.src]);
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex min-h-36 flex-col justify-between border border-[#0B1220]/12 bg-white p-5 text-left transition-all duration-150 hover:border-[#2D4BD6]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#2D4BD6]">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {cert.index} · {cert.year}
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-ink-light-muted uppercase">
                        {cert.category}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold leading-snug text-ink-light group-hover:text-[#2D4BD6]">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-ink-light-muted">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#0B1220]/10 pt-3 font-mono text-[11px]">
                    <span className="text-[#2D4BD6]">
                      {hasScan ? "View certificate scan" : "Inspect credential"}
                    </span>
                    <Expand
                      className="h-3.5 w-3.5 text-[#2D4BD6]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Lightbox
        slides={certSlides}
        activeIndex={lightboxIndex}
        assetManifest={assetManifest}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
