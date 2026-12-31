import test from "node:test";
import assert from "node:assert/strict";
import { contact, question } from "../lib/schema";
import { answer } from "../lib/faq";
import { limited } from "../lib/guard";
import { articles, projects } from "../data/portfolio";
import { existsSync } from "node:fs";
test("validates inquiry fields and rejects honeypot", () => {
  const valid = {
    name: "Test User",
    email: "test@example.com",
    subject: "Test inquiry",
    message: "An example message.",
    project: "Other",
  };
  assert.ok(contact.safeParse(valid).success);
  for (const changes of [
    { website: "bot" },
    { subject: "test\nBcc: another" },
    { project: "bad" },
    { email: "invalid" },
    { message: "a" },
  ])
    assert.equal(contact.safeParse({ ...valid, ...changes }).success, false);
});
test("limits repeat requests and resets after a minute", () => {
  assert.equal(limited("test", 1, 0), false);
  assert.equal(limited("test", 1, 1), true);
  assert.equal(limited("test", 1, 60000), false);
});
test("answers are grounded", () => {
  assert.match(answer("AI projects"), /DataPilot/);
  assert.match(answer("salary"), /only have/);
  assert.ok(!question.safeParse({ query: "x".repeat(241) }).success);
});
test("content references resolve", () => {
  for (const [folder, rows] of Object.entries({ projects, blog: articles })) {
    assert.equal(new Set(rows.map((x) => x.slug)).size, rows.length);
    for (const { slug } of rows)
      assert.ok(existsSync("content/" + folder + "/" + slug + ".mdx"));
  }
  for (const p of projects)
    if (p.screenshot) assert.ok(existsSync("public" + p.screenshot));
});
