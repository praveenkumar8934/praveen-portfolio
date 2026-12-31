"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, useRef, type ReactNode } from "react";
import {
  Orbit,
  Pause,
  Play,
  UserRound,
  Eclipse,
  BrainCircuit,
  ChartColumn,
  CodeXml,
  ArrowUpRight,
} from "lucide-react";
import { openProjects } from "@/lib/finder";
import Image from "next/image";
import { profile } from "@/data/portfolio";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Core({
  paused,
  toggle,
}: {
  paused: boolean;
  toggle: () => void;
}) {
  const [mode, setMode] = useState(profile.portrait ? "portrait" : "core");
  const portrait = mode === "portrait",
    galaxy = mode === "galaxy";
  const [live, setLive] = useState(false),
    [visible, setVisible] = useState(true),
    ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia(
      "(min-width: 760px) and (prefers-reduced-motion:no-preference)",
    );
    const el = ref.current!;
    const check = () => {
      try {
        setLive(
          mq.matches &&
            navigator.hardwareConcurrency >= 4 &&
            !!document.createElement("canvas").getContext("webgl2"),
        );
      } catch {
        setLive(false);
      }
    };
    check();
    mq.addEventListener("change", check);
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    obs.observe(el);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", check);
    };
  }, []);
  return (
    <div
      className="core"
      ref={ref}
      data-portrait={portrait}
      data-galaxy={galaxy}
    >
      <div className="halo" />
      <div className="orbit">
        <i />
        <i />
      </div>
      <div className="orbit second">
        <i />
      </div>
      <div className="art" aria-hidden>
        {live && (
          <Fallback>
            <Scene running={visible && !paused} galaxy={galaxy} />
          </Fallback>
        )}
      </div>
      {profile.portrait && (
        <div className="profile-frame" aria-hidden>
          <Image
            src={profile.portrait}
            alt=""
            fill
            preload
            sizes="(max-width: 759px) 72vw, (min-width: 1550px) 440px, 30vw"
          />
        </div>
      )}
      {portrait && (
        <div
          className="orbit-links"
          role="group"
          aria-label="Browse projects by discipline"
        >
          <button
            onClick={() => openProjects("AI")}
            aria-label="Browse AI projects"
          >
            <BrainCircuit />
            AI <ArrowUpRight />
          </button>
          <button
            onClick={() => openProjects("Data Analytics")}
            aria-label="Browse data analytics projects"
          >
            <ChartColumn />
            Data <ArrowUpRight />
          </button>
          <button
            onClick={() => openProjects("Full-Stack")}
            aria-label="Browse web projects"
          >
            <CodeXml />
            Web <ArrowUpRight />
          </button>
        </div>
      )}
      <span className="cross" aria-hidden>
        +
      </span>
      <span className="cross opposite" aria-hidden>
        +
      </span>
      <div className="figure" role="group" aria-label="Hero visual">
        {profile.portrait && (
          <>
            <button aria-pressed={portrait} onClick={() => setMode("portrait")}>
              <UserRound size={16} />
              Portrait
            </button>
            <button
              aria-pressed={mode === "core"}
              onClick={() => setMode("core")}
            >
              <Orbit size={16} />
              Neural core
            </button>
          </>
        )}
        <button aria-pressed={galaxy} onClick={() => setMode("galaxy")}>
          <Eclipse size={16} />
          Galaxy
        </button>
        <button
          className="pause-core"
          aria-label={paused ? "Play animations" : "Pause animations"}
          onClick={toggle}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
