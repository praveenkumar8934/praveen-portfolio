import { Download, ExternalLink, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile } from "@/data/portfolio";
import { buttonVariants } from "./button";
import type { Project } from "@/types";
export function Resume({ small = false }) {
  return (
    <a
      className={buttonVariants({
        variant: "outline",
        size: small ? "sm" : "default",
        className: "magnet",
      })}
      href={profile.resume}
      download
    >
      <Download size={17} />
      Download Resume
    </a>
  );
}
export function Github() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden
    >
      <path d={siGithub.path} />
    </svg>
  );
}
export function Socials() {
  return (
    <div className="socials flex items-center gap-6">
      <a href={profile.github}>
        <Github />
        GitHub
      </a>
      {profile.linkedin && (
        <a href={profile.linkedin}>
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2 8h4v14H2zm7 0h4v2c1-2 3-2.3 4.3-2.3C21 7.7 22 10 22 14v8h-4v-7c0-2.2-.4-3.6-2.3-3.6-2.1 0-2.7 1.6-2.7 3.6v7H9z" />
          </svg>{" "}
          LinkedIn
        </a>
      )}
      <a href="#contact">
        <Mail size={19} /> Contact me
      </a>
    </div>
  );
}
export function Links({
  p,
  compact = false,
}: {
  p: Project;
  compact?: boolean;
}) {
  return (
    <>
      {p.repo && (
        <a
          href={profile.github + "/" + p.repo}
          title="GitHub repository"
          aria-label={"GitHub for " + p.title}
        >
          <Github />
        </a>
      )}
      {p.demo && (
        <a
          href={p.demo}
          title="Open live demo"
          aria-label={"Live demo for " + p.title}
        >
          {compact ? "Live" : "Live demo"} <ExternalLink size={15} />
        </a>
      )}
    </>
  );
}
