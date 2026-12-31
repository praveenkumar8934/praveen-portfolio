import { test, expect } from "@playwright/test";
test.use({ reducedMotion: "no-preference" });
test("animated core or static fallback, pause and resume", async ({ page }) => {
  await page.goto("/");
  const live = await page.evaluate(
    () =>
      navigator.hardwareConcurrency >= 4 &&
      !!document.createElement("canvas").getContext("webgl2"),
  );
  if (live) await expect(page.locator("canvas")).toBeVisible();
  else
    await expect(page.locator(".art")).toHaveCSS(
      "background-image",
      /core.webp/,
    );
  await page.getByLabel("Pause animations").click();
  await page.getByLabel("Play animations").click();
});
