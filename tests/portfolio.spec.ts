import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const SCREENSHOT_DIR = path.join(process.cwd(), "docs", "qa", "screenshots");

test.beforeAll(() => {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  for (const file of fs.readdirSync(SCREENSHOT_DIR)) {
    if (file.endsWith(".png")) {
      fs.unlinkSync(path.join(SCREENSHOT_DIR, file));
    }
  }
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

  test("exposes valid robots.txt, sitemap.xml, Open Graph image, and Schema.org Person JSON-LD", async ({
    request,
    page,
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

    await page.goto("/");
    await expect(page).toHaveTitle(
      "Sabrian Eka Putra — HR Administration, IT Support & Information Systems",
    );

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

test.describe("3D Hero, Interactive Flows, Broken Image & Console Verification", () => {
  test("verifies zero console/404 errors, loaded local images, 3D Hero, Skills, Career, 5 Projects & 9 Certificates", async ({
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

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Wait briefly for idle-mounted Three.js canvas on desktop
    await page.waitForTimeout(500);
    const canvasCount = await page.locator("#home canvas").count();
    const fallbackCount = await page.locator("#home .iso-3d-fallback").count();
    expect(canvasCount + fallbackCount).toBeGreaterThanOrEqual(1);

    // Scroll through entire page so all lazy-loaded local WebP images decode
    await page.evaluate(async () => {
      const step = 600;
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(400);

    // Verify zero broken images across entire page
    const imageStates = await page.locator("img").evaluateAll((imgs) =>
      imgs.map((img) => ({
        src: img.getAttribute("src"),
        complete: (img as HTMLImageElement).complete,
        naturalWidth: (img as HTMLImageElement).naturalWidth,
      })),
    );
    expect(imageStates.length).toBeGreaterThanOrEqual(7);
    for (const img of imageStates) {
      expect(img.complete).toBe(true);
      expect(img.naturalWidth).toBeGreaterThan(0);
    }

    // Verify all external links use https + noopener noreferrer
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

    // Skills interactive tabs + Overview toggle
    await page
      .getByRole("tab", { name: /Data Analysis & Visualization/i })
      .click();
    await expect(
      page.locator("#expertise-panel-data-analysis"),
    ).toContainText("Looker Studio");
    await page.getByRole("button", { name: "Overview (All 6)" }).click();
    await expect(page.locator("#skills article")).toHaveCount(6);

    // 7 Career Chapters + progressive disclosure
    await expect(page.locator("#experience ol > li")).toHaveCount(7);
    await page
      .locator("#experience button[aria-controls='career-panel-tomoro-coffee']")
      .click();
    await expect(page.locator("#career-panel-tomoro-coffee")).toBeVisible();

    // 5 Projects + interactive filter + modal
    await expect(page.locator("#projects article")).toHaveCount(5);
    await page
      .locator("#projects")
      .getByRole("button", { name: "Systems & Filing", exact: true })
      .click();
    await expect(page.locator("#projects article")).toHaveCount(1);
    await page
      .locator("#projects")
      .getByRole("button", { name: "All", exact: true })
      .click();
    await expect(page.locator("#projects article")).toHaveCount(5);

    await page
      .getByRole("button", { name: /Case Details/i })
      .first()
      .click();
    const projectDialog = page.getByRole("dialog");
    await expect(projectDialog).toBeVisible();
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "project-modal.png"),
      fullPage: false,
    });
    await page.keyboard.press("Escape");
    await expect(projectDialog).toBeHidden();

    // 9 Certifications + Lightbox navigation
    const certButtons = page.locator("#certificates button");
    await expect(certButtons).toHaveCount(9);
    await certButtons.first().click();
    const certDialog = page.getByRole("dialog");
    await expect(certDialog).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(certDialog).toContainText("TOAFL EPT-510");
    await page.keyboard.press("Escape");
    await expect(certDialog).toBeHidden();

    // Footer boundary check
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

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test("honors prefers-reduced-motion: reduce cleanly", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    expect(
      await page
        .locator("#hero-heading")
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
    expect(
      await page
        .locator("#about-heading")
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
    expect(await page.locator("#home canvas").count()).toBe(0);
  });
});

test.describe("10-Viewport Responsive Audit & WCAG 2.2 AA", () => {
  const viewports = [
    { name: "mobile-360", width: 360, height: 800, capture: true, full: false },
    { name: "mobile-375", width: 375, height: 812, capture: false, full: false },
    { name: "mobile-390", width: 390, height: 844, capture: true, full: true },
    { name: "mobile-430", width: 430, height: 932, capture: true, full: false },
    { name: "tablet-768", width: 768, height: 1024, capture: true, full: false },
    { name: "tablet-820", width: 820, height: 1180, capture: false, full: false },
    { name: "tablet-1024", width: 1024, height: 768, capture: true, full: false },
    { name: "desktop-1280", width: 1280, height: 800, capture: true, full: false },
    { name: "desktop-1440", width: 1440, height: 900, capture: true, full: true },
    { name: "desktop-1920", width: 1920, height: 1080, capture: true, full: false },
  ] as const;

  for (const vp of viewports) {
    test(`zero horizontal overflow at ${vp.width}x${vp.height} (${vp.name})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.waitForTimeout(450);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);

      if (vp.capture) {
        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${vp.name}.png`),
          fullPage: false,
        });
      }

      if (vp.full) {
        await page.evaluate(async () => {
          const step = Math.max(400, Math.floor(window.innerHeight * 0.75));
          for (let y = 0; y <= document.body.scrollHeight; y += step) {
            window.scrollTo({ top: y, behavior: "instant" });
            await new Promise((r) => setTimeout(r, 80));
          }
          window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "instant",
          });
          await new Promise((r) => setTimeout(r, 650));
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

  test("mobile drawer & WCAG 2.2 AA axe-core on desktop (1440), tablet (768), and mobile (390)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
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

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/", { waitUntil: "networkidle" });
    const tabletAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(tabletAxe.violations).toEqual([]);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const desktopAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(desktopAxe.violations).toEqual([]);
  });
});
