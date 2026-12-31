import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
await mkdir("reports", { recursive: true });
const b = await chromium.launch({ channel: "chrome" });
try {
  const p = await b.newPage();
  p.on("pageerror", (e) => console.log(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 190));
  });
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [320, 780],
  ]) {
    await p.setViewportSize({ width, height });
    await p.goto("http://127.0.0.1:3218");
    await p.waitForTimeout(4200);
    console.log(
      width,
      await p.locator("canvas").count(),
      await p.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("h1").getBoundingClientRect().width,
      ]),
    );
    await sharp(await p.screenshot())
      .resize(Math.min(1100, width))
      .toFile("reports/" + width + ".jpg");
  }
} finally {
  await b.close();
}
