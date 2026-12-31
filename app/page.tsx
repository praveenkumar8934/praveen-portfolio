import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import Image from "next/image";
import {
  BrainCircuit,
  Bot,
  Workflow,
  ChartColumn,
  Code2,
  Plug,
  Library,
  ArrowUpRight,
} from "lucide-react";
import Hero from "@/components/sections/Hero";
import { Explore, Skills } from "@/components/sections/Explore";
import Github from "@/components/sections/Github";
import Contact from "@/components/sections/Inquiry";
import {
  articles,
  profile as p,
  services,
  projects,
  journey,
  skills,
} from "@/data/portfolio";
import { details } from "@/lib/articles";
import { mailReady } from "@/lib/mail";
export const revalidate = 3600;
function Section({
  id,
  title,
  no,
  children,
}: {
  id: string;
  title: string;
  no: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      tabIndex={id === "projects" ? -1 : undefined}
      className="block-section wrap"
    >
      <small>
        {no} / {id}
      </small>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            jobTitle: p.roles,
            sameAs: [p.github, p.linkedin].filter(Boolean),
            knowsAbout: Object.values(skills).flat(),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <link
        rel="preload"
        as="image"
        href="/core-mobile.webp"
        media="(max-width:759px)"
        fetchPriority="high"
      />
      <link rel="preload" as="image" href="/stars.svg" fetchPriority="high" />
      <Hero />
      <Section no="01" id="about" title="About me">
        <div className="about">
          <div className="panel bio">
            <div className="bio-id">
              {p.portrait ? (
                <Image
                  className="rounded-full object-cover object-top size-20"
                  src={p.portrait}
                  width={168}
                  height={224}
                  alt={p.name}
                />
              ) : (
                <div className="avatar">PK</div>
              )}
              <div>
                <h3>{p.name}</h3>
                <a href="#contact">Get in touch ↗</a>
              </div>
            </div>
            <p>{p.intro}</p>
            <p>{p.goal}</p>
          </div>
          <div className="panel">
            <small>Education</small>
            <h3>{p.education}</h3>
          </div>
          <a className="panel tilt" href="#projects">
            <strong>{String(projects.length).padStart(2, "0")}</strong>
            <h3>Projects ↗</h3>
            <p>From exploratory analysis to voice interfaces</p>
          </a>
          <a className="panel tilt" href="#skills">
            <strong>
              {String(Object.keys(skills).length).padStart(2, "0")}
            </strong>
            <h3>Disciplines ↗</h3>
            <p>AI, analytics, development and automation</p>
          </a>
        </div>
      </Section>
      <Section no="02" id="skills" title="Technical skills">
        <Skills />
      </Section>
      <Section no="03" id="projects" title="Featured projects">
        <Explore />
      </Section>
      <Section no="04" id="journey" title="Professional journey">
        <div className="timeline">
          {journey.map(([k, v]) => (
            <div className="step" key={k}>
              <h3>{k}</h3>
              <p>{v}</p>
            </div>
          ))}
        </div>
        <div className="panel">
          <h3>Certifications &amp; achievements</h3>
          {[...p.certifications, ...p.achievements].length ? (
            [...p.certifications, ...p.achievements].map((x) => (
              <p key={x}>{x}</p>
            ))
          ) : (
            <p>No verified credentials published yet.</p>
          )}
        </div>
      </Section>
      <Section no="05" id="github" title="GitHub activity">
        <Suspense fallback={<Skeleton />}>
          <Github />
        </Suspense>
      </Section>
      <Section no="06" id="services" title="How I can help">
        <div className="trio">
          {services.map(([name, desc, tech], i) => {
            const Icon = [
              BrainCircuit,
              Bot,
              Workflow,
              ChartColumn,
              Code2,
              Plug,
              Library,
            ][i];
            return (
              <a
                className="panel tilt service"
                href={"#contact"}
                data-service={name}
                key={name}
              >
                <Icon />
                <h3>{name}</h3>
                <p>{desc}</p>
                <small>{tech}</small>
                <div className="row">
                  Get in touch <ArrowUpRight size={16} />
                </div>
              </a>
            );
          })}
        </div>
      </Section>
      <Section no="07" id="blog" title="Technical notes">
        <Explore blog times={articles.map((a) => details(a.slug).time)} />
      </Section>
      <Section no="08" id="contact" title="Let’s work together">
        <Contact ready={mailReady()} />
      </Section>
      <footer className="wrap row">
        © {p.name}
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
