"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Columns2, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import type { Project } from "@/types";
import { Links } from "../ui/Common";
import Thumb from "../ui/Thumb";

export function Compare({ initial }: { initial: Project }) {
  const [left, setLeft] = useState(initial);
  const [right, setRight] = useState(
    () =>
      projects.find(
        (p) =>
          p !== initial &&
          p.categories.some((c) => initial.categories.includes(c)),
      ) || projects.find((p) => p !== initial),
  );
  if (!right) return null;
  const shared = left.stack.filter((t) => right.stack.includes(t));
  return (
    <Dialog.Root>
      <Dialog.Trigger
        className="compare-trigger"
        title="Compare projects"
        aria-label={"Compare " + initial.title}
      >
        <Columns2 size={17} />
        <span>Compare</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content className="compare-dialog panel">
          <div className="compare-head">
            <Dialog.Title>Compare projects</Dialog.Title>
            <Dialog.Close aria-label="Close comparison" className="icon">
              <X size={21} />
            </Dialog.Close>
          </div>
          <Dialog.Description>
            Choose two projects to compare their features and tools.
          </Dialog.Description>
          <div className="pair">
            {[left, right].map((p, i) => (
              <label key={i}>
                Project {i + 1}
                <select
                  value={p.slug}
                  onChange={(e) => {
                    const choice = projects.find(
                      (item) => item.slug === e.target.value,
                    );
                    if (choice) (i ? setRight : setLeft)(choice);
                  }}
                >
                  {projects.map((option) => (
                    <option
                      disabled={option === (i ? left : right)}
                      value={option.slug}
                      key={option.slug}
                    >
                      {option.title}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <p className="shared" role="status">
            {shared.length
              ? "Shared tools · " + shared.join(", ")
              : "No shared tools listed"}
          </p>
          <div className="pair comparison-cards">
            {[left, right].map((p) => (
              <article key={p.slug}>
                <Thumb project={p} />
                <div className="compare-copy">
                  <small>{p.status}</small>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="tags">
                    {p.stack.map((t) => (
                      <span key={t} data-shared={shared.includes(t)}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <small>Workflow</small>
                  <p>{p.flow.join(" → ")}</p>
                  <div className="row">
                    <Dialog.Close asChild>
                      <Link href={"/projects/" + p.slug}>
                        Case study
                        <ArrowUpRight size={16} />
                      </Link>
                    </Dialog.Close>
                    <Links p={p} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
