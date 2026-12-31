import { chromium } from "playwright";
import { pathToFileURL } from "node:url";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.goto(pathToFileURL("./").href);
  const waves = Array.from(
    { length: 35 },
    (_, i) =>
      `<path d="M-5 ${520 + i * 4} C240 ${735 - i * 6} 310 ${350 + i * 8} 575 ${520 + i * 4} S925 315 1220 472"/>`,
  ).join("");
  await page.setContent(`<!doctype html>
    <base href="${pathToFileURL("./").href}">
    <style>
      @font-face{font-family:Space;src:url(node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2)}
      body{margin:0;color:#f7faff;font-family:Space;height:630px;background:
        radial-gradient(ellipse at 95% 0%,#13618988,transparent 52%),
        radial-gradient(ellipse at 65% 105%,#4932ae99,transparent 60%),#070b1b}
      header{position:absolute;left:75px;top:84px;display:flex;align-items:center;gap:24px;font-size:25px;letter-spacing:6px;font-weight:600;color:#b6c6e8}
      h1{position:absolute;top:193px;left:69px;margin:0;font-size:91px;letter-spacing:-5px}
      p{position:absolute;top:324px;left:76px;margin:0;font-size:40px;line-height:1.32;color:#cdd7ef;font-weight:500;letter-spacing:-1px}
      b{color:#62ddff;font-weight:600}
      figure{position:absolute;right:62px;top:51px;margin:0;padding:9px;border-radius:58px;background:linear-gradient(145deg,#8deaff85,#ffffff1a 45%,#aa8cff85);box-shadow:0 20px 40px #0004}
      figure img{display:block;width:380px;height:510px;border-radius:50px;object-fit:cover}
    </style>
    <svg width="1200" height="630" fill="none" opacity=".52">
      <linearGradient id="tone"><stop stop-color="#26dfff"/><stop offset=".55" stop-color="#9978ff"/><stop offset="1" stop-color="#57dcff"/></linearGradient>
      <g stroke="url(#tone)">${waves}</g>
    </svg>
    <header><img src="public/icon.svg" width="65">PORTFOLIO</header>
    <h1>Praveen Kumar</h1>
    <p><b>AI Developer</b> · Data Analyst<br>Full-Stack Developer</p>
    <figure><img src="public/praveen.png"></figure>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, (image) => image.decode()));
  });
  await page.screenshot({
    path: "public/praveen-kumar-portfolio.jpg",
    quality: 88,
  });
} finally {
  await browser.close();
}
