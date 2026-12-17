import { lazy, Suspense } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Header, NAV_SECTION_IDS } from "@/components/layout/Header";
import { HeroSection } from "@/sections/HeroSection";
import { ManifestoSection } from "@/sections/ManifestoSection";
import { TechMarqueeSection } from "@/sections/TechMarqueeSection";

const ExperienceSection = lazy(() =>
  import("@/sections/ExperienceSection").then((m) => ({ default: m.ExperienceSection }))
);
const SkillsSection = lazy(() =>
  import("@/sections/SkillsSection").then((m) => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import("@/sections/ProjectsSection").then((m) => ({ default: m.ProjectsSection }))
);
const EducationSection = lazy(() =>
  import("@/sections/EducationSection").then((m) => ({ default: m.EducationSection }))
);
const CertificationsSection = lazy(() =>
  import("@/sections/CertificationsSection").then((m) => ({ default: m.CertificationsSection }))
);
const AwardsSection = lazy(() =>
  import("@/sections/AwardsSection").then((m) => ({ default: m.AwardsSection }))
);
const ContactSection = lazy(() =>
  import("@/sections/ContactSection").then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import("@/components/layout/Footer").then((m) => ({ default: m.Footer }))
);

function SectionFallback() {
  return <div className="min-h-[320px] bg-[var(--bg-canvas)]" aria-hidden="true" />;
}

function PortfolioShell() {
  const { t } = useLanguage();
  const activeSection = useActiveSection(NAV_SECTION_IDS);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--accent-solid)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)]"
      >
        {t.skipToContent}
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content">
        <HeroSection />
        <ManifestoSection />
        <TechMarqueeSection />
        <Suspense fallback={<SectionFallback />}>
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <CertificationsSection />
          <AwardsSection />
          <ContactSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <PortfolioShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
