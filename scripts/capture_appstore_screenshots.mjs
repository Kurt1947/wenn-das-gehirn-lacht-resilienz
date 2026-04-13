import { webkit } from "playwright";
import fs from "node:fs/promises";

const base = "http://127.0.0.1:8080";
const outDir = "/Users/kb/Projects/wenn-das-gehirn-lacht-resilienz-clone/appstore/screenshots";

await fs.mkdir(outDir, { recursive: true });

const browser = await webkit.launch({ headless: true });
const context = await browser.newContext({
  locale: "de-DE",
  isMobile: true,
  hasTouch: true,
  viewport: { width: 414, height: 896 },
  deviceScaleFactor: 3,
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
const page = await context.newPage();

async function stabilize() {
  await page
    .addStyleTag({
      content:
        "* { animation-duration: 0s !important; transition-duration: 0s !important; caret-color: transparent !important; } html { scroll-behavior: auto !important; }",
    })
    .catch(() => {});
  await page.waitForTimeout(400);
}

async function shot(path, filename, prep) {
  await page.goto(base + path, { waitUntil: "networkidle", timeout: 120000 });
  await stabilize();
  if (prep) {
    await prep();
    await stabilize();
  }
  await page.screenshot({ path: `${outDir}/${filename}`, fullPage: false });
}

await shot("/", "iphone-17-pro-01-home.png");
await shot("/welcome", "iphone-17-pro-02-welcome.png");
await shot("/imagination", "iphone-17-pro-03-imagination.png");
await shot("/onboarding", "iphone-17-pro-04-onboarding.png");
await shot("/process", "iphone-17-pro-05-process-sliders.png", async () => {
  const buttons = page.getByRole("button");
  await buttons.last().click();
  await page.waitForTimeout(300);
});
await shot("/info", "iphone-17-pro-06-info.png");

await browser.close();

console.log("done");
