import { describe, expect, it, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "@/App";

describe("Direct Email Contact & CV Download", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("renders direct mailto link to sabrian1209@gmail.com and omits legacy inquiry brief form", async () => {
    render(<App />);

    expect(screen.queryByText(/Compose an Inquiry Brief/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/static portfolio site/i)).not.toBeInTheDocument();

    const emailLink = await screen.findByTestId("contact-email-link", {}, { timeout: 5000 });
    expect(emailLink).toHaveTextContent("sabrian1209@gmail.com");
    expect(emailLink.getAttribute("href")).toBe(
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    const emailCta = screen.getByTestId("contact-email-cta");
    expect(emailCta.getAttribute("href")).toBe(
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    const cvLink = screen.getByTestId("contact-download-cv");
    expect(cvLink.getAttribute("href")).toBe("/assets/documents/cv-sabrian-eka-putra.pdf");
    expect(cvLink).toHaveAttribute("download", "CV-Sabrian-Eka-Putra.pdf");
  });

  it("copies sabrian1209@gmail.com to clipboard with accessible feedback", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });

    render(<App />);
    fireEvent.click(await screen.findByTestId("contact-copy-email", {}, { timeout: 5000 }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith("sabrian1209@gmail.com");
      expect(screen.getByTestId("contact-copy-email")).toHaveTextContent(/Copied/i);
    });
  });
});
