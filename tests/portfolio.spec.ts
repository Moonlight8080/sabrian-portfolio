import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import path from "node:path";
import fs from "node:fs";

const SCREENSHOT_DIR = path.resolve(process.cwd(), "docs", "qa", "screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe("Sabrian Portfolio — Blue Redesign E2E, Responsive, Visual & WCAG 2.2 AA", () => {
  test("loads cleanly with zero errors, serves CV PDF, decodes all 21+ real images, and frames Hero cleanly", async ({
    page,
    request,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("requestfailed", (req) =>
      failedRequests.push(`${req.url()} (${req.failure()?.errorText})`)
    );

    // Verify public CV PDF endpoint returns HTTP 200 application/pdf
    const cvResponse = await request.get("/assets/documents/cv-sabrian-eka-putra.pdf");
    expect(cvResponse.status()).toBe(200);
    expect(cvResponse.headers()["content-type"]).toContain("application/pdf");

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Verify custom SEP monogram & Hero starts cleanly near top without dead space
    await expect(page.getByTestId("brand-monogram").first()).toBeVisible();
    const heroBox = await page.locator("#home h1").boundingBox();
    expect(heroBox).not.toBeNull();
    expect(heroBox!.y).toBeLessThan(260);

    // Verify zero legacy Inquiry Brief form & direct email contact
    await expect(page.getByText(/Compose an Inquiry Brief/i)).toHaveCount(0);
    await expect(page.getByTestId("contact-email-link")).toHaveAttribute(
      "href",
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    // Scroll every image into view so native loading="lazy" images load & decode
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(21);
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(80);
    }
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img")).every(
        (img) => img.complete && img.naturalWidth > 0
      )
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

    // Capture fresh desktop Light Mode screenshots
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "light-desktop-1440.png"),
      fullPage: false,
    });

    // Skills & AI Tools tab screenshot
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.getByTestId("skill-tab-ai-workflows").click();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "skills-ai-1440.png"),
      fullPage: false,
    });

    // Folder Projects screenshot (scroll with top breathing room below sticky header)
    await page.locator("#projects").evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo(0, top);
    });
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "projects-folder-1440.png"),
      fullPage: false,
    });

    // 12 Certifications screenshot + modal check
    await page.locator("#credentials").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "certs-12-1440.png"),
      fullPage: false,
    });

    await page.getByTestId("open-cert-cert-bps-se2026").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // 2 Awards screenshot + modal check
    await page.locator("#awards").scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "awards-1440.png"),
      fullPage: false,
    });

    await page.getByTestId("open-award-award-bps-se2026-juara-1").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // Contact & Inverted Footer screenshot (scroll to bottom so footer is fully visible)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-footer-1440.png"),
      fullPage: false,
    });

    // Nested SPA route refresh fallback check
    const nestedResp = await page.goto("/projects/bps-efiling-ppid", {
      waitUntil: "networkidle",
    });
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

    // Switch to Dark Mode (EN) and capture screenshot
    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(200);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "dark-desktop-1440.png"),
      fullPage: false,
    });

    // Dark Mode WCAG 2.2 AA audit
    const darkAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(darkAxe.violations).toEqual([]);

    // Switch to Bahasa Indonesia (Dark) and capture screenshot
    await page.getByTestId("lang-btn-id").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("heading", { name: "Pengalaman Kerja" })).toBeVisible();
    await page.waitForTimeout(150);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "id-dark-desktop-1440.png"),
      fullPage: false,
    });

    // Reload and verify persistence
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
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

      if (vp.name === "mobile-390") {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, "light-mobile-390.png"),
          fullPage: false,
        });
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
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "dark-mobile-390.png"),
      fullPage: false,
    });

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
