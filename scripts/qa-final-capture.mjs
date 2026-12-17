import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.QA_BASE_URL || "http://127.0.0.1:4173";
const OUT = path.resolve("docs/qa/freebuff-final");
fs.mkdirSync(OUT, { recursive: true });

const viewports = [
  { name: "1440", width: 1440, height: 900 },
  { name: "1024", width: 1024, height: 768 },
  { name: "820", width: 820, height: 1180 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
  { name: "360", width: 360, height: 800 },
];

const report = { captures: [], checks: {} };
const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const vp of viewports) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()}`));

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(OUT, `hero-${vp.name}.png`) });

  // Wait for all images to decode
  await page.evaluate(async () => {
    for (const img of document.querySelectorAll("img")) {
      img.loading = "eager";
    }
    await Promise.all(
      Array.from(document.querySelectorAll("img")).map((img) =>
        img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })
      )
    );
  });

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  const metrics = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    imgs: document.querySelectorAll("img").length,
    brokenImgs: Array.from(document.querySelectorAll("img")).filter((i) => !i.complete || i.naturalWidth === 0).length,
    navState: document.querySelector('[data-testid="floating-nav-pill"]')?.getAttribute("data-nav-state"),
    bodyBg: getComputedStyle(document.body).backgroundColor,
  }));

  report.captures.push({ viewport: vp.name, overflow, errors, metrics });

  if (vp.name === "1440" || vp.name === "820" || vp.name === "360") {
    const sections = ["about", "experience", "skills", "projects", "credentials", "awards", "contact"];
    for (const id of sections) {
      const el = page.locator(`#${id}`).first();
      if ((await el.count()) === 0) continue;
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(700);
      await page.screenshot({ path: path.join(OUT, `${id}-${vp.name}.png`) });
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT, `footer-${vp.name}.png`) });
  }

  if (vp.name === "390") {
    // Mobile menu interaction
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByTestId("mobile-menu-toggle").click();
    const drawerVisible = await page.getByTestId("mobile-nav-drawer").isVisible();
    await page.screenshot({ path: path.join(OUT, "mobile-menu-390.png") });
    await page.getByTestId("mobile-menu-toggle").click();
    report.checks.mobileDrawer = drawerVisible;
  }

  await context.close();
}

// Desktop interaction checks
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);

  const nav = page.getByTestId("floating-nav-pill");
  const compact = await nav.getAttribute("data-nav-state");
  await page.locator('[data-testid="floating-nav-pill"] button').first().click();
  await page.waitForTimeout(450);
  const clickedExpanded = await nav.getAttribute("data-nav-state");
  await page.locator('[data-testid="floating-nav-pill"] button').first().click();
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(450);
  const scrollExpanded = await nav.getAttribute("data-nav-state");

  // Skills switch
  await page.getByTestId("skill-tab-ai-workflows").click();
  await page.waitForTimeout(300);
  const skillStageText = await page.getByTestId("skill-stage-ai-workflows").innerText();

  // Project folder + modal
  const folder = page.locator(".gf-stage").first();
  await folder.click();
  const folderOpen = await folder.getAttribute("data-open");
  await page.screenshot({ path: path.join(OUT, "projects-open-1440.png") });
  await page.getByTestId("open-project-bps-efiling-ppid").click();
  await page.waitForTimeout(350);
  const modalVisible = await page.getByRole("dialog").isVisible();
  await page.screenshot({ path: path.join(OUT, "project-modal-1440.png") });
  await page.keyboard.press("Escape");
  const modalClosed = (await page.getByRole("dialog").count()) === 0;

  // Language
  await page.getByTestId("lang-btn-id").click();
  await page.waitForTimeout(250);
  const langId = await page.locator("html").getAttribute("lang");
  const idHeading = await page.locator("h1").innerText();
  await page.screenshot({ path: path.join(OUT, "hero-id-1440.png") });
  await page.getByTestId("lang-btn-en").click();

  // Links
  const cvHref = await page.getByTestId("hero-download-cv").getAttribute("href");
  const cvDownload = await page.getByTestId("hero-download-cv").getAttribute("download");
  const contactHref = await page.getByTestId("contact-email-link").getAttribute("href");
  const linkedinHref = await page.evaluate(() => {
    const a = Array.from(document.querySelectorAll("a")).find((el) => el.href.includes("linkedin.com"));
    return a ? a.getAttribute("href") : null;
  });

  // CV endpoint
  const cvResp = await page.request.get(`${BASE}${cvHref}`);
  const cvStatus = cvResp.status();
  const cvType = cvResp.headers()["content-type"];

  report.checks = {
    ...report.checks,
    nav: { compact, clickedExpanded, scrollExpanded },
    skills: { aiStage: skillStageText.includes("Claude") && skillStageText.includes("Google Gemini") },
    project: { folderOpen, modalVisible, modalClosed },
    language: { langId, headingId: idHeading },
    links: { cvHref, cvDownload, contactHref, linkedinHref },
    cv: { status: cvStatus, contentType: cvType },
  };
  await context.close();
}

// Reduced motion check
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  report.checks.reducedMotion = {
    heroVisible: await page.getByTestId("hero-line-1").isVisible(),
    manifestoVisible: await page.getByTestId("manifesto-text").isVisible(),
    manifestoColor: await page.locator(".manifesto-word").first().evaluate((el) => getComputedStyle(el).color),
  };
  await page.screenshot({ path: path.join(OUT, "hero-reduced-motion-1440.png") });
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, "qa-report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
