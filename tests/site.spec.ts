import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects, articles, profile } from "../data/portfolio";
test("portrait and public contact channels on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/#about");
  const portrait = page.getByRole("img", { name: profile.name, exact: true });
  await portrait.scrollIntoViewIfNeeded();
  await expect
    .poll(() => portrait.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);
  await expect(
    page.locator(".socials a", { hasText: "LinkedIn" }),
  ).toHaveAttribute("href", profile.linkedin);
  await page.locator("#contact").scrollIntoViewIfNeeded();
  for (const url of [
    profile.linkedin,
    "mailto:" + profile.email,
    "tel:" + profile.phone,
  ]) {
    await expect(page.locator('#contact a[href="' + url + '"]')).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
test("navigation, filtering, assistant and contact validation", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("link", { name: "View My Work" }).click();
  await page.getByRole("button", { name: "SaaS" }).click();
  await expect(page.locator(".project")).toHaveCount(1);
  await page.getByLabel("Search projects").fill("missing");
  await page.getByText("No matches. Reset filters").click();
  await page.keyboard.press("Control+k");
  await page.locator("[cmdk-input]").fill("datapilot");
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toHaveText("DataPilot AI");
  await page.getByText("← All projects").click();
  await page.getByLabel("Ask portfolio assistant").click();
  await page.getByRole("button", { name: "AI projects" }).click();
  await expect(page.locator(".chat [role=status]")).toContainText("DataPilot");
  await page.keyboard.press("Escape");
  await page.getByLabel("Search articles").fill("prompt");
  await expect(page.locator(".post")).toHaveCount(1);
  await page.locator("[data-service]").first().click();
  await expect(page.locator("#contact select")).toHaveValue(
    "AI Application Development",
  );
  await page.locator("#contact form button").click();
  await expect(page.locator("#contact [role=alert]")).toHaveCount(4);
  expect(errors).toEqual([]);
});
test("internal links, metadata, PDF and APIs", async ({ request }) => {
  for (const path of [
    "/",
    "/sitemap.xml",
    "/robots.txt",
    "/resume",
    "/social?title=Test",
    ...projects.map((p) => "/projects/" + p.slug),
    ...articles.map((a) => "/blog/" + a.slug),
  ]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    if (path === "/resume")
      expect((await res.body()).subarray(0, 4).toString()).toBe("%PDF");
  }
  expect((await request.get("/projects/missing")).status()).toBe(404);
  for (const endpoint of ["contact", "assistant"])
    expect(
      (await request.post("/api/" + endpoint, { data: {} })).status(),
    ).toBe(400);
});
for (const width of [320, 375, 390, 768, 1024, 1440, 2200])
  test("viewport " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 870 });
    await page.goto("/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const grid = page.locator("#projects .projects");
    const columns =
      width >= 1500 ? 4 : width >= 1080 ? 3 : width >= 680 ? 2 : 1;
    expect(
      await grid.evaluate(
        (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
      ),
    ).toBe(columns);
    const cards = await grid.locator(".project").evaluateAll((nodes) =>
      nodes.map((node) => {
        const row = node.querySelector<HTMLElement>(".row")!;
        const image = node.querySelector<HTMLElement>(".shot, .thumb")!;
        return (
          image.offsetHeight <= 146 &&
          row.offsetHeight < 60 &&
          row.scrollWidth <= row.clientWidth
        );
      }),
    );
    expect(cards).toEqual(projects.map(() => true));
    if (width === 390) {
      await page.getByLabel("Project category").selectOption("SaaS");
      await expect(grid.locator(".project")).toHaveCount(1);
      await page.getByLabel("Project category").selectOption("All");
      await page.getByRole("button", { name: "Neural core" }).click();
      await expect(page.locator(".profile-frame")).toHaveCSS("opacity", "0");
      await page.getByRole("button", { name: "Portrait" }).click();
      await expect(page.locator(".profile-frame")).toHaveCSS("opacity", "1");
      await page.getByLabel("Navigation menu").click();
      await page.getByRole("link", { name: "About", exact: true }).click();
      await expect(page).toHaveURL(/#about/);
    }
  });
test("glass header tracks the visible section across themes", async ({
  page,
}) => {
  await page.goto("/");
  for (const section of ["About", "Projects", "Home"]) {
    const item = page
      .getByRole("navigation")
      .getByRole("link", { name: section, exact: true });
    await item.click();
    await expect(item).toHaveAttribute("aria-current", "location");
    await page.getByLabel("Switch theme").click();
    await expect(item).toHaveAttribute("aria-current", "location");
  }
});
test("accessibility", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["dark", "light"]) {
    if (theme === "light") {
      await page.getByLabel("Switch theme").click();
      await expect(page.locator("html")).toHaveClass(/light/);
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        violations.map((v) => [
          v.id,
          v.nodes.slice(0, 3).map((n) => [n.target, n.failureSummary]),
        ]),
      )
      .toEqual([]);
  }
});
