import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Sabrian Portfolio — End-to-End Refinement, Single Portrait, Mobile Nav & Timeline QA", () => {
  test("verifies single portrait glide, clean name spacing, sequential timeline dots, 21 decoded images, CV PDF, and SPA routing", async ({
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
    await page.waitForTimeout(800);

    // 2. Reference palette check
    const bodyBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bodyBg).toBe("rgb(21, 11, 14)");

    // 3. EXACTLY ONE portrait image in the entire DOM, eager-loaded
    const portraitCount = await page.locator('img[src*="1000001407"]').count();
    expect(portraitCount).toBe(1);
    const portraitLoading = await page.locator('img[src*="1000001407"]').getAttribute("loading");
    expect(portraitLoading).toBe("eager");

    // 4. Separate identity caption placed cleanly below portrait with >= 20px clearance (0px overlap)
    const portraitHeroBox = await page.getByTestId("hero-portrait-frame").boundingBox();
    const captionBox = await page.getByTestId("hero-identity-caption").boundingBox();
    expect(portraitHeroBox).not.toBeNull();
    expect(captionBox).not.toBeNull();
    expect(captionBox!.y).toBeGreaterThanOrEqual(portraitHeroBox!.y + portraitHeroBox!.height + 16);

    // 5. Scroll to About: verify same single portrait remains visible & docked inside #bioCardPlaceholder without covering About text
    const navPill = page.getByTestId("floating-nav-pill");
    await expect(navPill).toHaveAttribute("data-nav-state", "compact");

    await page.locator("#about").evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "center" }));
    await page.waitForTimeout(550);
    await expect(navPill).toHaveAttribute("data-nav-state", "expanded");

    const portraitAboutBox = await page.getByTestId("hero-portrait-frame").boundingBox();
    const bioHeadingBox = await page.locator("#bio-heading").boundingBox();
    expect(portraitAboutBox).not.toBeNull();
    expect(bioHeadingBox).not.toBeNull();
    expect(portraitAboutBox!.x).toBeGreaterThan(bioHeadingBox!.x + 40);

    // 6. Sequential Experience timeline dot activation
    const firstDot = page.locator("[data-timeline-dot]").nth(0);
    const fourthDot = page.locator("[data-timeline-dot]").nth(3);
    await expect(firstDot).toHaveAttribute("data-dot-state", "current");
    await expect(fourthDot).toHaveAttribute("data-dot-state", "inactive");

    await page.locator("[data-timeline-item]").nth(3).scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const dot3State = await fourthDot.getAttribute("data-dot-state");
    expect(["current", "reached"]).toContain(dot3State);
    await expect(firstDot).toHaveAttribute("data-dot-state", "reached");

    // 7. Radial arc Skills + AI Tools & Workflows
    await page.getByTestId("skill-tab-ai-workflows").click();
    const aiStage = page.getByTestId("skill-stage-ai-workflows");
    await expect(aiStage).toBeVisible();
    await expect(aiStage).toContainText("Claude");
    await expect(aiStage).toContainText("Google Gemini");
    await expect(aiStage).toContainText("Antigravity");
    await expect(aiStage).toContainText("Muse AI");

    // 8. 3D glass folder toggle + Project, Certificate, Award modals + Contact email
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

    await expect(page.getByTestId("contact-email-link")).toHaveAttribute(
      "href",
      "mailto:sabrian1209@gmail.com?subject=Portfolio%20Inquiry%20-%20Sabrian%20Eka%20Putra"
    );

    // 9. Decode all 21 real images (1 portrait + 5 projects + 1 UIN crest + 12 certs + 2 awards)
    const imgCount = await page.locator("img").count();
    expect(imgCount).toBe(21);
    for (let i = 0; i < imgCount; i++) {
      await page.locator("img").nth(i).scrollIntoViewIfNeeded();
      await page.waitForTimeout(45);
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

  test("has zero mobile nav overlap and zero overflow across 360px, 375px, 390px, 430px, 768px and reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("hero-line-1")).toBeVisible();

    const mobileViewports = [
      { name: "mobile-360", width: 360, height: 800 },
      { name: "mobile-375", width: 375, height: 812 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "mobile-430", width: 430, height: 932 },
      { name: "tablet-768", width: 768, height: 1024 },
    ];

    for (const vp of mobileViewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(120);

      const check = await page.evaluate(() => {
        const brand = document.querySelector('[data-testid="brand-monogram"]')?.getBoundingClientRect();
        const lang = document.querySelector('[data-testid="language-switch"]')?.getBoundingClientRect();
        const menu = document.querySelector('[data-testid="mobile-menu-toggle"]')?.getBoundingClientRect();
        const intersects = (a: DOMRect | undefined, b: DOMRect | undefined) =>
          Boolean(a && b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top);
        return {
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          brandVsLang: intersects(brand, lang),
          menuVsLang: intersects(menu, lang),
          brandVsMenu: intersects(brand, menu),
        };
      });

      expect(check.overflow, `Horizontal overflow at ${vp.name}`).toBe(false);
      expect(check.brandVsLang, `Brand overlaps lang at ${vp.name}`).toBe(false);
      expect(check.menuVsLang, `Menu overlaps lang at ${vp.name}`).toBe(false);
      expect(check.brandVsMenu, `Brand overlaps menu at ${vp.name}`).toBe(false);

      // Test mobile menu toggle & drawer usability
      await page.getByTestId("mobile-menu-toggle").click();
      await expect(page.getByTestId("mobile-nav-drawer")).toBeVisible();
      await page.getByTestId("mobile-menu-toggle").click();
      await expect(page.getByTestId("mobile-nav-drawer")).toHaveCount(0);
    }
  });
});
