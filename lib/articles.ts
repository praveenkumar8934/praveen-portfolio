import { readFileSync } from "node:fs";
import { join } from "node:path";
export function details(slug: string) {
  const source = readFileSync(
    join(process.cwd(), "content/blog", slug + ".mdx"),
    "utf8",
  );
  return {
    time: Math.ceil(source.split(/\s+/).length / 210),
    headings: Array.from(source.matchAll(/^## (.*)$/gm), (m) => m[1]),
  };
}
