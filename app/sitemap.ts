import { site } from "@/lib/meta";
import { articles, projects } from "@/data/portfolio";
export default function sitemap() {
  return [
    "/",
    ...projects.map((p) => "/projects/" + p.slug),
    ...articles.filter((a) => !a.sample).map((a) => "/blog/" + a.slug),
  ].map((path) => ({ url: site + path }));
}
