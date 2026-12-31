"use client";
import { ArrowDown, Mouse } from "lucide-react";
import { useState, useEffect } from "react";
import { profile as p } from "@/data/portfolio";
import { Resume, Socials } from "../ui/Common";
import { buttonVariants } from "../ui/button";
import Core from "../three/Core";
import { openProjects } from "@/lib/finder";
export default function Hero() {
  const [index, setIndex] = useState(0),
    [paused, pause] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % p.roles.length),
      3600,
    );
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <section id="home" className={"hero " + (paused ? "paused" : "")}>
      <div className="wrap hero-grid">
        <div className="copy">
          <a className="status" href="#contact">
            <i />
            {p.available ? "Available for work" : "Check availability"}
          </a>
          <div className="intro">
            Hi, I’m {p.name}
            <span>/</span>
            <strong key={index}>{p.roles[index]}</strong>
          </div>
          <h1>
            Turning Data,
            <br />
            Code &amp; AI Into
            <br />
            <em>Real-World Solutions.</em>
          </h1>
          <p>{p.description}</p>
          <div className="flex flex-wrap gap-3 actions">
            <a
              href="#projects"
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  openProjects("All");
                }
              }}
              className={buttonVariants({ className: "magnet" })}
            >
              View My Work <ArrowDown size={18} />
            </a>
            <Resume />
          </div>
          <Socials />
        </div>
        <Core paused={paused} toggle={() => pause(!paused)} />
      </div>
      <a className="scroll" href="#about">
        <Mouse size={19} />
        Scroll to explore
      </a>
    </section>
  );
}
