import { headers } from "next/headers";
import { getAllExpectedAssetPaths, portfolioData } from "@/content/profile";
import { buildAssetManifest } from "@/lib/assets";
import { getSiteUrl, serializeJsonLd } from "@/lib/security";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { KineticStatementSection } from "@/components/sections/kinetic-statement-section";
import { AboutSection } from "@/components/sections/about-section";
import { HighlightsSection } from "@/components/sections/highlights-section";
import { CareerTimelineSection } from "@/components/sections/career-timeline-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { EducationLeadershipSection } from "@/components/sections/education-leadership-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { LanguagesSection } from "@/components/sections/languages-section";
import { ContactSection } from "@/components/sections/contact-section";

export default async function HomePage() {
  const headerStore = await headers();
  const nonce = headerStore.get("x-nonce") ?? undefined;
  const siteUrl = getSiteUrl().toString().replace(/\/$/, "");
  const assetManifest = buildAssetManifest(getAllExpectedAssetPaths());

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: portfolioData.meta.title,
        description: portfolioData.meta.description,
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Sabrian Eka Putra",
        alternateName: portfolioData.hero.preferredName,
        url: siteUrl,
        description: portfolioData.meta.description,
        jobTitle: "Human Resources Administrator & IT Support",
        worksFor: {
          "@type": "Organization",
          name: "pramitalab.id",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "UIN Raden Intan Lampung",
          department: "Sistem Informasi",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bandar Lampung",
          addressRegion: "Lampung",
          addressCountry: "ID",
        },
        sameAs: [portfolioData.contact.linkedInUrl],
        knowsLanguage: ["Indonesian", "English"],
        knowsAbout: [
          "Human Resources Administration",
          "IT Support",
          "Information Systems",
          "Data Management",
          "Data Analysis and Visualization",
          "Workflow Optimization",
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(structuredData),
        }}
      />

      <ScrollProgress />

      <SiteHeader
        navItems={portfolioData.nav}
        preferredName={portfolioData.hero.preferredName}
        linkedInUrl={portfolioData.contact.linkedInUrl}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection hero={portfolioData.hero} assetManifest={assetManifest} />

        <KineticStatementSection
          statements={portfolioData.kineticStatements}
          centralNarrative={portfolioData.centralNarrative}
        />

        <AboutSection
          about={portfolioData.about}
          assetManifest={assetManifest}
        />

        <HighlightsSection highlights={portfolioData.highlights} />

        <CareerTimelineSection
          experiences={portfolioData.experiences}
          assetManifest={assetManifest}
        />

        <ExpertiseSection categories={portfolioData.expertise} />

        <EducationLeadershipSection
          education={portfolioData.education}
          leadership={portfolioData.leadership}
          assetManifest={assetManifest}
        />

        <CertificationsSection
          certificates={portfolioData.certificates}
          assetManifest={assetManifest}
        />

        <ProjectsSection
          projects={portfolioData.projects}
          upcomingCategories={portfolioData.upcomingProjectCategories}
          assetManifest={assetManifest}
        />

        <LanguagesSection languages={portfolioData.languages} />

        <ContactSection
          contact={portfolioData.contact}
          assetManifest={assetManifest}
        />
      </main>

      <SiteFooter
        preferredName={portfolioData.hero.preferredName}
        location={portfolioData.contact.location}
        linkedInUrl={portfolioData.contact.linkedInUrl}
        tagline={portfolioData.contact.closingTagline}
        navItems={portfolioData.nav}
      />
    </>
  );
}
