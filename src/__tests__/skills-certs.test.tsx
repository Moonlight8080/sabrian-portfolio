import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { profileConfig } from "@/data/profileConfig";
import App from "@/App";

describe("Single Portrait, Skills & AI Tools, 12 Certifications, and 2 Awards", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dataset.theme = "dark";
  });

  it("renders exactly ONE real studio portrait shared across Hero & About, plus separate identity caption and Download CV", async () => {
    expect(profileConfig.portrait.isPlaceholder).toBe(false);
    render(<App />);

    await screen.findByTestId("footer-download-cv", {}, { timeout: 5000 });
    expect(screen.getAllByTestId("brand-monogram").length).toBeGreaterThanOrEqual(2);

    const heroCv = screen.getByTestId("hero-download-cv");
    expect(heroCv.getAttribute("href")).toBe("/assets/documents/cv-sabrian-eka-putra.pdf");

    const portraits = screen.getAllByAltText(/Formal studio portrait of Sabrian Eka Putra/i);
    expect(portraits).toHaveLength(1);
    expect(portraits[0]?.getAttribute("src")).toContain("1000001407.png");
    expect(portraits[0]?.getAttribute("loading")).toBe("eager");

    const caption = screen.getByTestId("hero-identity-caption");
    expect(caption).toHaveTextContent("SABRIAN EKA PUTRA");
  });

  it("renders 5 interactive skill domains including AI Tools & Workflows (Claude, Gemini, Antigravity, Muse AI)", async () => {
    render(<App />);

    fireEvent.click(await screen.findByTestId("skill-tab-ai-workflows", {}, { timeout: 5000 }));
    const aiStage = screen.getByTestId("skill-stage-ai-workflows");
    expect(aiStage).toBeInTheDocument();
    expect(within(aiStage).getByText("Claude")).toBeInTheDocument();
    expect(within(aiStage).getByText("Google Gemini")).toBeInTheDocument();
    expect(within(aiStage).getByText("Antigravity")).toBeInTheDocument();
    expect(within(aiStage).getByText("Muse AI")).toBeInTheDocument();
    expect(aiStage.querySelectorAll("svg").length).toBeGreaterThanOrEqual(4);
  });

  it("renders all 12 visual certificates (including recovered BPS MOOC & Dicoding SQL) and opens full modal", async () => {
    render(<App />);

    const certsGrid = await screen.findByTestId("certifications-grid", {}, { timeout: 5000 });
    expect(certsGrid.querySelectorAll("img").length).toBe(12);

    fireEvent.click(screen.getByTestId("open-cert-cert-dicoding-sql"));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/2VX350M6JPYQ/i)).toBeInTheDocument();
    expect(dialog.querySelector("img")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders dedicated Awards & Recognition section with 2 verified 2026 awards and preview modal", async () => {
    render(<App />);

    const awardsGrid = await screen.findByTestId("awards-grid", {}, { timeout: 5000 });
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
