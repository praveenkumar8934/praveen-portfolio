import localFont from "next/font/local";
import "@/styles/site.css";
import "@/styles/portfolio.css";
import "@/styles/explorer.css";
import "@/styles/glass.css";
import Shell from "@/components/Shell";
import { site, meta } from "@/lib/meta";
import { profile } from "@/data/portfolio";
const display = localFont({
  src: "../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--heading",
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  preload: false,
  variable: "--code",
});
export const metadata = {
  icons: { icon: "/icon.svg" },
  metadataBase: new URL(site),
  ...meta(
    profile.name + " | AI, Data & Full-Stack Portfolio",
    "Explore my AI applications, data dashboards and web projects with live demos, source code and case studies.",
    "/",
  ),
  keywords: [
    "Praveen Kumar AI Developer",
    "Data Analyst Portfolio",
    "AI Agent Developer",
    "Python Developer",
    "Full-Stack Developer",
    "Machine Learning Portfolio",
  ],
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={[display.variable, body.variable, mono.variable].join(" ")}>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
