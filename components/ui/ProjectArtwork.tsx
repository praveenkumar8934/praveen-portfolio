import {
  BriefcaseBusiness,
  FileText,
  ArrowRight,
  Database,
  Globe,
  Sheet,
  ScanLine,
  Sparkles,
  Workflow,
  GraduationCap,
  School,
  Mail,
  CodeXml,
  Monitor,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

function Tile({ Icon, x, y }: { Icon: LucideIcon; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="86"
        height="86"
        rx="22"
        fill="#0d1327"
        stroke="currentColor"
        strokeOpacity=".7"
      />
      <Icon x={22} y={22} size={42} strokeWidth={1.5} />
    </g>
  );
}
function Paper({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="142"
        height="170"
        rx="16"
        fill="#10162b"
        stroke="currentColor"
        strokeOpacity=".6"
      />
      <circle cx="36" cy="39" r="15" fill="currentColor" />
      <path
        d="M64 34h56M64 46h33M24 78h94M24 96h76M24 114h88M24 132h54"
        stroke="currentColor"
        strokeOpacity=".7"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  );
}
export default function ProjectArtwork({ slug }: { slug: string }) {
  switch (slug) {
    case "school":
    case "tejas":
      return (
        <g>
          <path
            d="M130 142H470"
            stroke="currentColor"
            strokeDasharray="6 6"
            strokeWidth="3"
          />
          <Tile x={90} y={99} Icon={slug === "school" ? School : Monitor} />
          <Tile x={257} y={99} Icon={GraduationCap} />
          <Tile x={424} y={99} Icon={slug === "school" ? Mail : CodeXml} />
        </g>
      );
    case "datapilot-ai":
      return (
        <g>
          <rect
            x="84"
            y="40"
            width="432"
            height="236"
            rx="18"
            fill="#0a1325"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          {[106, 130, 154, 178, 202, 226].map((y) => (
            <path
              key={y}
              d={"M116 " + y + "h368"}
              stroke="currentColor"
              opacity=".15"
            />
          ))}
          {[38, 64, 45, 68, 85, 69, 106, 88, 77, 100, 127, 118, 143].map(
            (h, i) => (
              <rect
                key={i}
                x={116 + 29 * i}
                y={244 - h}
                width="18"
                height={h}
                fill="currentColor"
                opacity=".4"
                rx="4"
              />
            ),
          )}
          <path
            d="M124 186L153 161L182 176L211 159L240 137L269 154L298 115L327 127L356 139L385 117L414 87L443 99L472 66"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="472" cy="66" r="7" fill="#fff" />
          <path
            d="M115 66h40"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      );
    case "ai-job-matcher":
      return (
        <>
          <Paper x={115} y={59} />
          <path
            d="M260 142h94"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="5 6"
          />
          <Tile Icon={BriefcaseBusiness} x={355} y={99} />
          <Sparkles x={278} y={78} size={40} />
        </>
      );
    case "lead-generation":
      return (
        <>
          <path
            d="M172 72h50q20 0 20 20v30q0 20 20 20h180M172 212h50q20 0 20-20v-30q0-20 20-20"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <Tile Icon={Globe} x={86} y={29} />
          <Tile Icon={Database} x={86} y={169} />
          <Tile Icon={Workflow} x={274} y={99} />
          <Tile Icon={Sheet} x={434} y={99} />
        </>
      );
    case "file2qr":
      return (
        <>
          <Tile Icon={FileText} x={116} y={99} />
          <ArrowRight x={242} y={118} size={48} />
          <ScanLine x={324} y={54} size={176} strokeWidth={0.8} />
          {Array.from(
            { length: 121 },
            (_, i) =>
              Math.sin(i * i + 41) > 0.05 && (
                <rect
                  key={i}
                  x={352 + (i % 11) * 11}
                  y={82 + Math.floor(i / 11) * 11}
                  width="9"
                  height="9"
                  fill="currentColor"
                />
              ),
          )}
        </>
      );
    case "rag-assistant":
      return (
        <>
          <Paper x={105} y={39} />
          <Paper x={135} y={68} />
          <rect
            x={244}
            y={89}
            width={232}
            height={111}
            fill="#111930"
            stroke="currentColor"
            rx={20}
          />
          <Sparkles x={266} y={115} size={38} />
          <path
            d="M327 124h116M327 144h88M327 164h63"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="6"
          />
        </>
      );
    default:
      return (
        <>
          {Array.from({ length: 61 }, (_, i) => {
            const h = Math.round(
              6 +
                Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.131)) *
                  96 *
                  Math.sin((i * Math.PI) / 60),
            );
            return (
              <rect
                key={i}
                x={56 + i * 8}
                y={142 - h}
                width={4}
                height={2 * h}
                rx={2}
                fill="currentColor"
              />
            );
          })}
        </>
      );
  }
}
