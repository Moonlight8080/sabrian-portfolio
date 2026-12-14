import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "node:path";
import fs from "node:fs";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "docs", "qa", "screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe("Sabrian Portfolio — Static Dist E2E, Responsive & WCAG 2.2 AA", () => {
  test("loads cleanly with zero console/page errors, zero broken images, and valid portrait", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("requestfailed", (req) => failedRequests.push(`${req.url()} (${req.failure()?.errorText})`));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Scroll each image into view so native loading="lazy" images load and decode
    const imgCount = await page.locator("img").count();
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(120);
    }
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img")).every((img) => img.complete && img.naturalWidth > 0)
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"));
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
    expect(brokenImages).toEqual([]);

    // Capture desktop Light Mode screenshot
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "light-desktop-1440.png"), fullPage: false });

    // Nested SPA route refresh fallback check
    const nestedResp = await page.goto("/projects/bps-efiling-ppid", { waitUntil: "networkidle" });
    expect(nestedResp?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const reloadResp = await page.reload({ waitUntil: "networkidle" });
    expect(reloadResp?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("persists Dark Mode & Bahasa Indonesia across reload and passes WCAG 2.2 AA in both themes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Light Mode WCAG 2.2 AA audit
    const lightAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(lightAxe.violations).toEqual([]);

    // Switch to Bahasa Indonesia and capture screenshot
    await page.getByTestId("lang-btn-id").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByText("Perjalanan Karier")).toBeVisible();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "id-light-desktop.png"), fullPage: false });

    // Switch to Dark Mode and capture screenshot
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "dark-desktop-1440.png"), fullPage: false });

    // Dark Mode WCAG 2.2 AA audit
    const darkAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(darkAxe.violations).toEqual([]);

    // Reload and verify persistence
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
  });

  test("interactive modals, skill tabs, and honest contact form work properly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Project modal
    await page.getByTestId("open-project-bps-efiling-ppid").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Certification modal
    await page.getByTestId("cert-item-cert-toafl-2026").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Contact validation & honest brief
    await page.getByTestId("contact-submit").click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    await page.getByLabel("Your Name").fill("Budi Santoso");
    await page.getByLabel("Your Email").fill("budi@company.id");
    await page.getByLabel("Topic / Role").fill("HR Administration Role");
    await page
      .getByLabel("Message")
      .fill("Hi Sabrian, we are interested in discussing an HRIS administration opportunity.");
    await page.getByTestId("contact-submit").click();
    await expect(page.getByTestId("contact-brief-ready")).toBeVisible();
  });

  test("responsive viewports have zero horizontal overflow in EN and ID", async ({ page }) => {
    const viewports = [
      { name: "mobile-360", width: 360, height: 800 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "mobile-430", width: 430, height: 932 },
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "laptop-1280", width: 1280, height: 800 },
      { name: "desktop-1920", width: 1920, height: 1080 },
    ];

    await page.goto("/", { waitUntil: "networkidle" });

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);

      const overflowEn = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowEn, `Horizontal overflow in EN at ${vp.name}`).toBe(false);

      if (vp.name === "tablet-768") {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, "tablet-768-light.png"), fullPage: false });
      }
      if (vp.name === "mobile-390") {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, "light-mobile-390.png"), fullPage: false });
        // Test mobile menu drawer
        await page.getByTestId("mobile-menu-toggle").click();
        await expect(page.getByTestId("mobile-nav-drawer")).toBeVisible();
        await page.getByTestId("mobile-menu-toggle").click();
        await expect(page.getByTestId("mobile-nav-drawer")).toHaveCount(0);
      }
    }

    // Switch to Bahasa Indonesia & Dark Mode and re-check mobile 390 + 360
    await page.getByTestId("lang-btn-id").click();
    await page.getByTestId("theme-toggle").click();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "dark-mobile-390.png"), fullPage: false });

    const overflowId390 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowId390, "Horizontal overflow in ID at mobile-390").toBe(false);

    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(100);
    const overflowId360 = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowId360, "Horizontal overflow in ID at mobile-360").toBe(false);
  });
});
