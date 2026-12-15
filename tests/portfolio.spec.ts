import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "node:path";
import fs from "node:fs";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "docs", "qa", "screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe("Sabrian Portfolio — Overhaul E2E, Responsive, Visual & WCAG 2.2 AA", () => {
  test("loads cleanly with zero console/page errors, all 17 real images decoded, and balanced Hero", async ({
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

    // Verify Hero starts cleanly near top without excessive dead space
    const heroBox = await page.locator("#home h1").boundingBox();
    expect(heroBox).not.toBeNull();
    expect(heroBox!.y).toBeLessThan(260);

    // Scroll every image into view so native loading="lazy" images load & decode
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(17);
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(90);
    }
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img")).every((img) => img.complete && img.naturalWidth > 0)
    );
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
    expect(brokenImages).toEqual([]);

    // Fresh desktop Light Mode Hero screenshot
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "light-desktop-1440.png"), fullPage: false });

    // Fresh Skills & Credentials screenshots
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "skills-desktop-1440.png"), fullPage: false });

    await page.locator("#credentials").scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "certs-gallery-1440.png"), fullPage: false });

    // Open certificate lightbox modal and capture screenshot
    await page.getByTestId("cert-item-cert-maganghub-bps-2026").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, "cert-modal-1440.png"), fullPage: false });
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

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
    await expect(page.getByRole("heading", { name: "Perjalanan Karier" })).toBeVisible();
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

  test("interactive modals, skill filters, and honest contact form work properly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Project modal
    await page.getByTestId("open-project-bps-efiling-ppid").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Skills filter
    await page.getByTestId("skill-filter-data-analytics").click();
    await expect(page.getByTestId("skill-group-data-analytics")).toBeVisible();
    await expect(page.getByTestId("skill-group-hr-admin")).toHaveCount(0);
    await page.getByTestId("skill-filter-all").click();
    await expect(page.getByTestId("skill-group-hr-admin")).toBeVisible();

    // Certification modal with full image
    await page.getByTestId("cert-item-cert-uin-ept-510").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog").locator("img")).toBeVisible();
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
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "laptop-1024", width: 1024, height: 768 },
      { name: "desktop-1440", width: 1440, height: 900 },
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
