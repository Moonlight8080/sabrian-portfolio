import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Sabrian Portfolio — Close Latasya Reference Replication, Motion & WCAG 2.2 AA", () => {
  test("verifies reference palette, Hero/Bio, morphing floating nav, 3D glass folders, CV PDF, 22+ images, and SPA routing", async ({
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

    // 2. Verify reference espresso-burgundy background rgb(21, 11, 14)
    const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bodyBg).toBe("rgb(21, 11, 14)");

    // 3. Single persistent floating nav starts compact, expands on scroll
    const navPill = page.getByTestId("floating-nav-pill");
    await expect(navPill).toBeVisible();
    await expect(navPill).toHaveAttribute("data-nav-state", "compact");

    await expect(page.getByTestId("hero-line-1")).toHaveText("HR ADMIN &");
    await expect(page.getByTestId("hero-line-2")).toHaveText("IT SUPPORT");

    await page.evaluate(() => window.scrollTo(0, 320));
    await page.waitForTimeout(450);
    await expect(navPill).toHaveAttribute("data-nav-state", "expanded");

    // 4. Manifesto exact copy & word spans
    await expect(page.getByTestId("manifesto-text")).toContainText(
      "Connecting people, processes, data, and technology to make daily operations more organized, reliable, and measurable."
    );
    expect(await page.locator(".manifesto-word").count()).toBeGreaterThanOrEqual(14);

    // 5. Direct email link & zero legacy inquiry composer
    await expect(page.getByText(/Compose an Inquiry Brief/i)).toHaveCount(0);
    await expect(page.getByTestId("contact-email-link")).toHaveAttribute(
      "href",
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    // 6. Radial arc Skills navigation including AI Tools & Workflows
    await page.getByTestId("skill-tab-ai-workflows").click();
    const aiStage = page.getByTestId("skill-stage-ai-workflows");
    await expect(aiStage).toBeVisible();
    await expect(aiStage).toContainText("Claude");
    await expect(aiStage).toContainText("Google Gemini");
    await expect(aiStage).toContainText("Antigravity");
    await expect(aiStage).toContainText("Muse AI");

    // 7. 3D glass folder toggle + Project, Certificate, Award modals
    const firstFolder = page.locator(".gf-stage").first();
    await firstFolder.click();
    await expect(firstFolder).toHaveAttribute("data-open", "true");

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

    // 8. Decode all 22+ real images
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBeGreaterThanOrEqual(22);
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(50);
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

    // 9. Nested SPA route refresh fallback
    const nestedResp = await page.goto("/projects/bps-efiling-ppid", {
      waitUntil: "networkidle",
    });
    expect(nestedResp?.status()).toBe(200);
    const reloadResp = await page.reload({ waitUntil: "networkidle" });
    expect(reloadResp?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("passes WCAG 2.2 AA and persists Bahasa Indonesia across reload", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForTimeout(450);

    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axeResults.violations).toEqual([]);

    await page.getByTestId("lang-btn-id").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByTestId("manifesto-text")).toContainText(
      "Menghubungkan manusia, proses, data, dan teknologi agar operasional harian bekerja lebih rapi, andal, dan terukur."
    );

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
  });

  test("honors prefers-reduced-motion and has zero horizontal overflow across required viewports", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("hero-line-1")).toBeVisible();

    const viewports = [
      { name: "mobile-390", width: 390, height: 844 },
      { name: "tablet-768", width: 768, height: 1024 },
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
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(100);
    const overflowId = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowId, "Horizontal overflow in ID at mobile-390").toBe(false);
  });
});
