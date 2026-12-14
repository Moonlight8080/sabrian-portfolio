import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "@/App";

describe("Honest Contact Inquiry Composer", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("validates empty fields and shows accessible errors", () => {
    render(<App />);
    fireEvent.click(screen.getByTestId("contact-submit"));
    expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(4);
  });

  it("prepares a sanitized inquiry brief without faking server delivery", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Your Name"), {
      target: { value: "Nadia Pratama" },
    });
    fireEvent.change(screen.getByLabelText("Your Email"), {
      target: { value: "nadia@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Topic / Role"), {
      target: { value: "HRIS Specialist <script>" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Hello Sabrian, we would love to discuss an HRIS and IT Support role." },
    });

    fireEvent.click(screen.getByTestId("contact-submit"));

    const briefBox = screen.getByTestId("contact-brief-ready");
    expect(briefBox).toBeInTheDocument();
    expect(briefBox.textContent).toContain("No message has been sent automatically");
    expect(briefBox.textContent).not.toContain("<script>");
  });
});
