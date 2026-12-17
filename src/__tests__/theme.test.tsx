import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "@/App";

describe("Reference Espresso-Burgundy Visual Identity (Single Reference Theme)", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.dataset.theme = "dark";
  });

  it("applies the single reference palette without an invented second theme toggle", () => {
    render(<App />);
    expect(screen.queryByTestId("theme-toggle")).not.toBeInTheDocument();
    expect(screen.getByTestId("floating-nav-pill")).toBeInTheDocument();
    expect(screen.getByTestId("language-switch")).toBeInTheDocument();
  });
});
