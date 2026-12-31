import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../data/portfolio";

for (const width of [320, 1440]) {
  test(
    "galaxy, shortcuts, filter links and comparison at " + width,
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.getByRole("button", { name: "Galaxy", exact: true }).click();
      await expect(page.locator(".art")).toHaveCSS(
        "background-image",
        /galaxy/,
      );
      await page.getByRole("button", { name: "Portrait", exact: true }).click();
      await page.getByRole("button", { name: "Browse web projects" }).click();
      await expect(page.locator(".project")).toHaveCount(
        projects.filter((p) => p.categories.includes("Full-Stack")).length,
      );
      await page.getByLabel("Filter by technology").selectOption("FastAPI");
      await expect(page.locator(".project")).toHaveCount(2);
      await page.reload();
      await expect(page.getByLabel("Filter by technology")).toHaveCount(1);
      await expect(page.getByLabel("Filter by technology")).toHaveValue(
        "FastAPI",
      );
      await page
        .getByRole("button", { name: "Live demos", exact: true })
        .click();
      await expect(page.locator(".project")).toHaveCount(2);
      await expect(
        page.locator('.project a[href="https://data-pilot-ai-red.vercel.app"]'),
      ).toBeVisible();
      await page
        .getByRole("button", { name: "Compare Ashwin Coaching Center" })
        .click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await dialog.getByLabel("Project 2").selectOption("datapilot-ai");
      await expect(dialog.getByRole("status")).toContainText("FastAPI");
      expect(
        await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
      if (width === 1440) {
        const audit = await new AxeBuilder({ page })
          .include(".compare-dialog")
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(audit.violations.map((v) => v.id)).toEqual([]);
      }
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await page.getByRole("button", { name: "Reset", exact: true }).click();
      await expect(page.locator(".project")).toHaveCount(projects.length);
    },
  );
}
