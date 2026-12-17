import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { dictionaries } from "@/i18n";
import App from "@/App";

describe("Bilingual i18n (EN & ID)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("maintains exact structural parity between EN and ID dictionaries", () => {
    expect(dictionaries.en.experience.items).toHaveLength(7);
    expect(dictionaries.id.experience.items).toHaveLength(7);
    expect(dictionaries.en.about.metrics).toHaveLength(4);
    expect(dictionaries.id.about.metrics).toHaveLength(4);
    expect(dictionaries.en.projects.items).toHaveLength(5);
    expect(dictionaries.id.projects.items).toHaveLength(5);
    expect(dictionaries.en.skills.groups).toHaveLength(5);
    expect(dictionaries.id.skills.groups).toHaveLength(5);
    expect(dictionaries.en.certifications.items).toHaveLength(12);
    expect(dictionaries.id.certifications.items).toHaveLength(12);
    expect(dictionaries.en.awards.items).toHaveLength(2);
    expect(dictionaries.id.awards.items).toHaveLength(2);
  });

  it("switches between English and Bahasa Indonesia and persists to localStorage", async () => {
    render(<App />);
    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByTestId("hero-line-1")).toHaveTextContent("HR ADMIN &");
    expect(screen.getByTestId("hero-line-2")).toHaveTextContent("IT SUPPORT");
    expect(screen.getByTestId("manifesto-text")).toHaveTextContent(
      "Connecting people, processes, data, and technology to make daily operations more organized, reliable, and measurable."
    );
    expect(
      await screen.findByRole("heading", { name: "Work Experience" }, { timeout: 5000 })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("lang-btn-id"));
    expect(document.documentElement.lang).toBe("id");
    expect(window.localStorage.getItem("sabrian-lang")).toBe("id");
    expect(screen.getByTestId("manifesto-text")).toHaveTextContent(
      "Menghubungkan manusia, proses, data, dan teknologi agar operasional harian bekerja lebih rapi, andal, dan terukur."
    );
    expect(await screen.findByRole("heading", { name: "Pengalaman Kerja" })).toBeInTheDocument();

    fireEvent.click(screen.getByTestId("lang-btn-en"));
    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem("sabrian-lang")).toBe("en");
    expect(
      await screen.findByRole("heading", { name: "Work Experience" }, { timeout: 5000 })
    ).toBeInTheDocument();
  });
});
