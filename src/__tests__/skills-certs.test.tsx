import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import { profileConfig } from "@/data/profileConfig";
import App from "@/App";

describe("Visual Overhaul: Hero Portrait, Skills Logos & Certificate Gallery", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dataset.theme = "light";
  });

  it("renders Sabrian's real studio portrait (not placeholder)", () => {
    expect(profileConfig.portrait.isPlaceholder).toBe(false);
    render(<App />);
    const portrait = screen.getByAltText(/Formal studio portrait of Sabrian Eka Putra/i);
    expect(portrait).toBeInTheDocument();
    expect(portrait.getAttribute("src")).toContain("1000001407.png");
  });

  it("renders authentic SVG icons in Skills and filters domains interactively", () => {
    render(<App />);
    const excelGroup = screen.getByTestId("skill-group-data-analytics");
    expect(excelGroup.querySelectorAll("svg").length).toBeGreaterThanOrEqual(5);

    fireEvent.click(screen.getByTestId("skill-filter-databases"));
    expect(screen.getByTestId("skill-group-databases")).toBeInTheDocument();
    expect(screen.queryByTestId("skill-group-hr-admin")).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId("skill-filter-all"));
    expect(screen.getByTestId("skill-group-hr-admin")).toBeInTheDocument();
  });

  it("renders 10 visual certificate cards, 2 clearly labeled text-only records, and opens full certificate modal", () => {
    render(<App />);
    const gallery = screen.getByTestId("certificate-gallery");
    const galleryImgs = gallery.querySelectorAll("img");
    expect(galleryImgs.length).toBe(10);

    const textOnlyList = screen.getByTestId("certificate-text-only-list");
    expect(within(textOnlyList).getAllByText(/Document scan not yet uploaded/i)).toHaveLength(2);

    fireEvent.click(screen.getByTestId("cert-item-cert-dicoding-fabric"));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/KEXL2D5Q0ZG2/i)).toBeInTheDocument();
    expect(dialog.querySelector("img")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
