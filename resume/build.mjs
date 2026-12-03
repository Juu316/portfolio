// Renders resume/resume.html to public/resume.pdf (one A4 page). Run: bun run resume
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(new URL("./resume.html", import.meta.url).href, { waitUntil: "networkidle" });

const { loaded, overflow } = await page.evaluate(async () => {
  await document.fonts.ready;
  const loaded = [400, 500, 600, 700, 800].every((w) => document.fonts.check(`${w} 10pt Lato`));
  return { loaded, overflow: document.documentElement.scrollHeight > document.body.offsetHeight };
});
if (!loaded) throw new Error("Lato did not load; check network access to cdn.jsdelivr.net");
if (overflow) throw new Error("Resume overflows one A4 page");

await page.pdf({
  path: new URL("../public/resume.pdf", import.meta.url).pathname,
  preferCSSPageSize: true,
  printBackground: true,
});
await browser.close();
console.log("wrote public/resume.pdf");
