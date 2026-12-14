import { describe, expect, it, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "@/App";

describe("Dual Theme (Light & Dark Mode)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = "light";
  });

  it("toggles between light and dark mode and persists preference", () => {
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe("light");

    const toggle = screen.getByTestId("theme-toggle");
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("sabrian-theme")).toBe("dark");

    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(window.localStorage.getItem("sabrian-theme")).toBe("light");
  });
});
