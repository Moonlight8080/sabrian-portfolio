import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const URL = "https://sabrian-portfolio.vercel.app/";
const OUT = path.resolve("docs/qa/freebuff-final");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const result = { url: URL, consoleErrors: [], pageErrors: [], failedRequests: [], viewports: {} };

for (const vp of [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
]) {
  const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await context.newPage();
  page.on("console", (m) => m.type() === "error" && result.consoleErrors.push(`${vp.name}: ${m.text()}`));
  page.on("pageerror", (e) => result.pageErrors.push(`${vp.name}: ${e.message}`));
  page.on("requestfailed", (r) => result.failedRequests.push(`${vp.name}: ${r.url()}`));

  const resp = await page.goto(URL, { waitUntil: "networkidle" });
  await page.waitForTimeout(1100);
  await page.screenshot({ path: path.join(OUT, `vercel-live-hero-${vp.name}.png`) });

  const status = resp?.status();
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const navState = await page.getByTestId("floating-nav-pill").getAttribute("data-nav-state");

  if (vp.name === "1440") {
    await page.locator("#skills").scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, "vercel-live-skills-1440.png") });
    await page.getByTestId("skill-tab-ai-workflows").click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, "vercel-live-skills-ai-1440.png") });
    const aiText = await page.getByTestId("skill-stage-ai-workflows").innerText();

    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, "vercel-live-projects-1440.png") });
    await page.getByTestId("open-project-bps-efiling-ppid").click();
    await page.waitForTimeout(400);
    const modalVisible = await page.getByRole("dialog").isVisible();
    await page.screenshot({ path: path.join(OUT, "vercel-live-modal-1440.png") });
    await page.keyboard.press("Escape");

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, "vercel-live-footer-1440.png") });

    await page.getByTestId("lang-btn-id").click();
    await page.waitForTimeout(250);
    const langId = await page.locator("html").getAttribute("lang");
    await page.getByTestId("lang-btn-id").click();
    await page.getByTestId("lang-btn-en").click();
    await page.getByTestId("lang-btn-en").click();

    const imgInfo = await page.evaluate(async () => {
      for (const img of document.querySelectorAll("img")) img.loading = "eager";
      await Promise.all(
        Array.from(document.querySelectorAll("img")).map((img) =>
          img.complete ? Promise.resolve() : new Promise((r) => { img.onload = r; img.onerror = r; })
        )
      );
      return {
        total: document.querySelectorAll("img").length,
        broken: Array.from(document.querySelectorAll("img")).filter((i) => !i.complete || i.naturalWidth === 0).length,
      };
    });

    const cvResp = await page.request.get(`${URL}assets/documents/cv-sabrian-eka-putra.pdf`);
    const nestedResp = await page.request.get(`${URL}projects/bps-efiling-ppid`);
    result.viewports["1440"] = {
      status,
      bg,
      navState,
      aiStageOk: aiText.includes("Claude") && aiText.includes("Google Gemini"),
      modalVisible,
      langId,
      images: imgInfo,
      cv: { status: cvResp.status(), type: cvResp.headers()["content-type"] },
      spaNested: nestedResp.status(),
      overflow: await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
    };
  } else {
    const toggle = page.getByTestId("mobile-menu-toggle");
    await toggle.click();
    const drawerVisible = await page.getByTestId("mobile-nav-drawer").isVisible();
    await page.screenshot({ path: path.join(OUT, "vercel-live-mobile-menu-390.png") });
    await toggle.click();
    const cvResp = await page.request.get(`${URL}assets/documents/cv-sabrian-eka-putra.pdf`);
    await page.locator("#projects").scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, "vercel-live-projects-390.png") });
    result.viewports["390"] = {
      status,
      bg,
      drawerVisible,
      cvStatus: cvResp.status(),
      overflow: await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth),
    };
  }
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, "vercel-live-report.json"), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
