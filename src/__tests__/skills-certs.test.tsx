import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { profileConfig } from "@/data/profileConfig";
import App from "@/App";

describe("Blue Redesign: Brand Logo, Portrait, Skills & AI Tools, 12 Certifications, and 2 Awards", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dataset.theme = "light";
  });

  it("renders custom SEP SVG monogram, Download CV CTA, and Sabrian's real studio portrait", () => {
    expect(profileConfig.portrait.isPlaceholder).toBe(false);
    render(<App />);

    expect(screen.getAllByTestId("brand-monogram").length).toBeGreaterThanOrEqual(2);

    const heroCv = screen.getByTestId("hero-download-cv");
    expect(heroCv.getAttribute("href")).toBe("/assets/documents/cv-sabrian-eka-putra.pdf");

    const portraits = screen.getAllByAltText(/Formal studio portrait of Sabrian Eka Putra/i);
    expect(portraits.length).toBeGreaterThanOrEqual(1);
    expect(portraits[0]?.getAttribute("src")).toContain("1000001407.png");
  });

  it("renders 5 interactive skill domains including AI Tools & Workflows (Claude, Gemini, Antigravity, Muse AI)", () => {
    render(<App />);

    fireEvent.click(screen.getByTestId("skill-tab-ai-workflows"));
    const aiStage = screen.getByTestId("skill-stage-ai-workflows");
    expect(aiStage).toBeInTheDocument();
    expect(within(aiStage).getByText("Claude")).toBeInTheDocument();
    expect(within(aiStage).getByText("Google Gemini")).toBeInTheDocument();
    expect(within(aiStage).getByText("Antigravity")).toBeInTheDocument();
    expect(within(aiStage).getByText("Muse AI")).toBeInTheDocument();
    expect(aiStage.querySelectorAll("svg").length).toBeGreaterThanOrEqual(4);
  });

  it("renders all 12 visual certificates (including recovered BPS MOOC & Dicoding SQL) and opens full modal", () => {
    render(<App />);

    const certsGrid = screen.getByTestId("certifications-grid");
    expect(certsGrid.querySelectorAll("img").length).toBe(12);

    fireEvent.click(screen.getByTestId("open-cert-cert-dicoding-sql"));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/2VX350M6JPYQ/i)).toBeInTheDocument();
    expect(dialog.querySelector("img")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders dedicated Awards & Recognition section with 2 verified 2026 awards and preview modal", () => {
    render(<App />);

    const awardsGrid = screen.getByTestId("awards-grid");
    expect(awardsGrid.querySelectorAll("img").length).toBe(2);

    fireEvent.click(screen.getByTestId("open-award-award-bps-se2026-juara-1"));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/B-1\/18000\/KP\.390\/2026/i)).toBeInTheDocument();
    expect(dialog.querySelector("img")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
