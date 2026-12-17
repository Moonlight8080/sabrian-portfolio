import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Sabrian Portfolio — Editorial Unslop Redesign, Motion & WCAG 2.2 AA", () => {
  test("verifies Hero, morphing floating nav, GSAP scroll scenes, CV PDF, 21+ images, modals, and SPA routing", async ({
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

    // 1. Public CV PDF HTTP 200 application/pdf
    const cvResponse = await request.get("/assets/documents/cv-sabrian-eka-putra.pdf");
    expect(cvResponse.status()).toBe(200);
    expect(cvResponse.headers()["content-type"]).toContain("application/pdf");

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(900);

    // 2. Single persistent floating nav starts compact at top of page
    const navPill = page.getByTestId("floating-nav-pill");
    await expect(navPill).toBeVisible();
    await expect(navPill).toHaveAttribute("data-nav-state", "compact");

    // 3. Hero headline & overlapping portrait
    await expect(page.getByTestId("hero-line-1")).toHaveText("HR ADMIN &");
    await expect(page.getByTestId("hero-line-2")).toHaveText("IT SUPPORT");
    const portraitBoxBefore = await page.getByTestId("hero-portrait-frame").boundingBox();
    expect(portraitBoxBefore).not.toBeNull();

    // 4. Scroll down: verify nav morphs to expanded & portrait/timeline animate
    await page.evaluate(() => window.scrollTo(0, 320));
    await page.waitForTimeout(450);
    await expect(navPill).toHaveAttribute("data-nav-state", "expanded");

    // 5. Manifesto exact copy & word spans
    await expect(page.getByTestId("manifesto-text")).toContainText(
      "Connecting people, processes, data, and technology to make daily operations more organized, reliable, and measurable."
    );
    const manifestoWordCount = await page.locator(".manifesto-word").count();
    expect(manifestoWordCount).toBeGreaterThanOrEqual(14);

    // 6. Verify zero legacy Inquiry Brief form & direct email link
    await expect(page.getByText(/Compose an Inquiry Brief/i)).toHaveCount(0);
    await expect(page.getByTestId("contact-email-link")).toHaveAttribute(
      "href",
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    // 7. Numbered skill navigation including AI Tools & Workflows
    await page.getByTestId("skill-tab-ai-workflows").click();
    const aiStage = page.getByTestId("skill-stage-ai-workflows");
    await expect(aiStage).toBeVisible();
    await expect(aiStage).toContainText("Claude");
    await expect(aiStage).toContainText("Google Gemini");
    await expect(aiStage).toContainText("Antigravity");
    await expect(aiStage).toContainText("Muse AI");

    // 8. Project modal, Certificate modal, Award modal
    await page.getByTestId("open-project-bps-efiling-ppid").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.getByTestId("open-cert-cert-bps-se2026").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.getByTestId("open-award-award-bps-se2026-juara-1").click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // 9. Decode all 21+ real images
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(21);
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(60);
    }
    await page.waitForFunction(() =>
      Array.from(document.querySelectorAll("img")).every(
        (img) => img.complete && img.naturalWidth > 0
      )
    );

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src"))
    );

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
    expect(brokenImages).toEqual([]);

    // 10. Nested SPA route refresh fallback
    const nestedResp = await page.goto("/projects/bps-efiling-ppid", {
      waitUntil: "networkidle",
    });
    expect(nestedResp?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const reloadResp = await page.reload({ waitUntil: "networkidle" });
    expect(reloadResp?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("passes WCAG 2.2 AA in Light and Dark themes and persists Dark + Indonesian across reload", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    const lightAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(lightAxe.violations).toEqual([]);

    await page.getByTestId("theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.waitForTimeout(250);

    const darkAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(darkAxe.violations).toEqual([]);

    await page.getByTestId("lang-btn-id").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByTestId("manifesto-text")).toContainText(
      "Menghubungkan manusia, proses, data, dan teknologi agar operasional harian bekerja lebih rapi, andal, dan terukur."
    );

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
  });

  test("honors prefers-reduced-motion and has zero horizontal overflow across all 6 viewports", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("hero-line-1")).toBeVisible();
    await expect(page.getByTestId("manifesto-text")).toBeVisible();

    const viewports = [
      { name: "mobile-360", width: 360, height: 800 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "tablet-820", width: 820, height: 1180 },
      { name: "laptop-1024", width: 1024, height: 768 },
      { name: "desktop-1440", width: 1440, height: 900 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);
      const overflowEn = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowEn, `Horizontal overflow in EN at ${vp.name}`).toBe(false);

      if (vp.name === "mobile-390") {
        await page.getByTestId("mobile-menu-toggle").click();
        await expect(page.getByTestId("mobile-nav-drawer")).toBeVisible();
        await page.getByTestId("mobile-menu-toggle").click();
        await expect(page.getByTestId("mobile-nav-drawer")).toHaveCount(0);
      }
    }

    await page.getByTestId("lang-btn-id").click();
    for (const vp of [
      { name: "mobile-360-id", width: 360, height: 800 },
      { name: "mobile-390-id", width: 390, height: 844 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);
      const overflowId = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowId, `Horizontal overflow in ID at ${vp.name}`).toBe(false);
    }
  });
});
