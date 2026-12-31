import type { Metadata } from "next";
const deployment =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const origin = new URL(
  process.env.SITE_URL?.trim() ||
    (deployment ? "https://" + deployment : "http://localhost:3000"),
);
if (
  process.env.VERCEL &&
  (origin.protocol !== "https:" || origin.hostname === "localhost")
) {
  throw new Error(
    "Set SITE_URL to a public HTTPS origin or leave it blank on Vercel.",
  );
}
export const site = origin.origin;
export function meta(
  title: string,
  description: string,
  path: string,
): Metadata {
  const images = [
    {
      url: "/social?title=" + encodeURIComponent(title),
      width: 1200,
      height: 630,
      alt: title,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
