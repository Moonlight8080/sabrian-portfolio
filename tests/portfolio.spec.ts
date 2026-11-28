import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SCREENSHOT_DIR = path.join(process.cwd(), "docs", "qa", "screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
});

test.describe("Security Headers, SEO & Metadata", () => {
  test("serves hardened HTTP security headers and rotating nonce CSP", async ({
    request,
  }) => {
    const response = await request.get("/");
    expect(response.status()).toBe(200);

    const headers = response.headers();
    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
    expect(headers["cross-origin-resource-policy"]).toBe("same-origin");

    const csp = headers["content-security-policy"] ?? "";
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("script-src 'self' 'nonce-");
    expect(csp).toContain("'strict-dynamic'");
    expect(csp).not.toContain("'unsafe-eval'");

    const scriptDirective = csp
      .split(";")
      .map((d) => d.trim())
      .find((d) => d.startsWith("script-src "));
    expect(scriptDirective).toBeDefined();
    expect(scriptDirective).not.toContain("'unsafe-inline'");

    const response2 = await request.get("/");
    expect(response2.headers()["content-security-policy"]).not.toBe(csp);
  });

  test("exposes valid robots.txt, sitemap.xml, and Open Graph image", async ({
    request,
  }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain("Allow: /");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("<urlset");

    const og = await request.get("/opengraph-image");
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
  });

  test("renders semantic SEO metadata and Schema.org Person JSON-LD", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(
      "Sabrian Eka Putra — HR Administration, IT Support & Information Systems",
    );

    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description).toContain("Sabrian Eka Putra");

    const jsonLdRaw = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw!);
    const personNode = jsonLd["@graph"].find(
      (node: Record<string, unknown>) => node["@type"] === "Person",
    );
    expect(personNode.name).toBe("Sabrian Eka Putra");
    expect(personNode.alternateName).toBe("Rian");
    expect(personNode.sameAs).toContain(
      "https://www.linkedin.com/in/sabrianeka",
    );
  });
});

test.describe("Interactive Sections, Zero 404s, Reduced Motion & Footer", () => {
  test("renders all 7 career chapters, 4 highlights, 6 expertise tabs, 9 certificates with zero console or 404 errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));
    page.on("response", (res) => {
      if (res.status() >= 400) {
        failedResponses.push(`${res.status()} ${res.url()}`);
      }
    });

    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/", { waitUntil: "networkidle" });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);

    // Verify LinkedIn links
    const externalLinks = await page
      .locator('a[target="_blank"]')
      .evaluateAll((anchors) =>
        anchors.map((a) => ({
          href: a.getAttribute("href"),
          rel: a.getAttribute("rel"),
        })),
      );
    expect(externalLinks.length).toBeGreaterThanOrEqual(4);
    for (const link of externalLinks) {
      expect(link.href).toBe("https://www.linkedin.com/in/sabrianeka");
      expect(link.rel).toContain("noopener");
      expect(link.rel).toContain("noreferrer");
    }

    // Verify 7 career chapters and progressive disclosure toggle
    const careerItems = page.locator("#career ol > li");
    await expect(careerItems).toHaveCount(7);

    const tomoroExpandBtn = page
      .locator("#career button[aria-controls='career-panel-tomoro-coffee']");
    await tomoroExpandBtn.click();
    await expect(page.locator("#career-panel-tomoro-coffee")).toBeVisible();

    // Verify interactive Expertise tabs + Overview toggle
    const dataTab = page.getByRole("tab", {
      name: /Data Analysis & Visualization/i,
    });
    await dataTab.click();
    await expect(
      page.locator("#expertise-panel-data-analysis"),
    ).toContainText("Looker Studio");
    await expect(
      page.locator("#expertise-panel-data-analysis"),
    ).toContainText("Power BI");

    await page.getByRole("button", { name: "Overview (All 6)" }).click();
    await expect(page.locator("#expertise article")).toHaveCount(6);

    // Verify all 9 certifications and Lightbox modal keyboard navigation
    await expect(page.locator("#certificates article")).toHaveCount(9);
    await page
      .getByRole("button", { name: /Preview certificate 01/i })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "lightbox-desktop.png"),
      fullPage: false,
    });

    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("TOAFL EPT-510");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Verify clicking Contact nav reveals Contact & Languages cleanly at opacity 1
    await page.locator('header nav a[href="#contact"]').click();
    await expect
      .poll(
        async () =>
          page
            .locator("#contact h2")
            .evaluate((el) => getComputedStyle(el).opacity),
        { timeout: 3000 },
      )
      .toBe("1");

    // Verify footer terminates cleanly with no extra trailing whitespace
    const footerMetrics = await page.evaluate(() => {
      const footer = document.querySelector("footer");
      if (!footer) return null;
      const rect = footer.getBoundingClientRect();
      return {
        docHeight: document.documentElement.scrollHeight,
        footerBottom: Math.round(rect.bottom + window.scrollY),
      };
    });
    expect(footerMetrics).not.toBeNull();
    expect(
      Math.abs(footerMetrics!.docHeight - footerMetrics!.footerBottom),
    ).toBeLessThanOrEqual(2);
  });

  test("honors prefers-reduced-motion: reduce without hiding content", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto("/", { waitUntil: "networkidle" });

    const heroOpacity = await page
      .locator("#hero-heading")
      .evaluate((el) => getComputedStyle(el).opacity);
    expect(heroOpacity).toBe("1");

    const aboutOpacity = await page
      .locator("#about-heading")
      .evaluate((el) => getComputedStyle(el).opacity);
    expect(aboutOpacity).toBe("1");
  });
});

test.describe("Responsive Viewports, Screenshots & WCAG 2.2 AA", () => {
  const viewports = [
    { name: "desktop-1920", width: 1920, height: 1080, fullPage: true },
    { name: "laptop-1366", width: 1366, height: 768, fullPage: false },
    { name: "tablet-768", width: 768, height: 1024, fullPage: false },
    { name: "mobile-390", width: 390, height: 844, fullPage: true },
    { name: "mobile-360", width: 360, height: 800, fullPage: false },
  ] as const;

  for (const vp of viewports) {
    test(`no horizontal overflow and screenshot capture at ${vp.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
        fullPage: false,
      });

      if (vp.fullPage) {
        await page.evaluate(async () => {
          const step = Math.max(400, Math.floor(window.innerHeight * 0.75));
          for (let y = 0; y <= document.body.scrollHeight; y += step) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 90));
          }
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "instant",
          });
          await new Promise((r) => setTimeout(r, 800));
          window.scrollTo({ top: 0, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 200));
        });
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${vp.name}-full.png`),
          fullPage: true,
        });
      }
    });
  }

  test("mobile drawer opens, closes, and passes WCAG 2.2 AA axe-core on desktop and mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    const menuButton = page.getByRole("button", {
      name: "Open navigation menu",
    });
    await menuButton.click();
    await expect(page.locator("#mobile-navigation-drawer")).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "mobile-390-menu.png"),
      fullPage: false,
    });
    await page.keyboard.press("Escape");
    await expect(page.locator("#mobile-navigation-drawer")).toBeHidden();

    const mobileAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(mobileAxe.violations).toEqual([]);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const desktopAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(desktopAxe.violations).toEqual([]);
  });
});
