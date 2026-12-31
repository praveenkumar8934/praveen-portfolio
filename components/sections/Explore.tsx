"use client";
import { useState, useEffect } from "react";
import {
  all,
  categories,
  filterFromUrl,
  filterUrl,
  matchesProject,
  technologies,
  type Filter,
} from "@/lib/finder";
import { Compare } from "./Compare";
import Link from "next/link";
import { Search, ArrowUpRight, Link2, Radio, RotateCcw } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { skills, projects, articles } from "@/data/portfolio";
import { Links } from "../ui/Common";
import Thumb from "../ui/Thumb";
import {
  siPython,
  siLangchain,
  siPandas,
  siNumpy,
  siReact,
  siNextdotjs,
  siTypescript,
  siFastapi,
  siDjango,
  siPostgresql,
  siRedis,
  siN8n,
  siDocker,
  siGit,
  siGithub,
  siVercel,
  siRender,
} from "simple-icons";
const logos = [
  siPython,
  siLangchain,
  siPandas,
  siNumpy,
  siReact,
  siNextdotjs,
  siTypescript,
  siFastapi,
  siDjango,
  siPostgresql,
  siRedis,
  siN8n,
  siDocker,
  siGit,
  siGithub,
  siVercel,
  siRender,
];
function Filters({
  labels,
  current,
  change,
}: {
  labels: string[];
  current: string;
  change: (v: string) => void;
}) {
  return (
    <div className="filters">
      {labels.map((t) => (
        <button key={t} aria-pressed={current === t} onClick={() => change(t)}>
          {t}
        </button>
      ))}
    </div>
  );
}
export function Skills() {
  const [cat, set] = useState(Object.keys(skills)[0]);
  return (
    <>
      <Filters labels={Object.keys(skills)} current={cat} change={set} />
      <Tooltip.Provider delayDuration={180}>
        <div className="skill-grid" key={cat}>
          {skills[cat as keyof typeof skills].map((s, i) => {
            const logo = logos.find(
              (l) => l.title.toLowerCase() === s.toLowerCase(),
            );
            const matches = projects
              .filter((p) => p.stack.includes(s))
              .map((p) => p.title);
            return (
              <Tooltip.Root key={s}>
                <Tooltip.Trigger className="panel tilt">
                  {logo ? (
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={logo.path} />
                    </svg>
                  ) : (
                    <span className="mono">
                      {s
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 3)
                        .padEnd(2, s[1])}
                    </span>
                  )}
                  {s}
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content sideOffset={6} className="tip">
                    {matches.length
                      ? matches.join(" · ")
                      : cat + " / " + skills[cat as keyof typeof skills][i]}
                    <Tooltip.Arrow />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            );
          })}
        </div>
      </Tooltip.Provider>
    </>
  );
}
export function Explore({
  blog = false,
  times = [],
}: {
  blog?: boolean;
  times?: number[];
}) {
  const [filter, update] = useState(all);
  const [copied, notify] = useState("");
  const { category: cat, query } = filter;
  useEffect(() => {
    if (blog) return;
    const sync = () => {
      update(filterFromUrl(location.search));
      notify("");
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("portfolio:filter", sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("portfolio:filter", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [blog]);
  function change(part: Partial<Filter>) {
    const next = { ...filter, ...part };
    notify("");
    update(next);
    if (!blog) window.history.replaceState(null, "", filterUrl(next));
  }
  const results = blog ? [] : projects.filter((p) => matchesProject(p, filter));
  const labels = blog
    ? ["All", ...new Set(articles.map((a) => a.category))]
    : categories;
  const matches = (cats: string[], words: string) =>
    (cat === "All" || cats.includes(cat)) &&
    words.toLowerCase().includes(query.trim().toLowerCase());
  const list = blog
    ? articles.map(
        (a, i) =>
          matches([a.category], a.title + a.summary + a.category) && (
            <Link
              key={a.slug}
              href={"/blog/" + a.slug}
              className="panel tilt post"
            >
              <small>
                {a.sample ? "Sample · " : ""}
                {times[i]} min read
              </small>
              <h3>{a.title}</h3>
              <p>{a.summary}</p>
              <div className="row">
                {a.category}
                <ArrowUpRight />
              </div>
            </Link>
          ),
      )
    : results.map((p) => (
        <article key={p.slug} className="panel tilt project">
          <Thumb project={p} />
          <div className="details">
            <div className="project-meta">
              <small>{p.categories[0]}</small>
              <span data-live={p.status === "Deployed"}>{p.status}</span>
            </div>
            <h3>
              <Link href={"/projects/" + p.slug}>{p.title}</Link>
            </h3>
            <p>{p.description}</p>
            <div className="tags">
              {p.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="row">
              <Link
                href={"/projects/" + p.slug}
                aria-label={"Case study for " + p.title}
              >
                Case study <ArrowUpRight size={16} />
              </Link>
              <Compare initial={p} />
              <Links p={p} compact />
            </div>
          </div>
        </article>
      ));
  return (
    <>
      <div className="tools">
        {!blog && (
          <select
            className="project-category"
            aria-label="Project category"
            value={cat}
            onChange={(e) => change({ category: e.target.value })}
          >
            {labels.map((label) => (
              <option key={label} value={label}>
                {label === "All" ? "All categories" : label}
              </option>
            ))}
          </select>
        )}
        <Filters
          labels={labels}
          current={cat}
          change={(category) => change({ category })}
        />
        <label>
          <Search size={17} />
          <input
            type="search"
            placeholder={"Search " + (blog ? "articles" : "projects")}
            aria-label={"Search " + (blog ? "articles" : "projects")}
            value={query}
            maxLength={100}
            onChange={(e) => change({ query: e.target.value })}
          />
        </label>
      </div>
      {!blog && (
        <div className="finder">
          <select
            aria-label="Filter by technology"
            value={filter.tech}
            onChange={(e) => change({ tech: e.target.value })}
          >
            <option value="">All technologies</option>
            {technologies.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <button
            aria-pressed={filter.live}
            onClick={() => change({ live: !filter.live })}
          >
            <Radio size={17} />
            Live demos
          </button>
          {filter !== all &&
            (cat !== "All" || filter.tech || filter.live || query) && (
              <button onClick={() => change(all)}>
                <RotateCcw size={15} />
                Reset
              </button>
            )}
          <span role="status">
            {results.length} of {projects.length} projects
          </span>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  location.origin + filterUrl(filter),
                );
                notify("Link copied");
              } catch {
                notify("Copy the URL from your address bar");
              }
            }}
          >
            <Link2 size={16} />
            <span aria-live="polite">{copied || "Share view"}</span>
          </button>
        </div>
      )}
      <div className={blog ? "trio" : "projects"}>
        {list.some(Boolean) ? (
          list
        ) : (
          <button
            className="panel"
            onClick={() => {
              change(all);
            }}
          >
            No matches. Reset filters
          </button>
        )}
      </div>
    </>
  );
}
