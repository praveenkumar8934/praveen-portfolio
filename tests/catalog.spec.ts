import { expect, test } from "@playwright/test";
import { projects, profile } from "../data/portfolio";
const repos = projects.filter((p) => p.repo);
test("GitHub filter opens the public catalog and shows project explanations", async ({
  page,
}) => {
  await page.goto("/?category=GitHub#projects");
  const cards = page.locator("#projects .project");
  await expect(cards).toHaveCount(repos.length);
  for (const project of repos) {
    const card = cards.filter({
      has: page.getByRole("heading", { name: project.title, exact: true }),
    });
    await expect(card.locator('a[aria-label^="GitHub for"]')).toHaveAttribute(
      "href",
      profile.github + "/" + project.repo,
    );
    await expect(card.locator('a[aria-label^="Live demo"]')).toHaveCount(
      project.demo ? 1 : 0,
    );
    await expect(card.locator("p")).toHaveText(project.description);
  }
  await page.getByLabel("Search projects").fill("perfume");
  await expect(cards).toHaveCount(1);
  await page
    .getByRole("link", { name: "Case study for AURA Paris Perfume Store" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Shopping for a scent online" }),
  ).toBeVisible();
  await expect(page.locator(".article .shot")).toHaveAttribute(
    "alt",
    /AURA Paris/,
  );
});
