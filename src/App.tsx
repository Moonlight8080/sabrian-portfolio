import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Header, NAV_SECTION_IDS } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { ManifestoSection } from "@/sections/ManifestoSection";
import { TechMarqueeSection } from "@/sections/TechMarqueeSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { SkillsSection } from "@/sections/SkillsSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { EducationSection } from "@/sections/EducationSection";
import { CertificationsSection } from "@/sections/CertificationsSection";
import { AwardsSection } from "@/sections/AwardsSection";
import { ContactSection } from "@/sections/ContactSection";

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
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <AwardsSection />
        <ContactSection />
      </main>

      <Footer />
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
