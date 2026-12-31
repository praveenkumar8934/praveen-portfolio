import Image from "next/image";
import type { Project } from "@/types";
import ProjectArtwork from "./ProjectArtwork";

const hues: Record<string, number> = {
  "datapilot-ai": 188,
  "ai-job-matcher": 254,
  "lead-generation": 164,
  file2qr: 212,
  "rag-assistant": 275,
  "voice-assistant": 193,
  school: 224,
  tejas: 168,
};
export default function Thumb({ project: p }: { project: Project }) {
  return p.screenshot ? (
    <Image
      className="shot"
      alt={p.title + " application home screen"}
      src={p.screenshot}
      width={1280}
      height={800}
      sizes="(max-width:759px) 88vw, 720px"
    />
  ) : (
    <div
      role="img"
      aria-label={p.title + " concept illustration"}
      className="thumb"
      style={{ "--hue": hues[p.slug] ?? 220 } as React.CSSProperties}
    >
      <svg aria-hidden="true" viewBox="0 0 600 284">
        <ProjectArtwork slug={p.slug} />
      </svg>
    </div>
  );
}
