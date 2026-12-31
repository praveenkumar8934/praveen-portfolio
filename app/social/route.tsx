import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";
export function GET(req: Request) {
  const title =
    new URL(req.url).searchParams.get("title")?.slice(0, 100) || profile.name;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        background: "#05070D",
        color: "#f8fafc",
        fontSize: 72,
        width: "100%",
        height: "100%",
      }}
    >
      <span style={{ color: "#22d3ee", fontSize: 32, marginBottom: 45 }}>
        PK / {profile.name}
      </span>
      {title}
    </div>,
    { width: 1200, height: 630 },
  );
}
