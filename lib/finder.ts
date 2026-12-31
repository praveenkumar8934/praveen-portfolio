import { projects } from "@/data/portfolio";
import type { Project } from "@/types";

export const technologies = [
  ...new Set(projects.flatMap((p) => p.stack)),
].sort();
export const categories = [
  "All",
  "GitHub",
  ...new Set(projects.flatMap((p) => p.categories)),
];
export type Filter = {
  category: string;
  tech: string;
  live: boolean;
  query: string;
};
export const all: Filter = {
  category: "All",
  tech: "",
  live: false,
  query: "",
};

export function filterFromUrl(search: string): Filter {
  const params = new URLSearchParams(search);
  const cat = params.get("category") || "",
    tech = params.get("tech") || "";
  return {
    category: categories.includes(cat) ? cat : "All",
    tech: technologies.includes(tech) ? tech : "",
    live: params.get("live") === "1",
    query: (params.get("q") || "").slice(0, 100),
  };
}
export function filterUrl(filter: Filter) {
  const params = new URLSearchParams();
  if (filter.category !== "All") params.set("category", filter.category);
  if (filter.tech) params.set("tech", filter.tech);
  if (filter.live) params.set("live", "1");
  if (filter.query.trim()) params.set("q", filter.query.trim());
  return "/" + (params.size ? "?" + params.toString() : "") + "#projects";
}
export function openProjects(category: string) {
  const next = filterUrl({ ...all, category });
  window.history.pushState(null, "", next);
  window.dispatchEvent(new Event("portfolio:filter"));
  const section = document.getElementById("projects");
  section?.focus({ preventScroll: true });
  section?.scrollIntoView();
}
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function matchesProject(p: Project, f: Filter) {
  const content = normalize(
    [
      p.title,
      p.repo?.replaceAll("-", " "),
      p.description,
      ...p.stack,
      ...p.categories,
      ...p.flow,
    ].join(" "),
  );
  return (
    (f.category === "All" ||
      (f.category === "GitHub" && Boolean(p.repo)) ||
      p.categories.includes(f.category)) &&
    (!f.tech || p.stack.includes(f.tech)) &&
    (!f.live || Boolean(p.demo)) &&
    normalize(f.query)
      .trim()
      .split(/\s+/)
      .every((term) => content.includes(term))
  );
}
