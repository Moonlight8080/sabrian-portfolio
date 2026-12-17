import { useEffect, useState } from "react";

/**
 * Deterministic scroll-position section spy.
 * Handles tall sections (Experience, Projects, Certifications) reliably without IntersectionObserver drops.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "home");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
      let current = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sectionIds]);

  return activeId;
}
