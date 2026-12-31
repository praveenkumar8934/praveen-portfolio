import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, profile } from "@/data/portfolio";
import { Links } from "@/components/ui/Common";
import Thumb from "@/components/ui/Thumb";
import { meta } from "@/lib/meta";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return meta(
    p.title + " | " + profile.name,
    p.description,
    "/projects/" + p.slug,
  );
}
export default async function Case(props: Props) {
  const p = await find(props),
    { default: Content } = await import(
      "../../../content/projects/" + p.slug + ".mdx"
    );
  return (
    <article className="article">
      <Link href="/#projects">← All projects</Link>
      <h1>{p.title}</h1>
      <small>{p.status}</small>
      <p>{p.description}</p>
      <div className="tags">
        {p.stack.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="row">
        <Links p={p} />
      </div>
      <Thumb project={p} />
      {!p.screenshot && (
        <p>Concept illustration · Application screenshot pending</p>
      )}
      <h2>System architecture</h2>
      <p>Conceptual flow · Select a stage to trace its inputs.</p>
      <div className="flow">
        {p.flow.map((s, i) => (
          <details key={s}>
            <summary>{s}</summary>
            {i ? "From " + p.flow[i - 1] : "Entry point"}
            {p.flow[i + 1] ? " → " + p.flow[i + 1] : " · Output"}
          </details>
        ))}
      </div>
      <Content />
      <Link href="/#projects">Explore more projects ↗</Link>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: p.title,
            description: p.description,
            url: p.demo,
            applicationCategory: p.categories[0],
          }).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}
